namespace backend.Models;

public class Schedule
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string DayOfWeek { get; set; } = string.Empty;
    public TimeSpan StartTime { get; set; }
    public TimeSpan EndTime { get; set; }
    public string? Room { get; set; }
    public DateTime CreatedAt { get; set; }

    public Course? Course { get; set; }
}