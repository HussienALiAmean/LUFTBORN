using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace LUFTBORN.API.Middleware
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<ExceptionMiddleware> _logger;

        public ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
        {
            _next = next;
            _logger = logger;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var errorresponse = "";

            try
            {
                await _next(context);
            }
            catch (KeyNotFoundException ex)
            {
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                errorresponse = ex.Message;
                await context.Response.WriteAsync(JsonSerializer.Serialize(new { error = errorresponse }));
            }
            catch (ValidationException ex)
            {
                context.Response.StatusCode = StatusCodes.Status400BadRequest;
                errorresponse = ex.Message;
                await context.Response.WriteAsync(JsonSerializer.Serialize(new { error = errorresponse }));
            }
            catch (Exception ex)
            {
                context.Response.StatusCode = StatusCodes.Status500InternalServerError;
                context.Response.ContentType = "application/json";
                errorresponse = "Internal Server Error : " + ex.Message;
                await context.Response.WriteAsync(JsonSerializer.Serialize(new { error = errorresponse }));
            }

        }
    }
}
