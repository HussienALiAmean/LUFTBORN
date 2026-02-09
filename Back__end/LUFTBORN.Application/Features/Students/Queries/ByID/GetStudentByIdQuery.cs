using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Queries.ByID
{
    public record GetStudentByIdQuery(Guid Id) : IRequest<Result<ReadStudentDto?>>;

}
