namespace LUFTBORN.Application.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(Guid userId, string email, string role);
        (string, string) ReadJWTToken(string token);
        string GenerateRefreshToken();
        string HashToken(string token);


    }
}
