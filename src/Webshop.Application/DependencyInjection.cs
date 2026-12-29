using Microsoft.Extensions.DependencyInjection;
using Webshop.Application.Categories;
using Webshop.Application.Products;

namespace Webshop.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<ProductService>();
        services.AddScoped<CategoryService>();
        return services;
    }
}