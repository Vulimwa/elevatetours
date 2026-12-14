

from django.urls import path
from .views import (
    TourListAPIView,
    destination_list,
    create_booking,
    booking_dashboard,
    initiate_payment,
    mpesa_callback,
)

from .views import update_booking_status

from .views import export_bookings_excel

urlpatterns = [
    path('tours/', TourListAPIView.as_view(), name='tour-list'),
    path('destinations/', destination_list, name='destinations'),
    path('bookings/', create_booking, name='create-booking'),
    path('dashboard/', booking_dashboard, name='booking-dashboard'),
    path('bookings/<int:booking_id>/update/',update_booking_status, name='update-booking-status'),
    path('export-bookings/', export_bookings_excel, name='export-bookings'),
    path("payments/initiate/", initiate_payment, name="initiate-payment"),
    path("mpesa/callback/", mpesa_callback, name="mpesa-callback"),
]
