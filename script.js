document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    
    const username = document.getElementById("username").value;
    const regex = /^24BYB\d{3}$/;
  
    if (regex.test(username)) {
      localStorage.setItem("username", username);
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("error").innerText = "Invalid username format.";
    }
  });
  