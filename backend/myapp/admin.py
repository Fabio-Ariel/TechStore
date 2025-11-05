from django.contrib import admin

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "price", "stock", "discount_percentage", "is_featured", "created_at")
    search_fields = ("name", "description")
    list_filter = ("category", "is_featured", "created_at", "price")
    actions = ["mark_as_featured", "unmark_as_featured"]
    fieldsets = (
        ("Product Information", {
            "fields": ("name", "description", "price", "discount_percentage")
        }),
        ("Organization", {
            "fields": ("category",)
        }),
        ("Inventory", {
            "fields": ("stock", "image_url")
        }),
        ("Destaque", {
            "fields": ("is_featured",)
        }),
    )
    
    def mark_as_featured(self, request, queryset):
        updated = queryset.update(is_featured=True)
        self.message_user(request, f"{updated} produto(s) marcado(s) como destaque.")
    mark_as_featured.short_description = "Marcar como destaque"
    
    def unmark_as_featured(self, request, queryset):
        updated = queryset.update(is_featured=False)
        self.message_user(request, f"{updated} produto(s) desmarcado(s) como destaque.")
    unmark_as_featured.short_description = "Desmarcar como destaque"
