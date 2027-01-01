namespace Webshop.Application.Orders;

public class OrderException : Exception
{
    public OrderException(string message) : base(message) { }
}