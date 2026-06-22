// Login Form Submit
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var user = document.getElementById('username').value;
    var pass = document.getElementById('password').value;
    

    if (user === "admin" && pass === "chandan@36") {
        sessionStorage.setItem('loggedIn', 'true');
        window.location.href = "index.html";
    } else {
        document.getElementById('error-msg').innerText = "Wrong Username or Password!";
    }
    // Current Date Show करने के लिए
document.addEventListener('DOMContentLoaded', function() {
    var today = new Date();
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').innerText = today.toLocaleDateString('en-IN', options);
});
});