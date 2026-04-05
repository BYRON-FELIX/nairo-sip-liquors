from django.db import models
from products.models import Product

class Offer(models.Model):
    title = models.CharField(max_length=200)
    product = models.ForeignKey(Product, on_delete=models.CASCADE, 
                                related_name='offers', blank=True, null=True)
    badge_label = models.CharField(max_length=100, 
                                   help_text="e.g. 'Weekend Sip Special'")
    discount_percent = models.PositiveIntegerField()
    original_price = models.DecimalField(max_digits=10, decimal_places=2)
    offer_price = models.DecimalField(max_digits=10, decimal_places=2)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title
        