from rest_framework.routers import DefaultRouter

from .viewsets import ProductViewSet, CategoryViewSet, UserViewSet

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'users', UserViewSet, basename='user')

urlpatterns = router.urls
