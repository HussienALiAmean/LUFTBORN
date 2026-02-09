using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Departments.Commands.Update
{
    public record UpdateDepartmentCommand(UpdateDepartmentDto Dto) : IRequest<Result<Unit>>;

}
