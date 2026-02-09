using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Login.command
{
    public record LoginCommand(string Email, string Password) : IRequest<Result<AuthResponseDto>>;
}
