import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from app.models import Product

for p in Product.objects.all():
    img_str = str(p.image)
    if img_str.startswith('/images/'):
        new_path = img_str.replace('/images/', '', 1)
        p.image = new_path
        p.save()
        print(f'Fixed: {p.name} -> {p.image}')
    else:
        print(f'OK: {p.name} -> {p.image}')

print('\nDone!')
