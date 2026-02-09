using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Departments.Queries.ByID
{
    public record GetDepartmentByIdQuery(Guid Id) : IRequest<Result<ReadDepartmentDto?>>;

}
