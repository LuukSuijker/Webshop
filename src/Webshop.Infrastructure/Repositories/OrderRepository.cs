using Microsoft.EntityFrameworkCore;
using Webshop.Application.Interfaces;
using Webshop.Domain.Entities;
using Webshop.Infrastructure.Persistence;

namespace Webshop.Infrastructure.Repositories;

public class OrderRepository : IOrderRepository
{
    private readonly WebshopDbContext _db;

    public OrderRepository(WebshopDbContext db)
    {
        _db = db;
    }

    public void Add(Order order) => _db.Orders.Add(order);

    public Task<List<Order>> GetForUserAsync(string userId) =>
        _db.Orders.AsNoTracking()
           .Include(o => o.Lines)
           .Where(o => o.UserId == userId)
           .OrderByDescending(o => o.CreatedAt)
           .ToListAsync();

    public Task<Order?> GetByIdForUserAsync(int id, string userId) =>
        _db.Orders.AsNoTracking()
           .Include(o => o.Lines)
           .FirstOrDefaultAsync(o => o.Id == id && o.UserId == userId);

    public Task<Order?> GetByIdForUserForUpdateAsync(int id, string userId) =>
        _db.Orders.Include(o => o.Lines).FirstOrDefaultAsync(o => o.Id == id && o.UserId == userId);

    public Task SaveChangesAsync() => _db.SaveChangesAsync();
}