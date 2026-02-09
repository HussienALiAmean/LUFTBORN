using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.ValueObjects.Enums;
using LUFTBORN.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace LUFTBORN.Infrastructure.Identity
{
    public class ApplicationUserManager : IApplicationUserManager
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly AppDbContext _context;


        public ApplicationUserManager(UserManager<ApplicationUser> userManager, AppDbContext context)
        {
            _userManager = userManager;
            _context = context;
        }

        public async Task<bool> CheckPasswordAsync(string email, string password)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null) return false;

            return await _userManager.CheckPasswordAsync(user, password);
        }

        public async Task<Guid> GetUserIdByEmailAsync(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null) return Guid.Empty;

            return user.Id;
        }
        public async Task<string> GetUserEmailByIdAsync(Guid id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());
            if (user == null)
                return "";

            return user?.Email;
        }

        public async Task<Guid> CreateUserWithRoleAsync(string email, string name)
        {
            var user = await CreateUserAsync(email, name);
            await AddToRoleAsync(user, UserRoleEnum.User.ToString());
            return user.Id;
        }

        public async Task<RefreshTokensDTo?> GetRefreshTokenAsync(string tokenHash)
        {
            var refreshToken = await _context.RefreshTokens
                                        .Include(t => t.User)
                                        .FirstOrDefaultAsync(t => t.TokenHash == tokenHash && !t.IsRevoked && t.ExpiresAt > DateTime.UtcNow);

            return string.IsNullOrEmpty(refreshToken?.TokenHash) ? null : new RefreshTokensDTo
            {
                Id = refreshToken.Id,
                UserId = refreshToken.UserId,
                TokenHash = refreshToken.TokenHash,
                ExpiresAt = refreshToken.ExpiresAt,
                IsRevoked = refreshToken.IsRevoked,
                CreatedAt = refreshToken.CreatedAt,
            };
        }

        public async Task AddRefreshTokenAsync(Guid userId, string tokenHash, DateTime expiresAt)
        {
            _context.RefreshTokens.Add(new RefreshToken
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                TokenHash = tokenHash,
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = expiresAt,
                IsRevoked = false
            });
            await _context.SaveChangesAsync();
        }

        public async Task RevokeRefreshTokenAsync(Guid tokenId)
        {
            var token = await _context.RefreshTokens.FindAsync(tokenId);
            if (token != null)
            {
                token.IsRevoked = true;
                await _context.SaveChangesAsync();
            }
        }

        private async Task<ApplicationUser> CreateUserAsync(string email, string password = "DefaultPassword123!")
        {
            var user = new ApplicationUser
            {
                Id = Guid.NewGuid(),
                Email = email,
                UserName = email,
                EmailConfirmed = true,
                SecurityStamp = Guid.NewGuid().ToString()

            };

            var result = await _userManager.CreateAsync(user, password);
            if (!result.Succeeded)
                throw new Exception(string.Join("; ", result.Errors.Select(e => e.Description)));

            return user;
        }

        private async Task AddToRoleAsync(ApplicationUser user, string roleName)
        {
            await _userManager.AddToRoleAsync(user, roleName);
        }

    }
}
