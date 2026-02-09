using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Departments.Commands.Update
{
    public class UpdateDepartmentCommandHandler : IRequestHandler<UpdateDepartmentCommand, Result<Unit>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<UpdateDepartmentCommandHandler> _logger;

        public UpdateDepartmentCommandHandler(IUnitOfWork unitOfWork, ILogger<UpdateDepartmentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<Result<Unit>> Handle(UpdateDepartmentCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Updating department with ID: {DepartmentId}", request.Dto.Id);

            var department = await _unitOfWork.Departments.GetByIdAsync(request.Dto.Id);
            if (department == null)
            {
                _logger.LogWarning("Department with ID: {DepartmentId} not found", request.Dto.Id);
                return Result<Unit>.Failure("Department not found");
            }

            department.Update(request.Dto.Name, request.Dto.Description);
            _unitOfWork.Departments.Update(department);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            _logger.LogInformation("Department with ID: {DepartmentId} updated", request.Dto.Id);

            return Result<Unit>.Success(Unit.Value);
        }
    }

}
