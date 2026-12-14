from rest_framework import serializers
from .models import Tour, Booking

class TourSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tour
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = [
              'id',
              'customer_name',
              'email',
              'phone',
              'destination',
              'travel_date',
              'travellers',
              'message',
              'status',
              'created_at',

        ]

        read_only_fields = [ 'id', 'status', 'created_at', ]