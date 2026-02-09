using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Departments.Queries.All
{
    public record GetDepartmentsQuery(int PageNumber, int PageSize) : IRequest<Result<PagedResult<ReadDepartmentDto>>>;
}
