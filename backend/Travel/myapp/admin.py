
from django.contrib import admin
from .models import Tour, Booking, Destination, Payment


@admin.register(Tour)
class TourAdmin(admin.ModelAdmin):
    list_display = ('name', 'destination', 'price', 'is_featured')
    list_filter = ('is_featured', 'destination')
    search_fields = ('name', 'destination')


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'customer_name',
        'email',
        'phone',
        'destination',
        'travel_date',
        'travellers',
        'status',
        'created_at',
    )

    list_filter = ('status', 'destination', 'travel_date')

    search_fields = (
        'customer_name',
        'email',
        'phone',
        'destination',
    )

    list_editable = ('status',)
    readonly_fields = ('created_at',)


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ('name', 'country', 'price', 'duration')
    search_fields = ('name', 'country')


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "booking",
        "phone_number",
        "amount",
        "payment_method",
        "status",
        "created_at",
    )

    list_filter = ("status", "payment_method", "created_at")

    search_fields = (
        "phone_number",
        "transaction_reference",
        "booking__customer_name",
    )

    readonly_fields = ("created_at", "updated_at")
