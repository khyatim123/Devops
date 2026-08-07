document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let branch = document.getElementById("branch").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || mobile === "" || branch === "" || password === "") {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerHTML = "Please fill all the fields.";
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerHTML = "Mobile number must be 10 digits.";
        return;
    }

    document.getElementById("message").style.color = "green";
    document.getElementById("message").innerHTML = "Student Registered Successfully!";

    document.getElementById("registrationForm").reset();
});