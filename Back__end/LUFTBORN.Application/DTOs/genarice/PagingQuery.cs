namespace LUFTBORN.Application.DTOs.genarice
{
    public class PagingQuery
    {
        public int PageNumber { get; init; } = 1;
        public int PageSize { get; init; } = 10;
        public int Skip => (PageNumber - 1) * PageSize;
    }
}
