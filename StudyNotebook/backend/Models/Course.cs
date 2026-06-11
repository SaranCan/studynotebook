namespace backend.Models;

public class Course
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string? Instructor { get; set; }
    public int? Credits { get; set; }
    public string? Semester { get; set; }
    public DateTime CreatedAt { get; set; }

    public User? User { get; set; }
    public List<Assignment> Assignments { get; set; } = new();
    public List<Schedule> Schedules { get; set; } = new();
    public List<Resource> Resources { get; set; } = new();
    public List<Announcement> Announcements { get; set; } = new();
}