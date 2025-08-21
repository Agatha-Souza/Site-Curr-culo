const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "Agatha Santos" && password === "160405") {
        window.location.href = "index.html";
    } else {
        alert("Nome de usuário ou senha incorretos. Tente novamente.");
        passwordInput.value = "";
        passwordInput.focus();
    }
});
