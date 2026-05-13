using System.Web.Mvc;
using AzecateStockManagementWebApp.Models;
using System.Linq;

namespace AzecateStockManagementWebApp.Controllers
{
    public class HomeController : Controller
    {
        private AzecateContext db = new AzecateContext();

        // GET: Home/Dashboard
        public ActionResult Index()
        {
            return View();
        }

        // GET: Home/Dashboard
        public ActionResult Dashboard()
        {
            var totalProducts = db.Products.Count();
            var lowStockProducts = db.Products.Where(p => p.StockQuantity < 10).Count();
            var totalInventoryValue = db.Products.Sum(p => p.StockQuantity * p.Price);

            ViewBag.TotalProducts = totalProducts;
            ViewBag.LowStockProducts = lowStockProducts;
            ViewBag.TotalInventoryValue = totalInventoryValue;

            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";
            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";
            return View();
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                db.Dispose();
            }
            base.Dispose(disposing);
        }
    }
}
