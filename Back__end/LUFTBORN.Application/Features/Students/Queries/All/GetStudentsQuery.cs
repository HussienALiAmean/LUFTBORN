using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Queries.All
{
    public record GetStudentsQuery(int PageNumber, int PageSize) : IRequest<Result<PagedResult<ReadStudentDto>>>;

}
