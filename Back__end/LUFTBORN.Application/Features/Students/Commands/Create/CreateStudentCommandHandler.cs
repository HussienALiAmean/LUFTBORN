using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Students.Commands.Create
{
    public class CreateStudentCommandHandler : IRequestHandler<CreateStudentCommand, Result<Guid>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<CreateStudentCommandHandler> _logger;

        public CreateStudentCommandHandler(IUnitOfWork unitOfWork, ILogger<CreateStudentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<Result<Guid>> Handle(CreateStudentCommand request, CancellationToken cancellationToken)
        {

            _logger.LogInformation("Creating student with Name: {StudentName} in Department ID: {DepartmentId}", request.Dto.FullName, request.Dto.DepartmentId);
            var dept = await _unitOfWork.Departments.GetByIdAsync(request.Dto.DepartmentId);
            if (dept == null)
            {
                _logger.LogWarning("Department not found with ID: {DepartmentId}", request.Dto.DepartmentId);
                return Result<Guid>.Failure("Department not found");
            }

            var student = new Student(request.Dto.FullName, request.Dto.DepartmentId);
            await _unitOfWork.Students.AddAsync(student);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
            _logger.LogInformation("Student created with ID: {StudentId}", student.Id);
            return Result<Guid>.Success(student.Id);



        }
    }

}
