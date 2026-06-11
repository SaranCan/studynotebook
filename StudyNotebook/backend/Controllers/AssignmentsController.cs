using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AssignmentsController : ControllerBase
{
    private readonly AppDbContext _context;
    public AssignmentsController(AppDbContext context) { _context = context; }

    private int? GetUserId()
    {
        if (Request.Headers.TryGetValue("X-User-Id", out var val) && int.TryParse(val, out var id))
            return id;
        return null;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var assignments = await _context.Assignments
            .Where(a => a.Course!.UserId == userId)
            .OrderBy(a => a.DueDate)
            .ToListAsync();
        return Ok(assignments);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var assignment = await _context.Assignments
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (assignment == null) return NotFound();
        return Ok(assignment);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Assignment assignment)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        if (string.IsNullOrWhiteSpace(assignment.Title))
            return BadRequest(new { error = "Title is required" });

        // Verify the course belongs to the user
        var courseOwned = await _context.Courses
            .AnyAsync(c => c.Id == assignment.CourseId && c.UserId == userId);
        if (!courseOwned) return BadRequest(new { error = "Invalid course" });

        assignment.CreatedAt = DateTime.UtcNow;
        assignment.Id = 0;
        _context.Assignments.Add(assignment);
        await _context.SaveChangesAsync();
        return Ok(assignment);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Assignment updated)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var assignment = await _context.Assignments
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (assignment == null) return NotFound();

        assignment.Title = updated.Title;
        assignment.Description = updated.Description;
        assignment.DueDate = updated.DueDate;
        assignment.Status = updated.Status;
        assignment.Grade = updated.Grade;
        assignment.CourseId = updated.CourseId;
        await _context.SaveChangesAsync();
        return Ok(assignment);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var assignment = await _context.Assignments
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (assignment == null) return NotFound();

        _context.Assignments.Remove(assignment);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}