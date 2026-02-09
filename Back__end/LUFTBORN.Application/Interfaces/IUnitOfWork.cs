using LUFTBORN.Domain.Entities;

namespace LUFTBORN.Application.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IGenericRepository<Department> Departments { get; }
        IGenericRepository<Student> Students { get; }

        Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    }
}
