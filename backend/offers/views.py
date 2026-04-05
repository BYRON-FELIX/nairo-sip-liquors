from rest_framework import generics
from .models import Offer
from .serializers import OfferSerializer

class OfferListView(generics.ListAPIView):
    serializer_class = OfferSerializer

    def get_queryset(self):
        return Offer.objects.filter(is_active=True)