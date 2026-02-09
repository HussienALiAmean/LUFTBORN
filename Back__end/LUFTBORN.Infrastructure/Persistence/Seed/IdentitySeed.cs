using LUFTBORN.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity;

namespace LUFTBORN.Infrastructure.Persistence.Seed
{
    public static class IdentitySeed
    {
        public static ApplicationUser DefaultUser
        {
            get
            {
                var hasher = new PasswordHasher<ApplicationUser>();

                var user = new ApplicationUser
                {
                    Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                    UserName = "Admin",
                    NormalizedUserName = "Admin",
                    Email = "Admin@luftborn.com",
                    NormalizedEmail = "Admin@LUFTBORN.COM",
                    EmailConfirmed = true,

                    SecurityStamp = Guid.NewGuid().ToString()
                };

                user.PasswordHash = hasher.HashPassword(user, "Admin@123");

                return user;
            }
        }
    }
}
