class App {
    constructor() {
        this.currentView = null;
        this.checkSession();
    }

    async checkSession() {
        try {
            const response = await apiService.get('/whatsapp/status');
            
            if (response.connected) {
                this.renderDashboard();
            } else if (response.qrCodeImage) {
                this.renderQRScanner(response.qrCodeImage);
            } else {
                this.renderQRScanner(null);
            }
        } catch (error) {
            // Si hay error 401, mostrar login
            if (error.status === 401) {
                this.renderLogin();
            } else {
                this.showError('Error de conexión con el servidor');
            }
        }
    }

    renderLogin() {
        const app = document.getElementById('app');
        app.innerHTML = LoginComponent();
        
        // Event listener para el formulario de login
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            
            try {
                await apiService.post('/auth/login', {
                    user: formData.get('user'),
                    pass: formData.get('pass')
                });
                
                // Recargar para verificar el estado de WhatsApp
                this.checkSession();
            } catch (error) {
                this.showError('Credenciales incorrectas');
            }
        });
    }

    renderQRScanner(qrImage) {
        const app = document.getElementById('app');
        app.innerHTML = QRScannerComponent(qrImage);
        
        // Polling cada 2 segundos para verificar conexión
        this.startPolling();
    }

    renderDashboard() {
        const app = document.getElementById('app');
        app.innerHTML = DashboardComponent();
        
        // Event listener para el botón de n8n
        document.getElementById('triggerN8nBtn').addEventListener('click', async () => {
            const statusEl = document.getElementById('n8nStatus');
            statusEl.textContent = '⏳ Enviando datos al workflow...';
            
            try {
                const response = await apiService.post('/n8n/trigger');
                if (response.success) {
                    statusEl.textContent = '✅ Workflow ejecutado correctamente';
                } else {
                    statusEl.textContent = '⚠️ Error: ' + (response.error || 'Desconocido');
                }
            } catch (error) {
                statusEl.textContent = '❌ Error de red: ' + error.message;
            }
        });

        // Botón de logout
        document.getElementById('logoutBtn').addEventListener('click', async () => {
            await apiService.post('/auth/logout');
            this.renderLogin();
        });
    }

    startPolling() {
        this.pollingInterval = setInterval(async () => {
            try {
                const response = await apiService.get('/whatsapp/status');
                
                if (response.connected) {
                    clearInterval(this.pollingInterval);
                    this.renderDashboard();
                } else if (response.qrCodeImage && !document.querySelector('img[src^="data:image"]')) {
                    // Actualizar QR si cambió
                    this.renderQRScanner(response.qrCodeImage);
                }
            } catch (error) {
                console.error('Error en polling:', error);
            }
        }, 2000);
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-toast';
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        
        setTimeout(() => errorDiv.remove(), 3000);
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    new App();
});