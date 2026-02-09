using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Departments.Commands.Delete
{
    public record DeleteDepartmentCommand(Guid Id) : IRequest<Result<Unit>>;

}
