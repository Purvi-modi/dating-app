using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using API.DTOs;
using API.Entities;

namespace API.Data
{
    public class Seed
    {
        public static async Task SeedUsers(AppDbContext context)
        {
            if (context.Users.Any()) return;

            var memberData = await File.ReadAllTextAsync("Data/UserSeedData.json");

            var members = JsonSerializer.Deserialize<List<seedUserDto>>(memberData);

            if(members is null)
            {
                Console.WriteLine("No members found in the seed data.");
                return;
            }

            foreach (var member in members)
            {
                var hmac = new HMACSHA512();

                var user = new AppUser
                {
                    Id = member.Id,
                    DisplayName = member.DisplayName,
                    Email = member.Email,
                    ImageUrl = member.ImageUrl,
                    PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes("Pa$$w0rd")),
                    PasswordSalt = hmac.Key,
                    Member = new Member
                    {
                        Id = member.Id,
                        DateOfBirth = member.DateOfBirth,
                        DisplayName = member.DisplayName,
                        Created = member.Created,
                            LastActive = member.LastActive,
                        Description = member.Description,
                        Gender = member.Gender,
                        City = member.City,
                        Country = member.Country,
                        ImageUrl = member.ImageUrl
                    }
                };

                user.Member.Photos.Add(new Photo
                {
                    Url = member.ImageUrl!,
                    MemberId = member.Id,
                });

                context.Users.Add(user);
            }

            await context.SaveChangesAsync();
        }
    }
}
