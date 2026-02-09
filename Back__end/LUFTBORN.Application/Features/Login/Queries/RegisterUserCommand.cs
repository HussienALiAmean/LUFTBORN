using LUFTBORN.Application.DTOs.Auth;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Login.Queries
{
    public record RegisterUserCommand(string Email, string Password) : IRequest<Result<AuthResponseDto>>;
}
