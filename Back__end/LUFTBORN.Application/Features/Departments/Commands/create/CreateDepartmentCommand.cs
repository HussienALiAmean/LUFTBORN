using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Departments.Commands.create
{
    public record CreateDepartmentCommand(CreateDepartmentDto Dto) : IRequest<Result<Guid>>;
}
