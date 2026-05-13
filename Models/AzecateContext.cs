using System.Data.Entity;

namespace AzecateStockManagementWebApp.Models
{
    public class AzecateContext : DbContext
    {
        public AzecateContext() : base("name=AzecateConnection")
        {
        }

        public DbSet<Product> Products { get; set; }

        protected override void OnModelCreating(DbModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure Product entity
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(10, 2);

            modelBuilder.Entity<Product>()
                .Property(p => p.Name)
                .IsRequired();

            modelBuilder.Entity<Product>()
                .Property(p => p.SKU)
                .IsRequired();
        }
    }
}
