using LUFTBORN.Application.DTOs.genarice;
using LUFTBORN.Application.Interfaces;
using LUFTBORN.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace LUFTBORN.Infrastructure.Repositories
{
    public class GenericRepository<T> : IGenericRepository<T> where T : class
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public GenericRepository(AppDbContext context)
        {
            _context = context;
            _dbSet = context.Set<T>();
        }
        public async Task<PagedResult<T>> GetAllPagenatedWithIncludeAsync(int PageNumber, int PageSize, Expression<Func<T, bool>>? predicate = null, params Expression<Func<T, object>>[]? includes)
        {
            IQueryable<T> query = _dbSet.AsNoTracking();

            if (includes!.Count() > 0 || includes != null)
                foreach (var include in includes!)
                    query = query.Include(include);

            if (predicate != null)
                query = query.Where(predicate);

            var totalCount = await query.CountAsync();

            query = query.Skip((PageNumber - 1) * PageSize).Take(PageSize);
            var items = await query.ToListAsync();

            var pagedResult = new PagedResult<T>
            {
                Items = items,
                PageNumber = PageNumber,
                PageSize = PageSize,
                TotalCount = totalCount
            };

            return pagedResult;
        }
        public async Task<List<T>> GetAllWithIncludeAsync(Expression<Func<T, bool>>? predicate = null, params Expression<Func<T, object>>[] includes)
        {
            IQueryable<T> query = _dbSet.AsNoTracking();

            foreach (var include in includes)
                query = query.Include(include);

            if (predicate != null)
                query = query.Where(predicate);

            return await query.ToListAsync();
        }

        public IQueryable<T> Query(params Expression<Func<T, object>>[] includes)
        {
            IQueryable<T> query = _dbSet.AsNoTracking();

            foreach (var include in includes)
            {
                query = query.Include(include);
            }

            return query;
        }

        public async Task<T?> GetByIdAsync(Guid id)
            => await _dbSet.FindAsync(id);

        public async Task<IReadOnlyList<T>> GetAllAsync()
            => await _dbSet.AsNoTracking().ToListAsync();

        public async Task AddAsync(T entity)
            => await _dbSet.AddAsync(entity);

        public void Update(T entity)
            => _dbSet.Update(entity);

        public void Remove(T entity)
            => _dbSet.Remove(entity);

        public async Task<IReadOnlyList<T>> FindAsync(Expression<Func<T, bool>> predicate)
            => await _dbSet.AsNoTracking().Where(predicate).ToListAsync();
    }
}
