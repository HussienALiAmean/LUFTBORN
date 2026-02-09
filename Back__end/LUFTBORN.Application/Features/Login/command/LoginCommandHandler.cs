using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.ValueObjects.Enums;
using MediatR;
using Microsoft.Extensions.Logging;
namespace LUFTBORN.Application.Features.Login.command
{
    public class LoginCommandHandler : IRequestHandler<LoginCommand, Result<AuthResponseDto>>
    {
        private readonly IApplicationUserManager _userManager;
        private readonly ITokenService _tokenService;
        private readonly ILogger<LoginCommandHandler> _logger;

        public LoginCommandHandler(IApplicationUserManager userManager, ITokenService tokenService, ILogger<LoginCommandHandler> logger)
        {
            _userManager = userManager;
            _tokenService = tokenService;
            _logger = logger;
        }

        public async Task<Result<AuthResponseDto>> Handle(LoginCommand request, CancellationToken ct)
        {
            _logger.LogInformation("Attempting login for email: {Email}", request.Email);
            var valid = await _userManager.CheckPasswordAsync(request.Email, request.Password);
            if (!valid)
                return Result<AuthResponseDto>.Failure("Invalid email or password.");

            var userId = await _userManager.GetUserIdByEmailAsync(request.Email);
            _logger.LogInformation("User ID retrieved for email {Email}: {UserID}", request.Email, userId);
            var token = _tokenService.CreateToken(userId, request.Email, UserRoleEnum.User.ToString());
            var refreshToken = _tokenService.GenerateRefreshToken();
            await _userManager.AddRefreshTokenAsync(userId, _tokenService.HashToken(refreshToken), DateTime.UtcNow.AddDays(7));

            return Result<AuthResponseDto>.Success(new AuthResponseDto { AccessToken = token, RefreshToken = refreshToken });
        }
    }

}
