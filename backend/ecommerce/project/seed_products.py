import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from app.models import Product
from app.products import products
from django.contrib.auth.models import User

user = User.objects.filter(is_superuser=True).first()
print(f'Using user: {user.username}')

for p in products:
    Product.objects.create(
        user=user,
        name=p['name'],
        image=p['image'],
        brand=p['brand'],
        category=p['category'],
        description=p['description'],
        rating=p['rating'],
        numReviews=p['numReviews'],
        price=p['price'],
        countInStock=p['countInStock'],
    )
    print(f'  Created: {p["name"]}')

print(f'\nTotal products now: {Product.objects.count()}')
