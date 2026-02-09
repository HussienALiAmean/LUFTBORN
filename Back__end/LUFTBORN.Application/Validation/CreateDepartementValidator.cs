using FluentValidation;
using LUFTBORN.Application.DTOs.DepartementDto;

namespace LUFTBORN.Application.Validation
{
    public class CreateDepartementValidator : AbstractValidator<CreateDepartmentDto>
    {
        public CreateDepartementValidator()
        {
            RuleFor(x => x.Name).NotEmpty().MaximumLength(80);
            RuleFor(x => x.Description).NotEmpty().MaximumLength(255);
        }
    }
}
