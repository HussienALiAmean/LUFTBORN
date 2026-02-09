using LUFTBORN.Application.DTOs.Auth;

namespace LUFTBORN.Application.Interfaces
{
    public interface IApplicationUserManager
    {
        Task<bool> CheckPasswordAsync(string email, string password);
        Task<Guid> GetUserIdByEmailAsync(string email);
        Task<string> GetUserEmailByIdAsync(Guid id);

        Task<Guid> CreateUserWithRoleAsync(string email, string name);
        Task<RefreshTokensDTo?> GetRefreshTokenAsync(string tokenHash);
        Task AddRefreshTokenAsync(Guid userId, string tokenHash, DateTime expiresAt);
        Task RevokeRefreshTokenAsync(Guid tokenId);
    }
}
