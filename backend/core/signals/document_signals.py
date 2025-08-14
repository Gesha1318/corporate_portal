from django.db.models.signals import post_save
from django.dispatch import receiver
from core.models import Document

@receiver(post_save, sender=Document)
def document_post_save(sender, instance, created, **kwargs):
	# Placeholder for post-save logic
	return None