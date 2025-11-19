function DashboardComponent() {
    return `
        <div class="container dashboard">
            <div class="checkmark">✓</div>
            <h1>WhatsApp Conectado</h1>
            <div class="status">✅ API lista para recibir peticiones</div>
            
            <div class="actions">
                <button id="triggerN8nBtn" class="btn-primary">
                    🤖 Entrena tu bot con tus chats
                </button>
                <div id="n8nStatus" class="status-message"></div>
                
                <button id="logoutBtn" class="btn-secondary">
                    🚪 Cerrar Sesión
                </button>
            </div>
        </div>
    `;
}