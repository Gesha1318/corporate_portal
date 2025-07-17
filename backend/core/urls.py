from rest_framework.routers import DefaultRouter
from .views import SectionViewSet, ArticleViewSet, FileViewSet

router = DefaultRouter()
router.register(r'sections', SectionViewSet)
router.register(r'articles', ArticleViewSet)
router.register(r'files', FileViewSet)

urlpatterns = router.urls