using LUFTBORN.Application.DTOs.genarice;
using MediatR;

namespace LUFTBORN.Application.Features.Students.Commands.Delete
{
    public record DeleteStudentCommand(Guid Id) : IRequest<Result<Unit>>;

}
