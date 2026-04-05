from django.contrib import admin
from .models import Offer

@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ['title', 'product', 'discount_percent', 
                    'original_price', 'offer_price', 'is_active',
                    'start_date', 'end_date']
    list_filter = ['is_active']
    list_editable = ['is_active']
    search_fields = ['title']