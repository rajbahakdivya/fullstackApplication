using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();

// Define CORS policy to allow React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173") //
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // Optional: only if you're using cookies/auth
    });
});

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();


app.UseCors("AllowReactApp");

app.UseHttpsRedirection();
app.UseAuthorization();

// Serve static files
app.UseStaticFiles();

// Map controllers
app.MapControllers();

// Swagger UI
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Gallery API v1");
    c.RoutePrefix = "swagger";
});

app.Run();
