from rest_framework import serializers
from .models import Order, OrderItem, DeliveryZone

class DeliveryZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryZone
        fields = ['id', 'name', 'areas', 'fee']


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'unit_price']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    delivery_zone_name = serializers.CharField(
        source='delivery_zone.name', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'customer_name', 'phone', 'email',
            'delivery_address', 'landmark',
            'delivery_zone', 'delivery_zone_name',
            'payment_method', 'status', 'delivery_fee',
            'total_amount', 'notes', 'created_at', 'items'
        ]

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        for item in items_data:
            OrderItem.objects.create(order=order, **item)
        return order