using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Students.Commands.Delete
{
    public class DeleteStudentCommandHandler : IRequestHandler<DeleteStudentCommand, Result<Unit>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<DeleteStudentCommandHandler> _logger;

        public DeleteStudentCommandHandler(IUnitOfWork unitOfWork, ILogger<DeleteStudentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<Result<Unit>> Handle(DeleteStudentCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Deleting student with ID: {StudentId}", request.Id);
            var student = await _unitOfWork.Students.GetByIdAsync(request.Id);
            if (student == null)
            {
                _logger.LogWarning("Student not found with ID: {StudentId}", request.Id);
                return Result<Unit>.Failure("Student not found");
            }

            _unitOfWork.Students.Remove(student);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            _logger.LogInformation("Student with ID: {StudentId} deleted", request.Id);
            return Result<Unit>.Success(Unit.Value);
        }
    }

}
