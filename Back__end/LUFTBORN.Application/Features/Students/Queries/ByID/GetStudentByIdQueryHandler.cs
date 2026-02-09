using AutoMapper;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using LUFTBORN.Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;


namespace LUFTBORN.Application.Features.Students.Queries.ByID
{
    public class GetStudentByIdQueryHandler : IRequestHandler<GetStudentByIdQuery, Result<ReadStudentDto?>>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ILogger<GetStudentByIdQueryHandler> _logger;


        public GetStudentByIdQueryHandler(IUnitOfWork unitOfWork, IMapper mapper, ILogger<GetStudentByIdQueryHandler> logger)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<Result<ReadStudentDto?>> Handle(GetStudentByIdQuery request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Retrieving student with ID: {StudentId}", request.Id);
            var student = await _unitOfWork.Students.GetAllWithIncludeAsync(predicate: s => s.Id == request.Id, includes: x => x.Department);
            if (student == null)
            {
                _logger.LogWarning("Student not found with ID: {StudentId}", request.Id);
                return Result<ReadStudentDto?>.Failure("Student not found");
            }
            _logger.LogInformation("Student with ID: {StudentId} retrieved successfully", request.Id);
            return Result<ReadStudentDto?>.Success(_mapper.Map<ReadStudentDto?>(student.FirstOrDefault()));
        }
    }

}
