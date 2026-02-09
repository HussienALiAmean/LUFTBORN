using AutoMapper;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Features.Students.Commands.Create;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Departments.Commands.create
{
    public class CreateDepartmentCommandHandler : IRequestHandler<CreateDepartmentCommand, Result<Guid>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<CreateStudentCommandHandler> _logger;


        public CreateDepartmentCommandHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<CreateStudentCommandHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<Guid>> Handle(CreateDepartmentCommand request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Creating a new department with name: {DepartmentName}", request.Dto.Name);

            var department = new Department(request.Dto.Name, request.Dto.Description);

            await _unitOfWork.Departments.AddAsync(department);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            _logger.LogInformation("Department created with ID: {DepartmentId}", department.Id);

            return Result<Guid>.Success(department.Id);
        }
    }

}
