namespace backend.Models;

public class Announcement
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Body { get; set; }
    public bool Pinned { get; set; }
    public DateTime CreatedAt { get; set; }

    public Course? Course { get; set; }
}