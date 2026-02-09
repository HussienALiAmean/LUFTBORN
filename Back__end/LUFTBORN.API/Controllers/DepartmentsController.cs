using LUFTBORN.Application.DTOs.DepartementDto;
using LUFTBORN.Application.Features.Departments.Commands.create;
using LUFTBORN.Application.Features.Departments.Commands.Delete;
using LUFTBORN.Application.Features.Departments.Commands.Update;
using LUFTBORN.Application.Features.Departments.Queries.All;
using LUFTBORN.Application.Features.Departments.Queries.ByID;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LUFTBORN.API.Controllers
{
    [Authorize(AuthenticationSchemes = "LocalIdentity, ADFS")]
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentsController : ControllerBase
    {
        private readonly IMediator _mediator;

        public DepartmentsController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int pageNumber, [FromQuery] int pageSize)
        {
            var result = await _mediator.Send(new GetDepartmentsQuery(pageNumber, pageSize));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return Ok(result.Data);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _mediator.Send(new GetDepartmentByIdQuery(id));
            if (!result.IsSuccess)
                return NotFound(result.Error);
            return Ok(result.Data);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateDepartmentDto dto)
        {
            var result = await _mediator.Send(new CreateDepartmentCommand(dto));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return CreatedAtAction(nameof(GetById), new { id = result.Data }, result.Data);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateDepartmentDto dto)
        {
            var result = await _mediator.Send(new UpdateDepartmentCommand(dto with { Id = id }));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _mediator.Send(new DeleteDepartmentCommand(id));
            if (!result.IsSuccess)
                return BadRequest(result.Error);
            return NoContent();
        }
    }
}