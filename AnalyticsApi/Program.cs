using AnalyticsApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Tambahkan servis ke container.
builder.Services.AddControllers();

// Menggunakan OpenAPI bawaan .NET 9 yang super enteng
builder.Services.AddOpenApi();

builder.Services.AddHttpClient<OllamaService>();
builder.Services.AddScoped<SqlService>();

// 1. Registrasi Policy CORS Default
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

var app = builder.Build();

// Konfigurasi HTTP request pipeline (Middleware).
if (app.Environment.IsDevelopment())
{
    // Generate endpoint JSON dokumentasi (/openapi/v1.json)
    app.MapOpenApi();

    // Aktifkan Swagger UI dan arahkan ke endpoint JSON di atas
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json", "Analytics API v1");

        // Membuat Swagger UI langsung muncul di halaman utama (http://localhost:5277/)
        options.RoutePrefix = string.Empty;
    });
}

// 2. WAJIB PANGGIL UseCors() di sini (Sebelum Routing & MapControllers)
app.UseCors();

app.MapControllers();

app.Run();