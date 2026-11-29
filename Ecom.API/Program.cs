using Ecom.API.Middleware;
using Ecom.infrastructure;
using Ecom.infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Ecom.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.infrastructureConfiguration(builder.Configuration);
            builder.Services.AddMemoryCache();
            builder.Services.AddControllers();

            // Swagger setup
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());

            // CORS configuration (utile si on appelle l'API directement depuis http://localhost:4200)
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("CORSPolicy",
                builder =>
                {
                    builder.WithOrigins("http://localhost:4200", "https://localhost:4200")
                           .AllowAnyHeader()
                           .AllowAnyMethod()
                           .AllowCredentials();
                });
            });

            var app = builder.Build();

            // Crée / met à jour la base de données automatiquement au démarrage
            // (plus besoin de lancer "Update-Database" à la main) + ajoute des produits de démo.
            using (var scope = app.Services.CreateScope())
            {
                var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                db.Database.Migrate();
                DemoData.Seed(db, app.Environment.WebRootPath);
            }

            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }
            else
            {
                // En développement on reste en http pour que le proxy Angular fonctionne simplement
                app.UseHttpsRedirection();
            }

            app.UseRouting();

            // Enable CORS
            app.UseCors("CORSPolicy");

            // Enable authentication and authorization
            app.UseAuthentication();
            app.UseAuthorization();

            // Custom exception handling middleware
            app.UseMiddleware<ExceptionsMiddleware>();

            app.UseStaticFiles();
            app.MapControllers();

            app.Run();
        }
    }
}
