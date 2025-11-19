function QRScannerComponent(qrImage) {
    if (qrImage) {
        return `
            <div class="container qr-container">
                <h1>Entrena tu agente con WhatsApp</h1>
                <div class="instructions">Escanea este código QR con tu WhatsApp</div>
                <div class="qr-box">
                    <img src="${qrImage}" alt="QR Code">
                </div>
                <div class="steps">
                    <strong>Pasos:</strong>
                    <ol>
                        <li>Abre WhatsApp en tu teléfono</li>
                        <li>Toca Menú o Configuración</li>
                        <li>Selecciona "Dispositivos vinculados"</li>
                        <li>Toca "Vincular un dispositivo"</li>
                        <li>Escanea este código QR</li>
                    </ol>
                </div>
                <div class="loading">⏳ Esperando conexión...</div>
            </div>
        `;
    } else {
        return `
            <div class="container">
                <div class="spinner"></div>
                <h1>Iniciando WhatsApp...</h1>
                <p>Por favor espera mientras se genera el código QR</p>
            </div>
        `;
    }
}