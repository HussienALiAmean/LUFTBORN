using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LUFTBORN.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class IdentityRole_Seed_Data : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("55555555-5555-5555-5555-555555555555"));

            migrationBuilder.UpdateData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                columns: new[] { "ConcurrencyStamp", "Name" },
                values: new object[] { "f296f0ef-d7b2-4c71-944b-e3d792e4e515", "Admin" });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "b30e3a9b-750e-42ce-bcbf-a8415997a42d", "AQAAAAIAAYagAAAAELWmUwAsr8oYlYbd3ybUAbkKwiFO/vH2uicUGbqFHGNHd6HEsP2g1vy/3aTAL7q9hQ==", "a5dfa99d-df7a-4247-8a89-8c4c37a89799" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                columns: new[] { "ConcurrencyStamp", "Name" },
                values: new object[] { "29eafc99-da46-4be6-b0f8-8e9b462123ec", "ADMIN" });

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[] { new Guid("55555555-5555-5555-5555-555555555555"), "29eafc99-da46-4be6-b0f8-8e9b462123ec", "USER", "USER" });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "48cdcb9c-7fae-4235-a406-8b929e68d752", "AQAAAAIAAYagAAAAEJbgq0TQv4rggTOudWOP5cS9uXikgTDVTZmwOA5Xj0o2B9yCYGHi0OR7sdLQTPijCA==", "65a62b45-32e4-4afe-a7a9-f19d95da5e4e" });
        }
    }
}
