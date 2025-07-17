#from django.contrib.auth.models import AbstractUser
#from django.db import models
#from django.conf import settings
#from minio_storage.storage import MinioMediaStorage

# User(AbstractUser):
  # avatar = models.ImageField(
  #      upload_to='avatars/',
  #      blank=True,
   #     null=True,
   #     storage=MinioMediaStorage() if hasattr(settings, 'MINIO_STORAGE_ENDPOINT') else None
  #  )

  #  class Meta:
  #      verbose_name = 'User'
  #      verbose_name_plural = 'Users'

  ##############################
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    pass  # Временно без поля avatar