using Webshop.Domain.Enums;
using Webshop.Domain.ValueObjects;

namespace Webshop.Domain.Entities;

public class Order
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public OrderStatus Status { get; set; } = OrderStatus.Pending;
    public Address ShippingAddress { get; set; } = new();
    public decimal Total { get; set; }

    public List<OrderLine> Lines { get; set; } = new();
}