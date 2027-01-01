// =============================
// SIMPLE LOGIN SYSTEM
// =============================

// Clear everything and setup fresh database
localStorage.clear();

// Store users with EXACT 11-digit numbers
const users = [
  { name: "Demo User One", mobile: "01000000001", pin: 1111, balance: 50000 },
  { name: "Demo User Two", mobile: "01000000002", pin: 2222, balance: 60000 },
  { name: "Demo User Three", mobile: "01000000003", pin: 3333, balance: 75000 },
  { name: "Demo User Four", mobile: "01000000004", pin: 4444, balance: 55000 }
];

// Save to localStorage
localStorage.setItem("payoooUsers", JSON.stringify(users));
console.log("✅ Database ready with 4 users");

// Login button click
document.getElementById("loginButton").addEventListener("click", function(e) {
  e.preventDefault();
  
  // Get values
  const mobileInput = document.getElementById("mobile-number").value.trim();
  const pinInput = document.getElementById("pin-number").value.trim();
  
  // Check if empty
  if (!mobileInput || !pinInput) {
    alert("Please enter mobile and PIN");
    return;
  }
  
  // Get users from localStorage
  const storedUsers = JSON.parse(localStorage.getItem("payoooUsers"));
  
  // Find matching user
  const foundUser = storedUsers.find(user => 
    user.mobile === mobileInput && 
    user.pin === parseInt(pinInput)
  );
  
  if (foundUser) {
    // Save current user
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    console.log("Login success:", foundUser.name);
    
    // Go to dashboard
    window.location.href = "./home.html";
  } else {
    alert("Wrong mobile or PIN");
  }
});

console.log("Simple login system ready");