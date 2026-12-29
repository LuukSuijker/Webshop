using Webshop.Domain.Entities;

namespace Webshop.Application.Interfaces;

public interface ICategoryRepository
{
    Task<List<Category>> GetAllAsync();
}