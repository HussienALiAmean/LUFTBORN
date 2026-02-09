using AutoMapper;
using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.DTOs.StudentDto;
using LUFTBORN.Domain.Entities;

namespace LUFTBORN.Application.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Department mappings
            CreateMap<Department, ReadDepartmentDto>().ReverseMap();
            CreateMap<CreateDepartmentDto, Department>().ReverseMap();
            CreateMap<UpdateDepartmentDto, Department>().ReverseMap();

            // Student mappings
            CreateMap<Student, ReadStudentDto>().ReverseMap();
            CreateMap<CreateStudentDto, Student>().ReverseMap();
            CreateMap<UpdateStudentDto, Student>().ReverseMap();

            CreateMap<PagedResult<Student>, PagedResult<ReadStudentDto>>().ReverseMap();
            CreateMap<PagedResult<Department>, PagedResult<ReadDepartmentDto>>().ReverseMap();
        }
    }
}
