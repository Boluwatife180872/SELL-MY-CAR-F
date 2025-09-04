// Navigation Toggle
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu) {
        navMenu.classList.remove("active");
      }
    });
  });
});

// Start Verification Function - Updated for new flow
function startVerification() {
  // Redirect to services selection page
  window.location.href = "services-selection.html";
}

// Scroll to Services Function
function scrollToServices() {
  const servicesSection = document.getElementById("services");
  if (servicesSection) {
    servicesSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Service Selection Function
function selectService(serviceType) {
  // Store selected service in localStorage
  localStorage.setItem("selectedService", serviceType);

  // Redirect to appropriate form
  switch (serviceType) {
    case "vin":
      window.location.href = "vin-verification-form.html";
      break;
    case "plate":
      window.location.href = "plate-verification-form.html";
      break;
    case "police":
      window.location.href = "police-report-form.html";
      break;
    case "complete":
      window.location.href = "complete-verification-form.html";
      break;
    default:
      alert("Please select a valid service");
  }
}

// Form Handling
document.addEventListener("DOMContentLoaded", () => {
  const verificationForm =
    document.getElementById("vinVerificationForm") ||
    document.getElementById("plateVerificationForm") ||
    document.getElementById("policeReportForm") ||
    document.getElementById("completeVerificationForm");

  if (verificationForm) {
    // VIN validation
    const vinInput = document.getElementById("vin");
    if (vinInput) {
      vinInput.addEventListener("input", function () {
        const vin = this.value.toUpperCase();
        this.value = vin;

        if (vin.length === 17) {
          this.style.borderColor = "#28a745";
        } else {
          this.style.borderColor = "#ddd";
        }
      });
    }

    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach((input) => {
      input.addEventListener("input", function () {
        let value = this.value.replace(/\D/g, "");
        if (value.startsWith("234")) {
          value = "+" + value;
        } else if (value.startsWith("0")) {
          value = "+234" + value.substring(1);
        } else if (!value.startsWith("+")) {
          value = "+234" + value;
        }
        this.value = value;
      });
    });

    // Form submission
    verificationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Validate form
      if (!validateForm()) {
        return;
      }

      // Get selected payment method
      const paymentMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
      ).value;

      // Process payment
      processPayment(paymentMethod);
    });
  }
});

// Form Validation
function validateForm() {
  const requiredFields = document.querySelectorAll(
    "input[required], select[required]"
  );
  let isValid = true;

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      field.style.borderColor = "#dc3545";
      isValid = false;
    } else {
      field.style.borderColor = "#28a745";
    }
  });

  // VIN validation if present
  const vinInput = document.getElementById("vin");
  if (vinInput && vinInput.value && vinInput.value.length !== 17) {
    vinInput.style.borderColor = "#dc3545";
    alert("VIN must be exactly 17 characters long.");
    isValid = false;
  }

  // Terms validation
  const termsCheckbox = document.getElementById("terms");
  if (termsCheckbox && !termsCheckbox.checked) {
    alert("Please agree to the Terms and Conditions.");
    isValid = false;
  }

  return isValid;
}

// Payment Processing
function processPayment(method) {
  // Show loading state
  const submitBtn = document.querySelector(".submit-btn");
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Processing Payment...';
  submitBtn.disabled = true;

  // Simulate payment processing
  setTimeout(() => {
    // Simulate successful payment
    alert(
      `Payment successful! Your verification request has been submitted. You will receive your report within 24-48 hours.`
    );

    // Reset form
    document.querySelector("form").reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Redirect to home page
    window.location.href = "index.html";
  }, 3000);
}

// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Dynamic vehicle model suggestions
document.addEventListener("DOMContentLoaded", () => {
  const vehicleMakeSelect = document.getElementById("vehicleMake");
  const vehicleModelInput = document.getElementById("vehicleModel");

  const modelSuggestions = {
    toyota: ["Camry", "Corolla", "RAV4", "Highlander", "Prius", "Sienna"],
    honda: ["Accord", "Civic", "CR-V", "Pilot", "Odyssey", "Fit"],
    nissan: ["Altima", "Sentra", "Rogue", "Pathfinder", "Murano", "Versa"],
    mercedes: ["C-Class", "E-Class", "S-Class", "GLE", "GLC", "A-Class"],
    bmw: ["3 Series", "5 Series", "7 Series", "X3", "X5", "X1"],
    audi: ["A3", "A4", "A6", "Q3", "Q5", "Q7"],
    lexus: ["ES", "RX", "NX", "GX", "LS", "IS"],
    ford: ["Focus", "Escape", "Explorer", "F-150", "Mustang", "Edge"],
    hyundai: ["Elantra", "Sonata", "Tucson", "Santa Fe", "Accent", "Genesis"],
    kia: ["Optima", "Sorento", "Sportage", "Rio", "Soul", "Forte"],
  };

  if (vehicleMakeSelect && vehicleModelInput) {
    vehicleMakeSelect.addEventListener("change", function () {
      const selectedMake = this.value;
      const suggestions = modelSuggestions[selectedMake];

      if (suggestions) {
        let datalist = document.getElementById("model-suggestions");
        if (!datalist) {
          datalist = document.createElement("datalist");
          datalist.id = "model-suggestions";
          vehicleModelInput.parentNode.appendChild(datalist);
        }

        vehicleModelInput.setAttribute("list", "model-suggestions");
        datalist.innerHTML = "";

        suggestions.forEach((model) => {
          const option = document.createElement("option");
          option.value = model;
          datalist.appendChild(option);
        });
      }
    });
  }
});
