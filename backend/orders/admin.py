from django.contrib import admin
from .models import Order, OrderItem, DeliveryZone

@admin.register(DeliveryZone)
class DeliveryZoneAdmin(admin.ModelAdmin):
    list_display = ['name', 'fee', 'areas', 'is_active']
    list_editable = ['fee', 'is_active']
    search_fields = ['name', 'areas']


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product', 'quantity', 'unit_price']


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer_name', 'phone', 'delivery_zone',
                    'payment_method', 'status', 'delivery_fee',
                    'total_amount', 'created_at']
    list_filter = ['status', 'payment_method', 'delivery_zone']
    search_fields = ['customer_name', 'phone']
    list_editable = ['status']
    readonly_fields = ['created_at']
    inlines = [OrderItemInline]