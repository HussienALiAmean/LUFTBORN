using LUFTBORN.Domain.Entities;
using LUFTBORN.Infrastructure.Identity;
using LUFTBORN.Infrastructure.Persistence.Seed;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace LUFTBORN.Infrastructure.Persistence
{
    public class AppDbContext : IdentityDbContext<ApplicationUser, IdentityRole<Guid>, Guid>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Student> Students => Set<Student>();
        public DbSet<Department> Departments => Set<Department>();
        public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<ApplicationUser>().HasData(
                IdentitySeed.DefaultUser
            );
            builder.Entity<IdentityRole<Guid>>().HasData(
                new IdentityRole<Guid>
                {
                    Id = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                    Name = "Admin",
                    NormalizedName = "ADMIN"
                }
            );
            builder.Entity<IdentityUserRole<Guid>>().HasData(
                new IdentityUserRole<Guid>
                {
                    UserId = IdentitySeed.DefaultUser.Id,
                    RoleId = Guid.Parse("22222222-2222-2222-2222-222222222222")
                }
            );

            var csDeptId = Guid.Parse("11111111-1111-1111-1111-111111111111");
            var engDeptId = Guid.Parse("22222222-2222-2222-2222-222222222222");

            builder.Entity<Department>().HasData(
                new Department
                {
                    Id = csDeptId,
                    Name = "Computer Science",
                    Description = "CS Department"
                },
                new Department
                {
                    Id = engDeptId,
                    Name = "Engineering",
                    Description = "Engineering Department"
                }
            );
            builder.Entity<Student>().HasData(
                new Student
                {
                    Id = Guid.Parse("33333333-3333-3333-3333-333333333333"),
                    FullName = "Hussien Ali",
                    DepartmentId = csDeptId
                },
                new Student
                {
                    Id = Guid.Parse("44444444-4444-4444-4444-444444444444"),
                    FullName = "Mohamed Smith",
                    DepartmentId = engDeptId
                }
             );
        }
    }
}
