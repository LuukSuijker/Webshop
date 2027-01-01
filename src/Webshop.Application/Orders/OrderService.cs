using Webshop.Application.Interfaces;
using Webshop.Domain.Entities;
using Webshop.Domain.ValueObjects;

namespace Webshop.Application.Orders;

public class OrderService
{
    private readonly IOrderRepository _orders;
    private readonly IProductRepository _products;

    public OrderService(IOrderRepository orders, IProductRepository products)
    {
        _orders = orders;
        _products = products;
    }

    public async Task<OrderDto> PlaceOrderAsync(string userId, PlaceOrderRequest request)
    {
        if (request.Items.Count == 0)
            throw new OrderException("De winkelwagen is leeg.");

        if (request.Items.Any(i => i.Quantity < 1))
            throw new OrderException("Elk aantal moet minstens 1 zijn.");

        var productIds = request.Items.Select(i => i.ProductId).Distinct().ToList();
        var products = await _products.GetByIdsForUpdateAsync(productIds);

        var order = new Order
        {
            UserId = userId,
            ShippingAddress = new Address
            {
                FullName = request.ShippingAddress.FullName,
                Street = request.ShippingAddress.Street,
                HouseNumber = request.ShippingAddress.HouseNumber,
                PostalCode = request.ShippingAddress.PostalCode,
                City = request.ShippingAddress.City
            }
        };

        foreach (var item in request.Items)
        {
            var product = products.FirstOrDefault(p => p.Id == item.ProductId)
                ?? throw new OrderException($"Product {item.ProductId} bestaat niet.");

            if (product.Stock < item.Quantity)
                throw new OrderException($"Niet genoeg voorraad van {product.Name}.");

            product.Stock -= item.Quantity;

            order.Lines.Add(new OrderLine
            {
                ProductId = product.Id,
                ProductName = product.Name,
                UnitPrice = product.Price,
                Quantity = item.Quantity
            });
        }

        order.Total = order.Lines.Sum(l => l.UnitPrice * l.Quantity);

        _orders.Add(order);
        await _orders.SaveChangesAsync();

        return ToDto(order);
    }

    public async Task<List<OrderDto>> GetForUserAsync(string userId)
    {
        var orders = await _orders.GetForUserAsync(userId);
        return orders.Select(ToDto).ToList();
    }

    public async Task<OrderDto?> GetByIdForUserAsync(int id, string userId)
    {
        var order = await _orders.GetByIdForUserAsync(id, userId);
        return order is null ? null : ToDto(order);
    }

    private static OrderDto ToDto(Order o) => new(
        o.Id,
        DateTime.SpecifyKind(o.CreatedAt, DateTimeKind.Utc),
        o.Status.ToString(),
        o.Total,
        new AddressDto(o.ShippingAddress.FullName, o.ShippingAddress.Street, o.ShippingAddress.HouseNumber, o.ShippingAddress.PostalCode, o.ShippingAddress.City), o.Lines.Select(l => new OrderLineDto(l.ProductId, l.ProductName, l.UnitPrice, l.Quantity)).ToList());
}