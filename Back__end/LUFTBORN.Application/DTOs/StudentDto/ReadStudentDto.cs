using LUFTBORN.Domain.Entities;

namespace LUFTBORN.Application.DTOs.StudentDto
{
    public record ReadStudentDto(Guid Id, string FullName, Guid DepartmentId, Department Department);
}
