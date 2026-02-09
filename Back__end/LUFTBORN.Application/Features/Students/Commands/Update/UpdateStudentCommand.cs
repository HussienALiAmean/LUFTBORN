using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Commands.Update
{
    public record UpdateStudentCommand(UpdateStudentDto Dto) : IRequest<Result<Unit>>;
}
