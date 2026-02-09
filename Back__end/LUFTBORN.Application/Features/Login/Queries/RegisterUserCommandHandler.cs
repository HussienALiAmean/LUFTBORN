using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.ValueObjects.Enums;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Login.Queries
{
    public class RegisterUserCommandHandler : IRequestHandler<RegisterUserCommand, Result<AuthResponseDto>>
    {
        private readonly IApplicationUserManager _userManager;
        private readonly ITokenService _tokenService;
        private readonly ILogger<RegisterUserCommandHandler> _logger;



        public RegisterUserCommandHandler(IApplicationUserManager userManager, ITokenService tokenService, ILogger<RegisterUserCommandHandler> logger)
        {
            _userManager = userManager;
            _tokenService = tokenService;
            _logger = logger;
        }

        public async Task<Result<AuthResponseDto>> Handle(RegisterUserCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Registering user with email: {Email}", request.Email);

            var UserId = await _userManager.GetUserIdByEmailAsync(request.Email);
            if (UserId != Guid.Empty)
            {
                _logger.LogWarning("User with email {Email} already exists", request.Email);
                return Result<AuthResponseDto>.Failure("User already exists");
            }

            var userId = await _userManager.CreateUserWithRoleAsync(request.Email, request.Password);
            var token = _tokenService.CreateToken(userId, request.Email, UserRoleEnum.User.ToString());
            var refreshToken = _tokenService.GenerateRefreshToken();
            _logger.LogInformation("User registered with email {Email} and user ID {UserID}", request.Email, userId);
            await _userManager.AddRefreshTokenAsync(userId, _tokenService.HashToken(refreshToken), DateTime.UtcNow.AddDays(7));
            return Result<AuthResponseDto>.Success(new AuthResponseDto { AccessToken = token, RefreshToken = refreshToken });
        }
    }
}
