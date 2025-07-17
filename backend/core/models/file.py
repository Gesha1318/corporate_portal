from django.db import models
from .article import Article


class File(models.Model):
    article = models.ForeignKey(Article, on_delete=models.CASCADE)
    file = models.FileField(upload_to='files/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"File for {self.article.title}"