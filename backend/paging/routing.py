from django.urls import path
from . import consumers

websocket_urlpatterns = [
    path('ws/pages/', consumers.PageConsumer.as_asgi()),
]