using FluentValidation;
using LUFTBORN.Application.DTOs.StudentDto;

namespace LUFTBORN.Application.Validation
{
    public class CreateStudentValidator : AbstractValidator<CreateStudentDto>
    {
        public CreateStudentValidator()
        {
            RuleFor(x => x.FullName).NotEmpty().MaximumLength(50);
            RuleFor(x => x.DepartmentId).NotEmpty();

        }
    }
}
