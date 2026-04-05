from django.urls import path
from .views import OrderCreateView, OrderDetailView, DeliveryZoneListView

urlpatterns = [
    path('', OrderCreateView.as_view(), name='order-create'),
    path('<int:pk>/', OrderDetailView.as_view(), name='order-detail'),
    path('zones/', DeliveryZoneListView.as_view(), name='zone-list'),
]