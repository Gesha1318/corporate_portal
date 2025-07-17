from rest_framework.viewsets import ModelViewSet
from core.models import Document
from core.api.serializers import DocumentSerializer
from core.permissions import HasSectionPermission

class DocumentViewSet(ModelViewSet):
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer
    permission_classes = [HasSectionPermission]

    def perform_create(self, serializer):
        serializer.save(
            uploaded_by=self.request.user,
            section_id=self.request.data['section']
        )