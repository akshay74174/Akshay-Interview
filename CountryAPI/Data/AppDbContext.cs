using CountryAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace CountryAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {

        }

        public DbSet<Country> Countries { get; set; }
    }
}