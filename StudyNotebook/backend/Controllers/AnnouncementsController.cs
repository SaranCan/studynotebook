using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnnouncementsController : ControllerBase
{
    private readonly AppDbContext _context;
    public AnnouncementsController(AppDbContext context) { _context = context; }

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

        var items = await _context.Announcements
            .Where(a => a.Course!.UserId == userId)
            .OrderByDescending(a => a.Pinned)
            .ThenByDescending(a => a.CreatedAt)
            .ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Announcements
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Announcement announcement)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        if (string.IsNullOrWhiteSpace(announcement.Title))
            return BadRequest(new { error = "Title is required" });

        var courseOwned = await _context.Courses
            .AnyAsync(c => c.Id == announcement.CourseId && c.UserId == userId);
        if (!courseOwned) return BadRequest(new { error = "Invalid course" });

        announcement.CreatedAt = DateTime.UtcNow;
        announcement.Id = 0;
        _context.Announcements.Add(announcement);
        await _context.SaveChangesAsync();
        return Ok(announcement);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Announcement updated)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Announcements
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (item == null) return NotFound();

        item.Title = updated.Title;
        item.Body = updated.Body;
        item.Pinned = updated.Pinned;
        item.CourseId = updated.CourseId;
        await _context.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Announcements
            .FirstOrDefaultAsync(a => a.Id == id && a.Course!.UserId == userId);
        if (item == null) return NotFound();

        _context.Announcements.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}