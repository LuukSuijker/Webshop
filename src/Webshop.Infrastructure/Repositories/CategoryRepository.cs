using Microsoft.EntityFrameworkCore;
using Webshop.Application.Interfaces;
using Webshop.Domain.Entities;
using Webshop.Infrastructure.Persistence;

namespace Webshop.Infrastructure.Repositories;

public class CategoryRepository : ICategoryRepository
{
    private readonly WebshopDbContext _db;

    public CategoryRepository(WebshopDbContext db)
    {
        _db = db;
    }

    public Task<List<Category>> GetAllAsync() =>
        _db.Categories.AsNoTracking().OrderBy(c => c.Name).ToListAsync();
}