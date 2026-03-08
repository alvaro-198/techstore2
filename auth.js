document.addEventListener("DOMContentLoaded", () => {
    const btnRegister = document.getElementById("btn-register");
    const btnLogin = document.getElementById("btn-login");

    if (btnRegister) {
        btnRegister.onclick = (e) => {
            e.preventDefault();
            const name = document.getElementById("reg-name").value;
            if (name) {
                localStorage.setItem("userName", name);
                window.location.href = "index.html";
            }
        };
    }

    if (btnLogin) {
        btnLogin.onclick = (e) => {
            e.preventDefault();
            localStorage.setItem("userName", "Usuario");
            window.location.href = "index.html";
        };
    }
});