using AutoMapper;
using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Departments.Queries.ByID
{
    public class GetDepartmentByIdQueryHandler : IRequestHandler<GetDepartmentByIdQuery, Result<ReadDepartmentDto?>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<GetDepartmentByIdQueryHandler> _logger;


        public GetDepartmentByIdQueryHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<GetDepartmentByIdQueryHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<ReadDepartmentDto?>> Handle(GetDepartmentByIdQuery request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Retrieving department with ID: {DepartmentId}", request.Id);
            var dept = await _unitOfWork.Departments.GetByIdAsync(request.Id);
            if (dept == null)
                return Result<ReadDepartmentDto?>.Failure("Department not found");

            _logger.LogInformation("department Retrieved with ID: {DepartmentId}", dept.Id);
            return Result<ReadDepartmentDto?>.Success(_mapper.Map<ReadDepartmentDto>(dept));
        }
    }

}
