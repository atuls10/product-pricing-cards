// Saare zaroori DOM elements ko select kar rahe hain
const toggleButtons = document.querySelectorAll(".toggle-btn");
const priceAmounts = document.querySelectorAll(".price-amount");
const priceUnits = document.querySelectorAll(".price-unit");

// Billing period ("monthly" ya "yearly") update karne ka function
const updateBillingPeriod = (selectedPeriod) => {
  // Har price ko uske data-monthly ya data-yearly attribute se update karo
  priceAmounts.forEach((priceEl) => {
    priceEl.textContent = priceEl.dataset[selectedPeriod];
  });

  // Unit label ko "per month" ya "per year" me badlo
  const unitText = selectedPeriod === "monthly" ? "per month" : "per year";
  priceUnits.forEach((unitEl) => {
    unitEl.textContent = unitText;
  });

  // Buttons ki active class aur aria-pressed state update karo
  toggleButtons.forEach((btn) => {
    const isSelected = btn.dataset.period === selectedPeriod;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });
};

// Har toggle button par click event lagao
toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const period = btn.dataset.period;
    updateBillingPeriod(period);
  });
});

// Page load par default "monthly" set rakho
updateBillingPeriod("monthly");
