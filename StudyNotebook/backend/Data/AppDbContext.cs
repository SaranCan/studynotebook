using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    // Each DbSet represents a table in the database
    public DbSet<User> Users => Set<User>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Assignment> Assignments => Set<Assignment>();
    public DbSet<Schedule> Schedules => Set<Schedule>();
    public DbSet<Resource> Resources => Set<Resource>();
    public DbSet<Announcement> Announcements => Set<Announcement>();
}