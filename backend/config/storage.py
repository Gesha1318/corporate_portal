from minio_storage.storage import MinioMediaStorage
from django.conf import settings

class CustomMinioStorage(MinioMediaStorage):
    def get_available_name(self, name, max_length=None):
        if self.exists(name):
            self.delete(name)
        return name