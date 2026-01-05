// Initialize users if not exists in localStorage

       //////Local Storage as Darabase

if (!localStorage.getItem("payoooUsers")) {
  const users = [
    { name: "Navid Hassan", mobile: 01000000001, pin: 1111, balance: 50000 },
    { name: "Demo User Two", mobile: 01000000002, pin: 2222, balance: 60000 },
    { name: "Demo User Three", mobile: 01000000003, pin: 3333, balance: 75000 },
    { name: "Demo User Four", mobile: 01000000004, pin: 4444, balance: 55000 },
  ];
  localStorage.setItem("payoooUsers", JSON.stringify(users));
}


// login button functionality

document.getElementById("loginButton").addEventListener("click", function(e){
    e.preventDefault();
    
    // Get input values
    const mobileNumber = parseInt(document.getElementById("mobile-number").value); 
    const pinNumber = parseInt(document.getElementById("pin-number").value);
    
    // Get all users from database
    const users = JSON.parse(localStorage.getItem("payoooUsers")) || [];
    
    // Find user with matching mobile and PIN
    const foundUser = users.find(
        (user) => user.mobile === mobileNumber && user.pin === pinNumber
    );
    
    if (foundUser) {
        // Save current user to localStorage
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        // Redirect to home page
        window.location.href = "./home.html";
    } else {
        alert("Invalid mobile number or PIN.");
    }
});