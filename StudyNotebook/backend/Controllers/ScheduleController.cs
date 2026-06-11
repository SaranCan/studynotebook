using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ScheduleController : ControllerBase
{
    private readonly AppDbContext _context;
    public ScheduleController(AppDbContext context) { _context = context; }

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

        var items = await _context.Schedules
            .Where(s => s.Course!.UserId == userId)
            .OrderBy(s => s.DayOfWeek).ThenBy(s => s.StartTime)
            .ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Schedules
            .FirstOrDefaultAsync(s => s.Id == id && s.Course!.UserId == userId);
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Schedule schedule)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        if (string.IsNullOrWhiteSpace(schedule.DayOfWeek))
            return BadRequest(new { error = "DayOfWeek is required" });

        var courseOwned = await _context.Courses
            .AnyAsync(c => c.Id == schedule.CourseId && c.UserId == userId);
        if (!courseOwned) return BadRequest(new { error = "Invalid course" });

        schedule.CreatedAt = DateTime.UtcNow;
        schedule.Id = 0;
        _context.Schedules.Add(schedule);
        await _context.SaveChangesAsync();
        return Ok(schedule);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Schedule updated)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Schedules
            .FirstOrDefaultAsync(s => s.Id == id && s.Course!.UserId == userId);
        if (item == null) return NotFound();

        item.DayOfWeek = updated.DayOfWeek;
        item.StartTime = updated.StartTime;
        item.EndTime = updated.EndTime;
        item.Room = updated.Room;
        item.CourseId = updated.CourseId;
        await _context.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Schedules
            .FirstOrDefaultAsync(s => s.Id == id && s.Course!.UserId == userId);
        if (item == null) return NotFound();

        _context.Schedules.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}