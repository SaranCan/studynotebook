namespace backend.Models;

public class Assignment
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public string Status { get; set; } = "Todo";
    public decimal? Grade { get; set; }
    public DateTime CreatedAt { get; set; }

    public Course? Course { get; set; }
}