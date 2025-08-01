document.getElementById("convertBtn").addEventListener("click", convertCurrency);
document.getElementById("resetBtn").addEventListener("click", resetForm);

const rates = {
  DZD: { USD: 0.0077, EUR: 0.0066, DZD: 1 },
  USD: { DZD: 130.33, EUR: 0.86, USD: 1 },   
  EUR: { DZD: 151.6, USD: 1.16, EUR: 1 },    
};

function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  if (isNaN(amount) || amount <= 0) {
    document.getElementById("result").textContent = "Please enter a valid amount.";
    return;
  }

  const rate = rates[from][to];
  const result = amount * rate;
  document.getElementById("result").textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}

function resetForm() {
  document.getElementById("amount").value = "";
  document.getElementById("from").value = "DZD";
  document.getElementById("to").value = "DZD";
  document.getElementById("result").textContent = "The converted amount will appear here.";
}






















































