from app import views
from django.urls import path

urlpatterns = [
    path('', views.getRoutes, name='getRoutes'),

    # Product URLs
    path('products/', views.getProducts, name='getProducts'),
    path('product/<str:pk>/', views.getProduct, name='getProduct'),

    # Admin Product CRUD
    path('products/create/', views.createProduct, name='product-create'),
    path('products/update/<str:pk>/', views.updateProduct, name='product-update'),
    path('products/delete/<str:pk>/', views.deleteProduct, name='product-delete'),
    path('products/upload/<str:pk>/', views.uploadImage, name='image-upload'),

    # User Auth URLs
    path('users/login/', views.MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('users/signup/', views.registerUser, name='register'),
    path('users/profile/', views.getUserProfile, name='user_profile'),
    path('users/profile/update/', views.updateUserProfile, name='user-profile-update'),

    # Admin User CRUD
    path('users/', views.getUsers, name='users'),
    path('users/<str:pk>/', views.getUserById, name='user'),
    path('users/update/<str:pk>/', views.updateUser, name='user-update'),
    path('users/delete/<str:pk>/', views.deleteUser, name='user-delete'),

    # Order URLs
    path('orders/add/', views.addOrderItems, name='orders-add'),
    path('orders/myorders/', views.getMyOrders, name='myorders'),
    path('orders/', views.getOrders, name='orders'),
    path('orders/<str:pk>/', views.getOrderById, name='user-order'),
    path('orders/<str:pk>/pay/', views.updateOrderToPaid, name='pay'),
    path('orders/<str:pk>/deliver/', views.updateOrderToDelivered, name='deliver'),
]