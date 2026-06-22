// Check if user is logged in
if (sessionStorage.getItem('loggedIn') !== 'true') {
    window.location.href = "login.html";
}

// Logout Function
function logout() {
    sessionStorage.removeItem('loggedIn');
    window.location.href = "login.html";
}