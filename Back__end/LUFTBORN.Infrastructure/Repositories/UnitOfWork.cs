using LUFTBORN.Application.Interfaces;
using LUFTBORN.Domain.Entities;
using LUFTBORN.Infrastructure.Persistence;

namespace LUFTBORN.Infrastructure.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly AppDbContext _context;

        public IGenericRepository<Department> Departments { get; }
        public IGenericRepository<Student> Students { get; }

        public UnitOfWork(AppDbContext context)
        {
            _context = context;

            Departments = new GenericRepository<Department>(_context);
            Students = new GenericRepository<Student>(_context);
        }

        public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            return await _context.SaveChangesAsync(cancellationToken);
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
