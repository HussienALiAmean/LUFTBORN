using AutoMapper;
using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Departments.Queries.All
{
    public class GetDepartmentsQueryHandler : IRequestHandler<GetDepartmentsQuery, Result<PagedResult<ReadDepartmentDto>>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<GetDepartmentsQueryHandler> _logger;

        public GetDepartmentsQueryHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<GetDepartmentsQueryHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<PagedResult<ReadDepartmentDto>>> Handle(GetDepartmentsQuery request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Retrieving all departments");

            var departments = await _unitOfWork.Departments.GetAllPagenatedWithIncludeAsync(request.PageNumber, request.PageSize);
            var departmentCount = departments.TotalCount;

            _logger.LogInformation("Total departments retrieved: {DepartmentCount}", departmentCount);
            return Result<PagedResult<ReadDepartmentDto>>.Success(_mapper.Map<PagedResult<ReadDepartmentDto>>(departments));
        }
    }
}
