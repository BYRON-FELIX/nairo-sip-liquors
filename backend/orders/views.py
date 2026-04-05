from rest_framework import generics
from .models import Order, DeliveryZone
from .serializers import OrderSerializer, DeliveryZoneSerializer

class DeliveryZoneListView(generics.ListAPIView):
    serializer_class = DeliveryZoneSerializer

    def get_queryset(self):
        return DeliveryZone.objects.filter(is_active=True)


class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer


class OrderDetailView(generics.RetrieveAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer