using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Commands.Create
{
    public record CreateStudentCommand(CreateStudentDto Dto) : IRequest<Result<Guid>>;

}
