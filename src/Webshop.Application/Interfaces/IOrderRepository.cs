using Webshop.Domain.Entities;

namespace Webshop.Application.Interfaces;

public interface IOrderRepository
{
    void Add(Order order);
    Task<List<Order>> GetForUserAsync(string userId);
    Task<Order?> GetByIdForUserAsync(int id, string userId);
    Task<Order?> GetByIdForUserForUpdateAsync(int id, string userId);
    Task SaveChangesAsync();
}