using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.ValueObjects.Enums;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Login.command
{
    public class AdfsLoginCommandHandler : IRequestHandler<AdfsLoginCommand, Result<AuthResponseDto>>
    {
        private readonly IApplicationUserManager _applicationUserManager;
        private readonly ITokenService _tokenService;
        private readonly ILogger<AdfsLoginCommandHandler> _logger;

        public AdfsLoginCommandHandler(IApplicationUserManager applicationUserManager, ITokenService tokenService, ILogger<AdfsLoginCommandHandler> logger)
        {
            _applicationUserManager = applicationUserManager;
            _tokenService = tokenService;
            _logger = logger;
        }

        public async Task<Result<AuthResponseDto>> Handle(AdfsLoginCommand request, CancellationToken cancellationToken)
        {
            var (email, name) = _tokenService.ReadJWTToken(request.AdfsToken);

            var userID = await _applicationUserManager.GetUserIdByEmailAsync(email);
            _logger.LogInformation("User ID retrieved for email {Email}: {UserID}", email, userID);

            if (userID == Guid.Empty)
            {
                userID = await _applicationUserManager.CreateUserWithRoleAsync(email, name);
                // after creation we will send Email with password to user email address
                // or create with random password and keep him login by SSO ASDF token without need to login with password
            }

            var token = _tokenService.CreateToken(userID, email, UserRoleEnum.User.ToString());
            var refreshToken = _tokenService.GenerateRefreshToken();
            await _applicationUserManager.AddRefreshTokenAsync(userID, _tokenService.HashToken(refreshToken), DateTime.UtcNow.AddDays(7));
            _logger.LogInformation("Token created for user ID {UserID}", userID);
            return Result<AuthResponseDto>.Success(new AuthResponseDto { AccessToken = token, RefreshToken = refreshToken });
        }
    }
}
