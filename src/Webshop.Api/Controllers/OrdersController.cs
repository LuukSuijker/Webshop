using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Webshop.Application.Orders;

namespace Webshop.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class OrdersController : ControllerBase
{
    private readonly OrderService _orderService;

    public OrdersController(OrderService orderService)
    {
        _orderService = orderService;
    }

    private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    [HttpPost]
    public async Task<ActionResult<OrderDto>> Place(PlaceOrderRequest request)
    {
        try
        {
            var order = await _orderService.PlaceOrderAsync(UserId, request);
            return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
        }
        catch (OrderException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpGet("mine")]
    public async Task<ActionResult<List<OrderDto>>> GetMine() =>
        Ok(await _orderService.GetForUserAsync(UserId));

    [HttpGet("{id:int}")]
    public async Task<ActionResult<OrderDto>> GetById(int id)
    {
        var order = await _orderService.GetByIdForUserAsync(id, UserId);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPost("{id:int}/pay")]
    public async Task<ActionResult<OrderDto>> Pay(int id, SimulatePaymentRequest request)
    {
        try
        {
            var order = await _orderService.SimulatePaymentAsync(id, UserId, request.Success);
            return order is null ? NotFound() : Ok(order);
        }
        catch (OrderException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}