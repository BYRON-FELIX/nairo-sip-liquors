from rest_framework import serializers
from .models import Offer

class OfferSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    product_image = serializers.ImageField(source='product.image', read_only=True)

    class Meta:
        model = Offer
        fields = [
            'id', 'title', 'product', 'product_name', 'product_image',
            'badge_label', 'discount_percent', 'original_price',
            'offer_price', 'start_date', 'end_date', 'is_active'
        ]