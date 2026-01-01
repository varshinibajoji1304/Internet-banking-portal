// INITIAL DATA
if (!localStorage.getItem("balance")) {
  localStorage.setItem("balance", 50000);
}

if (!localStorage.getItem("transactions")) {
  localStorage.setItem("transactions", JSON.stringify([]));
}

// LOGIN
function login() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "1234") {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = "Invalid credentials";
  }
}

// SHOW BALANCE
function showBalance() {
  let balance = localStorage.getItem("balance");
  let el = document.getElementById("balance");
  if (el) el.innerText = "₹ " + balance;
}

// SHOW TRANSACTIONS
function showTransactions() {
  let transactions = JSON.parse(localStorage.getItem("transactions"));
  let table = document.getElementById("transactionTable");
  if (!table) return;

  table.innerHTML = `
    <tr>
      <th>Date</th>
      <th>Details</th>
      <th>Amount</th>
    </tr>
  `;

  transactions.forEach(tx => {
    let row = table.insertRow();
    row.insertCell(0).innerText = tx.date;
    row.insertCell(1).innerText = "Debit (To " + tx.to + ")";
    row.insertCell(2).innerText = "₹ " + tx.amount;
  });
}

// SEND MONEY
function transfer() {
  let to = document.getElementById("receiver").value;
  let amount = Number(document.getElementById("amount").value);
  let balance = Number(localStorage.getItem("balance"));

  if (!to || amount <= 0 || amount > balance) {
    document.getElementById("msg").innerText = "Invalid transfer";
    return;
  }

  balance -= amount;
  localStorage.setItem("balance", balance);

  let transactions = JSON.parse(localStorage.getItem("transactions"));
  transactions.unshift({
    date: new Date().toLocaleDateString(),
    to: to,
    amount: amount
  });

  localStorage.setItem("transactions", JSON.stringify(transactions));
  document.getElementById("msg").innerText = "Transfer successful";
}
// FLIGHT SEARCH
function searchFlights() {
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;
  let result = document.getElementById("flightResults");

  if (!from || !to) {
    result.innerHTML = "<p style='color:red'>Enter From & To</p>";
    return;
  }

  result.innerHTML = `
    <div class="flight-card">
      ✈️ Indigo Airlines <br>
      ${from} → ${to} <br>
      ₹4,500
    </div>

    <div class="flight-card">
      ✈️ Air India <br>
      ${from} → ${to} <br>
      ₹5,200
    </div>

    <div class="flight-card">
      ✈️ Vistara <br>
      ${from} → ${to} <br>
      ₹6,000
    </div>
  `;
}
// PAY METRO
function payMetro() {
  let card = document.getElementById("metroCard").value;
  let amount = Number(document.getElementById("metroAmount").value);
  let balance = Number(localStorage.getItem("balance"));

  if (!card || amount <= 0) {
    document.getElementById("msg").innerText = "Enter valid details";
    return;
  }

  if (amount > balance) {
    document.getElementById("msg").innerText = "Insufficient balance";
    return;
  }

  balance -= amount;
  localStorage.setItem("balance", balance);

  let transactions = JSON.parse(localStorage.getItem("transactions"));
  transactions.unshift({
    date: new Date().toLocaleDateString(),
    to: "Metro Recharge",
    amount: amount
  });

  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("msg").innerText =
    "Metro Recharge Successful!";
}
// COPY COUPON CODE
function copyCode(id) {
  let code = document.getElementById(id).innerText;
  navigator.clipboard.writeText(code);
  document.getElementById("rewardMsg").innerText =
    "Coupon code copied: " + code;
}

// REDEEM COUPON
function redeemCoupon(code) {
  document.getElementById("rewardMsg").innerText =
    "Coupon " + code + " redeemed successfully!";
}

