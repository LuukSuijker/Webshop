namespace Webshop.Application.Orders;

// Wat de frontend stuurt
public record PlaceOrderRequest(List<OrderItemRequest> Items, AddressDto ShippingAddress);
public record OrderItemRequest(int ProductId, int Quantity);
public record AddressDto(string FullName, string Street, string HouseNumber, string PostalCode, string City);

// Wat de API teruggeeft
public record OrderDto(int Id, DateTime CreatedAt, string Status, decimal Total, AddressDto ShippingAddress, List<OrderLineDto> Lines);
public record OrderLineDto(int ProductId, string ProductName, decimal UnitPrice, int Quantity);
public record SimulatePaymentRequest(bool Success);