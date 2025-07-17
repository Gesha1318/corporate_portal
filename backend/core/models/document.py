from django.db import models
from core.models.user import User
from core.models.section import Section

class Document(models.Model):
    title = models.CharField(max_length=255)
    file = models.FileField(upload_to='documents/')
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    uploaded_by = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    metadata = models.JSONField(default=dict)

    class Meta:
        permissions = [
            ('can_approve', 'Can approve documents'),
        ]