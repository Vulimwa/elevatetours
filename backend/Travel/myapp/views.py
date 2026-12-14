from django.shortcuts import render, redirect, get_object_or_404
from django.db.models import Count, Q
from django.views.decorators.http import require_POST
from django.contrib.admin.views.decorators import staff_member_required

from rest_framework.generics import ListAPIView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Tour, Booking, Destination, Payment
from .serializers import TourSerializer, BookingSerializer

from openpyxl import Workbook
from django.http import HttpResponse
from .mpesa import initiate_stk_push

class TourListAPIView(ListAPIView):
    serializer_class = TourSerializer

    def get_queryset(self):
        queryset = Tour.objects.filter(is_featured=True)

        destination = self.request.query_params.get('destination')

        if destination:
            queryset = queryset.filter(
                destination__icontains=destination
            )

        return queryset


@api_view(['GET'])
def destination_list(request):
    destinations = Destination.objects.all()

    data = [
        {
            "id": destination.id,
            "name": destination.name,
            "country": destination.country,
            "description": destination.description,
            "price": destination.price,
            "duration": destination.duration,
            "image_url": destination.image_url,
        }
        for destination in destinations
    ]

    return Response(data)

@api_view(['POST'])
def create_booking(request):
    serializer = BookingSerializer(data=request.data)

    if serializer.is_valid():
        booking = serializer.save()

        return Response(
            {
                "message": "Booking enquiry submitted successfully!",
                "booking": BookingSerializer(booking).data
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )




@staff_member_required
def booking_dashboard(request):
    search_query = request.GET.get('q', '').strip()
    status_filter = request.GET.get('status', '').strip()
    if status_filter not in dict(Booking.STATUS_CHOICES):
        status_filter = ''

    all_bookings = Booking.objects.all()
    bookings = all_bookings

    if search_query:
        bookings = bookings.filter(
            Q(customer_name__icontains=search_query)
            | Q(email__icontains=search_query)
            | Q(destination__icontains=search_query)
        )

    if status_filter:
        bookings = bookings.filter(status=status_filter)

    bookings = bookings.order_by('-id')

    destination_stats = (
        Booking.objects
        .values('destination')
        .annotate(total=Count('id'))
        .order_by('-total')
    )

    status_stats = (
        Booking.objects
        .values('status')
        .annotate(total=Count('id'))
    )

    context = {
        'total_bookings': all_bookings.count(),
        'pending_bookings': all_bookings.filter(status='Pending').count(),
        'confirmed_bookings': all_bookings.filter(status='Confirmed').count(),
        'cancelled_bookings': all_bookings.filter(status='Cancelled').count(),
        'bookings': bookings,
        'destination_stats': list(destination_stats),
        'status_stats': list(status_stats),
        'search_query': search_query,
        'status_filter': status_filter,
    }

    return render(request, 'myapp/dashboard.html', context)



@staff_member_required
def export_bookings_excel(request):
    bookings = Booking.objects.all().order_by('-id')

    workbook = Workbook()
    worksheet = workbook.active
    worksheet.title = "Bookings"

    headers = [
        'ID',
        'Customer Name',
        'Email',
        'Phone',
        'Destination',
        'Travel Date',
        'Travellers',
        'Message',
        'Status',
        'Date Created',
    ]

    worksheet.append(headers)

    for booking in bookings:
        worksheet.append([
            booking.id,
            booking.customer_name,
            booking.email,
            booking.phone,
            booking.destination,
            booking.travel_date,
            booking.travellers,
            booking.message,
            booking.status,
            booking.created_at.strftime('%Y-%m-%d %H:%M'),
        ])

    response = HttpResponse(
        content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )

    response['Content-Disposition'] = 'attachment; filename="elevate_bookings.xlsx"'

    workbook.save(response)

    return response


@staff_member_required
@require_POST
def update_booking_status(request, booking_id):

    booking = get_object_or_404(Booking, id=booking_id)

    new_status = request.POST.get('status')

    allowed_statuses = ['Pending', 'Confirmed', 'Cancelled']

    if new_status in allowed_statuses:
        booking.status = new_status
        booking.save(update_fields=['status'])

    return redirect('booking-dashboard')


@api_view(["POST"])
def initiate_payment(request):
    booking_id = request.data.get("booking_id")
    email = request.data.get("email", "").strip().lower()
    phone_number = request.data.get("phone_number", "").strip()

    if not booking_id or not email or not phone_number:
        return Response(
            {"error": "Booking ID, email and phone number are required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Require Kenyan international phone format: 2547XXXXXXXX or 2541XXXXXXXX
    if not (
        len(phone_number) == 12
        and phone_number.startswith(("2547", "2541"))
        and phone_number.isdigit()
    ):
        return Response(
            {"error": "Enter a valid Kenyan number in 254XXXXXXXXX format."},
            status=status.HTTP_400_BAD_REQUEST
        )

    booking = get_object_or_404(Booking, id=booking_id)

    if booking.email.strip().lower() != email:
        return Response(
            {"error": "Booking details could not be verified."},
            status=status.HTTP_400_BAD_REQUEST
        )

    destination = get_object_or_404(
        Destination,
        name=booking.destination
    )

    amount = destination.price * booking.travellers

    if amount <= 0 or amount != amount.to_integral_value():
        return Response(
            {"error": "The booking has an invalid payment amount."},
            status=status.HTTP_400_BAD_REQUEST
        )

    payment = Payment.objects.create(
        booking=booking,
        phone_number=phone_number,
        amount=amount,
        status="Pending"
    )

    try:
        result = initiate_stk_push(
            phone_number=phone_number,
            amount=amount,
            account_reference=f"BOOKING-{booking.id}"
        )

        payment.checkout_request_id = result.get("CheckoutRequestID")
        payment.save(update_fields=["checkout_request_id", "updated_at"])

        if result.get("ResponseCode") != "0":
            payment.status = "Failed"
            payment.save(update_fields=["status", "updated_at"])

            return Response(
                {"error": result.get("ResponseDescription", "STK Push was not accepted.")},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response({
            "message": "Payment request sent. Check your phone.",
            "payment_id": payment.id,
            "status": payment.status
        }, status=status.HTTP_200_OK)

    except Exception:
        payment.status = "Failed"
        payment.save(update_fields=["status", "updated_at"])

        return Response(
            {"error": "Unable to initiate payment. Please try again."},
            status=status.HTTP_502_BAD_GATEWAY
        )


import json
import logging
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import transaction

logger = logging.getLogger(__name__)


@csrf_exempt
def mpesa_callback(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST method required"}, status=405)

    try:
        data = json.loads(request.body)
        callback = data["Body"]["stkCallback"]

        checkout_id = callback.get("CheckoutRequestID")
        result_code = callback.get("ResultCode")

        with transaction.atomic():
            payment = Payment.objects.select_for_update().get(
                checkout_request_id=checkout_id
            )

            # Ignore duplicate callbacks for payments already processed.
            if payment.status != "Pending":
                return JsonResponse({"Result": "Callback already processed"})

            if result_code == 0:
                metadata = callback.get("CallbackMetadata", {}).get("Item", [])
                details = {item["Name"]: item.get("Value") for item in metadata}

                receipt = details.get("MpesaReceiptNumber")
                amount = details.get("Amount")
                phone = details.get("PhoneNumber")

                if (
                    not receipt
                    or amount is None
                    or phone is None
                    or float(amount) != float(payment.amount)
                    or str(phone) != payment.phone_number
                ):
                    payment.status = "Failed"
                    payment.save(update_fields=["status", "updated_at"])
                    return JsonResponse({"Result": "Payment details did not match"})

                payment.status = "Completed"
                payment.transaction_reference = str(receipt)
                payment.save(update_fields=[
                    "status", "transaction_reference", "updated_at"
                ])
            else:
                payment.status = "Failed"
                payment.save(update_fields=["status", "updated_at"])

        return JsonResponse({"Result": "Callback received"})

    except Payment.DoesNotExist:
        logger.warning("M-Pesa callback received for an unknown checkout request.")
        return JsonResponse({"Result": "Payment not found"}, status=404)

    except (KeyError, TypeError, ValueError, json.JSONDecodeError):
        logger.exception("Invalid M-Pesa callback payload.")
        return JsonResponse({"error": "Invalid callback data"}, status=400)

    except Exception:
        logger.exception("M-Pesa callback processing failed.")
        return JsonResponse({"error": "Callback processing failed"}, status=500)
