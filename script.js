function validate() {
  const fullname = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const password = document.getElementById('password').value;
  const experience = document.getElementById('experience').value;
  const salary = document.getElementById('salary').value;
  const terms = document.getElementById('terms').checked;

  const nameRegex = /^[A-Za-z\s]{3,}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\d{11}$/;
  const passwordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.*\d).{8,}$/;


  if (!fullname || !email || !phone || !password || !experience || !salary) {
    alert("Please fill in all the fields.");
    return false;
  }

 
  if (!nameRegex.test(fullname)) {
    alert("Full Name must be at least 3 letters and contain only letters.");
    return false;
  }

 
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address (e.g., example@gmail.com).");
    return false;
  }


  if (!phoneRegex.test(phone)) {
    alert("Phone number must be exactly 11 digits.");
    return false;
  }

  
  if (!passwordRegex.test(password)) {
    alert("Password must be at least 8 characters and include uppercase, lowercase, and a number.");
    return false;
  }


  if (experience === "") {
    alert("Please select your experience level.");
    return false;
  }

 
  const salaryNum = parseFloat(salary);
  if (isNaN(salaryNum) || salaryNum <= 0) {
    alert("Expected salary must be a positive number.");
    return false;
  }

  
  if (!terms) {
    alert("Please accept the Terms & Conditions.");
    return false;
  }

 
  alert("Application submitted successfully!");
  return true;
}