/* Site.js - Additional functionality for the Azecate Stock Management System */

$(document).ready(function () {
  // Initialize tooltips
  initializeTooltips();

  // Add smooth scroll behavior
  addSmoothScroll();

  // Add form validation
  initializeFormValidation();
});

function initializeTooltips() {
  // Add tooltip initialization if using Bootstrap tooltips
  $('[data-toggle="tooltip"]').tooltip();
}

function addSmoothScroll() {
  // Add smooth scrolling for anchor links
  $('a[href^="#"]').on("click", function (e) {
    e.preventDefault();
    var target = $(this.getAttribute("href"));
    if (target.length) {
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 50,
          },
          1000,
        );
    }
  });
}

function initializeFormValidation() {
  // Add custom validation if needed
  $("form").on("submit", function () {
    // Additional validation can be added here
    return true;
  });
}

// Format currency display
function formatCurrency(amount) {
  return (
    "₱" +
    parseFloat(amount)
      .toFixed(2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  );
}

// Show notification
function showNotification(message, type) {
  var alertClass = type === "success" ? "alert-success" : "alert-danger";
  var alert = $(
    '<div class="alert ' + alertClass + ' alert-dismissible" role="alert">',
  )
    .html(
      '<button type="button" class="close" data-dismiss="alert"><span aria-hidden="true">&times;</span></button>' +
        message,
    )
    .prependTo("body");

  // Add margin to prevent overlap with navbar
  alert.css("margin-top", "50px");

  setTimeout(function () {
    alert.fadeOut(function () {
      alert.remove();
    });
  }, 4000);
}

// Confirm action
function confirmAction(message) {
  return confirm(message);
}

// Format date
function formatDate(date) {
  var d = new Date(date);
  var month = "" + (d.getMonth() + 1);
  var day = "" + d.getDate();
  var year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  return [year, month, day].join("-");
}

// Add active class to current nav item
$(document).ready(function () {
  var currentUrl = window.location.pathname.toLowerCase();
  $(".sidebar-nav a").each(function () {
    var href = $(this).attr("href").toLowerCase();
    if (currentUrl.includes(href) && href !== "/") {
      $(this).parent().addClass("active");
    }
  });
});

// Prevent multiple form submissions
$(document).on("submit", "form", function () {
  $(this)
    .find('button[type="submit"]')
    .attr("disabled", true)
    .text("Processing...");
});
