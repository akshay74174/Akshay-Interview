using System.ComponentModel.DataAnnotations;

namespace CountryAPI.Models
{
    public class Country
    {
        [Key]
        public int CountryId { get; set; }

        [Required]
        public string CountryName { get; set; }

        [Required]
        public string CountryCode { get; set; }

        [Required]
        public string Capital { get; set; }

        [Required]
        public string Currency { get; set; }

        public long Population { get; set; }

        public bool IsActive { get; set; }

        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}