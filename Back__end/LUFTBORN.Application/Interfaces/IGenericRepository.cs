using LUFTBORN.Application.DTOs.genarice;
using System.Linq.Expressions;

namespace LUFTBORN.Application.Interfaces
{
    public interface IGenericRepository<T> where T : class
    {
        Task<PagedResult<T>> GetAllPagenatedWithIncludeAsync(int PageNumber, int PageSize, Expression<Func<T, bool>>? predicate = null, params Expression<Func<T, object>>[]? includes);
        Task<List<T>> GetAllWithIncludeAsync(Expression<Func<T, bool>>? predicate = null, params Expression<Func<T, object>>[] includes);
        IQueryable<T> Query(params Expression<Func<T, object>>[] includes);
        Task<T?> GetByIdAsync(Guid id);
        Task<IReadOnlyList<T>> GetAllAsync();
        Task AddAsync(T entity);
        void Update(T entity);
        void Remove(T entity);
        Task<IReadOnlyList<T>> FindAsync(Expression<Func<T, bool>> predicate);
    }
}
