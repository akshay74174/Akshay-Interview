using CountryAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Razorpay.Api;

namespace CountryAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public PaymentController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpPost("CreateOrder")]
        public IActionResult CreateOrder(PaymentRequest request)
        {
            var key = _configuration["Razorpay:Key"];
            var secret = _configuration["Razorpay:Secret"];

            RazorpayClient client = new RazorpayClient(key, secret);

            Dictionary<string, object> options = new Dictionary<string, object>();

            options.Add("amount", request.Amount * 100);
            options.Add("currency", "INR");
            options.Add("receipt", Guid.NewGuid().ToString());

            Order order = client.Order.Create(options);

            return Ok(new
            {
                orderId = order["id"].ToString(),
                amount = order["amount"].ToString(),
                key = key
            });
        }
    }
}