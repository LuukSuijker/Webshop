using Webshop.Domain.Entities;

namespace Webshop.Application.Interfaces;

public interface IProductRepository
{
    Task<List<Product>> GetAllAsync(int? categoryId = null);
    Task<Product?> GetByIdAsync(int id);
    Task<List<Product>> GetByIdsForUpdateAsync(IEnumerable<int> ids);
}