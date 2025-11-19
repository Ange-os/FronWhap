function LoginComponent() {
    return `
        <div class="container login-container">
            <h2>🔒 Login</h2>
            <form id="loginForm">
                <input name="user" placeholder="Usuario" required />
                <input name="pass" type="password" placeholder="Contraseña" required />
                <button type="submit">Entrar</button>
            </form>
        </div>
    `;
}