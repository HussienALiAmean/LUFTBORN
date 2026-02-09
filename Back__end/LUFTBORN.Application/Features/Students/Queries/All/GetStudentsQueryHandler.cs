using AutoMapper;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;


namespace LUFTBORN.Application.Features.Students.Queries.All
{
    public class GetStudentsQueryHandler : IRequestHandler<GetStudentsQuery, Result<PagedResult<ReadStudentDto>>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<GetStudentsQueryHandler> _logger;


        public GetStudentsQueryHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<GetStudentsQueryHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<PagedResult<ReadStudentDto>>> Handle(GetStudentsQuery request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Retrieving all students");
            var pagedResult = await _unitOfWork.Students.GetAllPagenatedWithIncludeAsync(request.PageNumber, request.PageSize, includes: x => x.Department);
            var studentCount = pagedResult.TotalCount;
            _logger.LogInformation("Number of students retrieved: {StudentCount}", studentCount);


            var Items = _mapper.Map<PagedResult<ReadStudentDto>>(pagedResult);


            return Result<PagedResult<ReadStudentDto>>.Success(Items);


        }

    }

}
