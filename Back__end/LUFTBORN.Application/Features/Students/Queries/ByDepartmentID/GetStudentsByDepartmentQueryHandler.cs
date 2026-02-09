using AutoMapper;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace LUFTBORN.Application.Features.Students.Queries.ByDepartementID
{
    public class GetStudentsByDepartmentQueryHandler : IRequestHandler<GetStudentsByDepartmentQuery, Result<PagedResult<ReadStudentDto>>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<GetStudentsByDepartmentQueryHandler> _logger;


        public GetStudentsByDepartmentQueryHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<GetStudentsByDepartmentQueryHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<PagedResult<ReadStudentDto>>> Handle(GetStudentsByDepartmentQuery request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Retrieving students for Department ID: {DepartmentId}", request.DepartmentId);
            var students = await _unitOfWork.Students.GetAllPagenatedWithIncludeAsync(request.PageNumber, request.PageSize, includes: x => x.Department, predicate: x => x.DepartmentId == request.DepartmentId);
            var studentCount = students.TotalCount;
            _logger.LogInformation("Number of students retrieved for Department ID {DepartmentId}: {StudentCount}", request.DepartmentId, studentCount);
            return Result<PagedResult<ReadStudentDto>>.Success(_mapper.Map<PagedResult<ReadStudentDto>>(students));
        }
    }
}
