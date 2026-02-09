using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Features.Login.Queries;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.ValueObjects.Enums;
using MediatR;

public class RefreshTokenCommandHandler : IRequestHandler<RefreshTokenCommand, Result<AuthResponseDto>>
{
    private readonly IApplicationUserManager _userManager;
    private readonly ITokenService _tokenService;

    public RefreshTokenCommandHandler(IApplicationUserManager userManager, ITokenService tokenService)
    {
        _userManager = userManager;
        _tokenService = tokenService;
    }

    public async Task<Result<AuthResponseDto>> Handle(RefreshTokenCommand request, CancellationToken cancellationToken)
    {
        var tokenHash = _tokenService.HashToken(request.RefreshToken);

        var storedToken = await _userManager.GetRefreshTokenAsync(tokenHash);
        if (storedToken == null)
            return Result<AuthResponseDto>.Failure("Invalid or expired refresh token");

        await _userManager.RevokeRefreshTokenAsync(storedToken.Id);

        var useremail = await _userManager.GetUserEmailByIdAsync(storedToken.UserId);

        var newAccessToken = _tokenService.CreateToken(storedToken.UserId, useremail, UserRoleEnum.User.ToString());

        var newRefreshToken = _tokenService.GenerateRefreshToken();

        await _userManager.AddRefreshTokenAsync(storedToken.UserId, _tokenService.HashToken(newRefreshToken), DateTime.UtcNow.AddDays(7));

        return Result<AuthResponseDto>.Success(new AuthResponseDto { AccessToken = newAccessToken, RefreshToken = newRefreshToken });
    }
}
