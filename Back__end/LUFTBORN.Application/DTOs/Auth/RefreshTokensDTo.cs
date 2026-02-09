
namespace LUFTBORN.Application.DTOs.Auth
{
    public class RefreshTokensDTo
    {
        public Guid Id { get; set; }

        public Guid UserId { get; set; }

        public string TokenHash { get; set; }

        public DateTime ExpiresAt { get; set; }
        public bool IsRevoked { get; set; }

        public DateTime CreatedAt { get; set; }
        public string CreatedByIp { get; set; }
    }
}
