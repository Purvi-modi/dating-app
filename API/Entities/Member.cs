using System.ComponentModel.DataAnnotations.Schema;

namespace API.Entities
{
    public class Member
    {
        public string Id = null!;
        public DateTime DateOfBirth { get; set; }
        public string? ImageUrl { get; set; }
        public required string DisplayName { get; set; }
        public DateTime Created { get; set; } = DateTime.UtcNow;
        public DateTime LastActive { get; set; } = DateTime.UtcNow;
        public string? Description { get; set; }
        public required string Gender { get; set; }
        public string? City { get; set; }
        public string? Country { get; set; }

        // Navigation property

        public List<Photo> Photos { get; set; } = [];

        [ForeignKey(nameof(Id))]
        public AppUser user { get; set; } = null!;
    }
}
