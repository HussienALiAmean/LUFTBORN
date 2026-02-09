using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Students.Commands.Update
{
    public class UpdateStudentCommandHandler : IRequestHandler<UpdateStudentCommand, Result<Unit>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<UpdateStudentCommandHandler> _logger;


        public UpdateStudentCommandHandler(IUnitOfWork unitOfWork, ILogger<UpdateStudentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<Result<Unit>> Handle(UpdateStudentCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Updating student with ID: {StudentId}", request.Dto.Id);
            var student = await _unitOfWork.Students.GetByIdAsync(request.Dto.Id);
            if (student == null)
            {
                _logger.LogWarning("Student not found with ID: {StudentId}", request.Dto.Id);
                return Result<Unit>.Failure("Student not found");
            }
            // Ensure department exists
            var dept = await _unitOfWork.Departments.GetByIdAsync(request.Dto.DepartmentId);
            if (dept == null)
            {
                _logger.LogWarning("Department not found with ID: {DepartmentId}", request.Dto.DepartmentId);
                return Result<Unit>.Failure("Department not found");
            }

            student.Update(request.Dto.FullName, request.Dto.DepartmentId);
            _unitOfWork.Students.Update(student);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
            _logger.LogInformation("Student with ID: {StudentId} updated", request.Dto.Id);
            return Result<Unit>.Success(Unit.Value);
        }
    }

}
