from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient

class PageAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        
    def test_health_check(self):
        response = self.client.get(reverse('health-check'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})