from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_header = "Nairo Sip Liquors"
admin.site.site_title = "Nairo Sip Admin"
admin.site.index_title = "Welcome to Nairo Sip Admin Panel"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/products/', include('products.urls')),
    path('api/offers/', include('offers.urls')),
    path('api/orders/', include('orders.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)