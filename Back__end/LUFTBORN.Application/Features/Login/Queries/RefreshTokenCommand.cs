using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Login.Queries
{
    public record RefreshTokenCommand(string RefreshToken) : IRequest<Result<AuthResponseDto>>;

}
