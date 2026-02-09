namespace LUFTBORN.Application.DTOs.Auth
{
    public record AuthResponseDto
    {
        public string AccessToken { get; init; } = default!;
        public string RefreshToken { get; init; } = default!;
    }
}
