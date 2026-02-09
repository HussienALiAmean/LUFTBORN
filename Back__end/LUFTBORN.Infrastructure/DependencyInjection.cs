using LUFTBORN.Application.Features;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Infrastructure.Identity;
using LUFTBORN.Infrastructure.Persistence;
using LUFTBORN.Infrastructure.Repositories;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;


namespace LUFTBORN.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {

        // DbContext
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(
                configuration.GetConnectionString("Default")));

        //Identity + JWT


        services.AddScoped<ITokenService, JwtTokenService>();

        // MediatR registration
        services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(IApplicationAssemblyMarker).Assembly));

        // Repositories
        services.AddScoped<IUnitOfWork, UnitOfWork>();
        services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));

        //Identity manger
        services.AddScoped<IApplicationUserManager, ApplicationUserManager>();


        return services;

    }

}
