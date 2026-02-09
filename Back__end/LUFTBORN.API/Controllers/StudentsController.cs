using LUFTBORN.Application.DTOs.StudentDto;
using LUFTBORN.Application.Features.Students.Commands.Create;
using LUFTBORN.Application.Features.Students.Commands.Delete;
using LUFTBORN.Application.Features.Students.Commands.Update;
using LUFTBORN.Application.Features.Students.Queries.All;
using LUFTBORN.Application.Features.Students.Queries.ByDepartementID;
using LUFTBORN.Application.Features.Students.Queries.ByID;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace LUFTBORN.API.Controllers
{

    [Authorize(AuthenticationSchemes = "LocalIdentity, ADFS")]
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly IMediator _mediator;

        public StudentsController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            var result = await _mediator.Send(new GetStudentsQuery(pageNumber, pageSize));

            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return Ok(result.Data);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _mediator.Send(new GetStudentByIdQuery(id));
            if (!result.IsSuccess)
                return NotFound(result.Error);
            return Ok(result.Data);
        }
        [HttpGet("department/{departmentId}")]
        public async Task<IActionResult> GetByDepartmentId(Guid departmentId, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            var result = await _mediator.Send(new GetStudentsByDepartmentQuery(departmentId, pageNumber, pageSize));
            if (!result.IsSuccess)
                return NotFound(result.Error);
            return Ok(result.Data);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateStudentDto dto)
        {
            var result = await _mediator.Send(new CreateStudentCommand(dto));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return CreatedAtAction(nameof(GetById), new { id = result.Data }, result.Data);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateStudentDto dto)
        {
            var result = await _mediator.Send(new UpdateStudentCommand(dto with { Id = id }));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _mediator.Send(new DeleteStudentCommand(id));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return NoContent();
        }
    }
}
