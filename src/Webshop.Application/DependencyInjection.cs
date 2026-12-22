using Microsoft.Extensions.DependencyInjection;
using Webshop.Application.Products;

namespace Webshop.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<ProductService>();
        return services;
    }
}