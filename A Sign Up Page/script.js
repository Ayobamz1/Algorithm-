let userInfo = JSON.parse(localStorage.getItem('info')) || [];
const signUp = (event) => {
    event.preventDefault();

    let firstName = document.getElementById("first-name").value;
    let lastName = document.getElementById("last-name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg")

    if (firstName.trim() == '' || lastName.trim() == '' || email.trim() == '' || password.trim() == '') {
        errorMsg.style.display = "block"
    } else {
        
    }
}