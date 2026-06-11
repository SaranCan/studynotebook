using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ResourcesController : ControllerBase
{
    private readonly AppDbContext _context;
    public ResourcesController(AppDbContext context) { _context = context; }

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

        var items = await _context.Resources
            .Where(r => r.Course!.UserId == userId)
            .OrderByDescending(r => r.CreatedAt)
            .ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Resources
            .FirstOrDefaultAsync(r => r.Id == id && r.Course!.UserId == userId);
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Resource resource)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        if (string.IsNullOrWhiteSpace(resource.Title))
            return BadRequest(new { error = "Title is required" });

        var courseOwned = await _context.Courses
            .AnyAsync(c => c.Id == resource.CourseId && c.UserId == userId);
        if (!courseOwned) return BadRequest(new { error = "Invalid course" });

        resource.CreatedAt = DateTime.UtcNow;
        resource.Id = 0;
        _context.Resources.Add(resource);
        await _context.SaveChangesAsync();
        return Ok(resource);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Resource updated)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Resources
            .FirstOrDefaultAsync(r => r.Id == id && r.Course!.UserId == userId);
        if (item == null) return NotFound();

        item.Title = updated.Title;
        item.Type = updated.Type;
        item.Url = updated.Url;
        item.Notes = updated.Notes;
        item.CourseId = updated.CourseId;
        await _context.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized();

        var item = await _context.Resources
            .FirstOrDefaultAsync(r => r.Id == id && r.Course!.UserId == userId);
        if (item == null) return NotFound();

        _context.Resources.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}