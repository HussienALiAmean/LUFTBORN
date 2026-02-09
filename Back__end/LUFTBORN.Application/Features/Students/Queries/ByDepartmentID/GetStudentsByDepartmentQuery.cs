using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Queries.ByDepartementID
{
    public record GetStudentsByDepartmentQuery(Guid DepartmentId, int PageNumber, int PageSize) : IRequest<Result<PagedResult<ReadStudentDto>>>;
}
