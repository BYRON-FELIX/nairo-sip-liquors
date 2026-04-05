from django.db import models
from products.models import Product

class DeliveryZone(models.Model):
    name = models.CharField(max_length=200)
    areas = models.TextField(help_text="e.g. Westlands, Kilimani, Upperhill")
    fee = models.DecimalField(max_digits=10, decimal_places=2)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} — KES {self.fee}"

    class Meta:
        ordering = ['fee']


class Order(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('out_for_delivery', 'Out for Delivery'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    PAYMENT_CHOICES = [
        ('mpesa', 'M-Pesa'),
        ('cash', 'Cash on Delivery'),
    ]

    customer_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True, null=True)
    delivery_address = models.TextField()
    landmark = models.CharField(max_length=200, blank=True,
                                help_text="e.g. Near Junction Mall")
    delivery_zone = models.ForeignKey(DeliveryZone, on_delete=models.SET_NULL,
                                      null=True, blank=True,
                                      related_name='orders')
    payment_method = models.CharField(max_length=20,
                                      choices=PAYMENT_CHOICES, default='mpesa')
    status = models.CharField(max_length=20,
                              choices=STATUS_CHOICES, default='pending')
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} — {self.customer_name}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE,
                              related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.quantity}x {self.product.name}"