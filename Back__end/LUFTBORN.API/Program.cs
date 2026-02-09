using FluentValidation.AspNetCore;
using LUFTBORN.API.Middleware;
using LUFTBORN.Application.Mapping;
using LUFTBORN.Application.Validation;
using LUFTBORN.Infrastructure;
using LUFTBORN.Infrastructure.Identity;
using LUFTBORN.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using Serilog;
using System.Text;


namespace LUFTBORN.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Logging.ClearProviders();
            builder.Host.UseSerilog((context, services, configuration) =>
            {
                configuration
                    .ReadFrom.Configuration(context.Configuration)
                    .ReadFrom.Services(services)
                    .Enrich.FromLogContext()
                    .Enrich.WithMachineName()
                    .Enrich.WithThreadId();
            });
            builder.Services.AddControllers()
                            .AddFluentValidation(cfg => cfg.RegisterValidatorsFromAssemblyContaining<CreateStudentValidator>());

            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            builder.Services.AddInfrastructure(builder.Configuration);

            builder.Services.AddIdentity<ApplicationUser, IdentityRole<Guid>>(options =>
            {
                options.Password.RequireDigit = true;
                options.Password.RequiredLength = 6;
            }).AddEntityFrameworkStores<AppDbContext>()
              .AddDefaultTokenProviders();

            builder.Services.AddAuthentication(options =>
                        {
                            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
                        }).AddJwtBearer("LocalIdentity", options =>

                            {
                                options.TokenValidationParameters = new TokenValidationParameters
                                {
                                    ValidateIssuer = true,
                                    ValidateAudience = true,
                                    ValidateLifetime = true,
                                    ValidateIssuerSigningKey = true,
                                    ValidIssuer = builder.Configuration["Jwt:Issuer"],
                                    ValidAudience = builder.Configuration["Jwt:Audience"],
                                    IssuerSigningKey = new SymmetricSecurityKey(
                                        Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
                                };

                            }).AddJwtBearer("ADFS", options =>
                            {
                                options.Authority = builder.Configuration["Adfs:Authority"];
                                options.Audience = builder.Configuration["AzureAd:Audience"];
                                options.RequireHttpsMetadata = false; // Set to true in production

                                options.TokenValidationParameters = new TokenValidationParameters
                                {
                                    ValidateAudience = true,
                                    ValidAudience = builder.Configuration["AzureAd:Audience"],
                                    ValidateIssuer = true,
                                    ValidIssuers = new[]
                                    {
                                        "http://adfs.yourcompany.com/adfs/services/trust",
                                        "https://adfs.yourcompany.com/adfs/services/trust"
                                    },
                                    ValidateLifetime = true,
                                    ValidateIssuerSigningKey = true,
                                    ClockSkew = TimeSpan.FromMinutes(5)
                                };

                                options.MetadataAddress = builder.Configuration["Adfs:MetadataAddress"];

                                // For debugging
                                options.Events = new JwtBearerEvents
                                {
                                    OnAuthenticationFailed = context =>
                                    {
                                        Console.WriteLine($"Authentication failed: {context.Exception.Message}");
                                        return Task.CompletedTask;
                                    },
                                    OnTokenValidated = context =>
                                    {
                                        Console.WriteLine($"Token validated for: {context.Principal.Identity.Name}");
                                        return Task.CompletedTask;
                                    }
                                };
                            });

            builder.Services.AddAutoMapper(typeof(MappingProfile).Assembly);

            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AngularApp", policy =>
                        {
                            policy.WithOrigins(
                                    "http://localhost:4200",
                                    "https://localhost:4200",
                                    "http://localhost:4201",
                                    "https://localhost:4201"
                                )
                                .AllowAnyHeader()
                                .AllowAnyMethod()
                                .AllowCredentials()
                                .WithExposedHeaders("X-Pagination");
                        });
            });

            var app = builder.Build();
            app.UseRouting();
            app.UseCors("AngularApp");

            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();

            }
            app.UseSerilogRequestLogging(options =>
            {
                options.MessageTemplate =
                    "HTTP {RequestMethod} {RequestPath} responded {StatusCode} in {Elapsed:0.0000} ms";
            });
            app.UseHttpsRedirection();
            app.UseMiddleware<ExceptionMiddleware>();
            app.UseAuthentication();
            app.UseAuthorization();
            app.MapControllers();

            app.Run();

        }
    }
}
