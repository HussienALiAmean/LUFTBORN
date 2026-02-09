using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Departments.Commands.Delete
{
    public class DeleteDepartmentCommandHandler : IRequestHandler<DeleteDepartmentCommand, Result<Unit>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<DeleteDepartmentCommandHandler> _logger;

        public DeleteDepartmentCommandHandler(IUnitOfWork unitOfWork, ILogger<DeleteDepartmentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<Result<Unit>> Handle(DeleteDepartmentCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Deleting department with ID: {DepartmentId}", request.Id);
            var department = await _unitOfWork.Departments.GetByIdAsync(request.Id);
            if (department == null)
            {
                _logger.LogWarning("Department with ID: {DepartmentId} not found", request.Id);
                return Result<Unit>.Failure("Department not found");
            }

            _unitOfWork.Departments.Remove(department);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            _logger.LogInformation("Department with ID: {DepartmentId} deleted", request.Id);

            return Result<Unit>.Success(Unit.Value);
        }


    }

}
