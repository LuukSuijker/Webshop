using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Webshop.Domain.Entities;

namespace Webshop.Infrastructure.Persistence.Configurations;

public class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> builder)
    {
        builder.Property(p => p.Name).IsRequired().HasMaxLength(200);
        builder.Property(p => p.Description).HasMaxLength(2000);
        builder.Property(p => p.Price).HasPrecision(18, 2);

        builder.HasOne(p => p.Category)
               .WithMany(c => c.Products)
               .HasForeignKey(p => p.CategoryId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasData(
            new Product { Id = 1, Name = "T-Shirt", Description = "Comfortabel T-shirt", Price = 29.95m, Stock = 10, CategoryId = 1 },
            new Product { Id = 2, Name = "Ketting", Description = "Silveren Ketting", Price = 19.95m, Stock = 50, CategoryId = 2 }
        );
    }
}