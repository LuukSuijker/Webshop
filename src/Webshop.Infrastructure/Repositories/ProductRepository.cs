using Microsoft.EntityFrameworkCore;
using Webshop.Application.Interfaces;
using Webshop.Domain.Entities;
using Webshop.Infrastructure.Persistence;

namespace Webshop.Infrastructure.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly WebshopDbContext _db;

    public ProductRepository(WebshopDbContext db)
    {
        _db = db;
    }

    public Task<List<Product>> GetAllAsync(int? categoryId = null)
    {
        var query = _db.Products.AsNoTracking().Include(p => p.Category).AsQueryable();

        if (categoryId is not null)
            query = query.Where(p => p.CategoryId == categoryId);

        return query.OrderBy(p => p.Name).ToListAsync();
    }

    public Task<Product?> GetByIdAsync(int id) =>
        _db.Products
           .AsNoTracking()
           .Include(p => p.Category)
           .FirstOrDefaultAsync(p => p.Id == id);
    
    public Task<List<Product>> GetByIdsForUpdateAsync(IEnumerable<int> ids) =>
    _db.Products.Where(p => ids.Contains(p.Id)).ToListAsync();
}