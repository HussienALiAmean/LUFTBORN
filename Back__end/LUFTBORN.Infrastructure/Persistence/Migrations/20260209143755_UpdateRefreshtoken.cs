using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LUFTBORN.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class UpdateRefreshtoken : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedByIp",
                table: "RefreshTokens");

            migrationBuilder.UpdateData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                column: "ConcurrencyStamp",
                value: "e2e712a1-e8de-4899-a5ae-a444ce2445d6");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "3ef8e5cd-67d5-497a-ad85-2d61127f4922", "AQAAAAIAAYagAAAAEFWqmb/DK87/lEXjUJf+FdYcHzXmlr3zw0CFTxaJwATQac4TDx7lTKYKeFsYDNRT9Q==", "743bb99f-b291-4c63-b7fa-9f04e236451e" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CreatedByIp",
                table: "RefreshTokens",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                column: "ConcurrencyStamp",
                value: "a5ad85b1-bd9a-461d-8967-695d3bf80ed5");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "1308c4e7-ff54-4a58-902e-5ecd7674d646", "AQAAAAIAAYagAAAAEFNM2v9ZS7qSfvlCSS9odISkY14/A5dBne96lRW1JubedcS6R5S4Cd29Q4CAdZnmFA==", "0a85b512-6e5e-4a07-8d70-a846feef18d9" });
        }
    }
}
