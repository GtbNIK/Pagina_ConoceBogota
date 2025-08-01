    // Lógica del chatbot
    document.getElementById('chatbot-button').addEventListener('click', function() {
        const container = document.getElementById('chatbot-container');
        container.style.display = container.style.display === 'none' ? 'flex' : 'none';
    });

    // Agregar evento para abrir el chatbot desde el botón del carrusel
    document.getElementById('open-chatbot').addEventListener('click', function(event) {
        event.preventDefault(); // Evitar el comportamiento por defecto del enlace
        const container = document.getElementById('chatbot-container');
        container.style.display = 'flex'; // Asegurarse de que el chatbot esté visible
    });

    document.getElementById('send-button').addEventListener('click', sendMessage);

    function sendMessage() {
        const message = document.getElementById('user-message').value;
        if (!message) return;

        // Mostrar mensaje del usuario
        const chatMessages = document.getElementById('chatbot-messages');
        chatMessages.innerHTML += `<p><strong>Tú:</strong> ${message}</p>`;
        document.getElementById('user-message').value = '';

        // Desplazar el chat al final
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Enviar al backend Flask
        fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        })
        .then(response => response.json())
        .then(data => {
            chatMessages.innerHTML += `<p><strong>Bot:</strong> ${data.response}</p>`;
            chatMessages.scrollTop = chatMessages.scrollHeight;
        })
        .catch(error => {
            chatMessages.innerHTML += `<p><strong>Error:</strong> No se pudo conectar al chatbot.</p>`;
            chatMessages.scrollTop = chatMessages.scrollHeight;
        });
    }

    // Enviar mensaje al pulsar Enter
    document.getElementById('user-message').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendMessage();
            event.preventDefault(); // Evitar el salto de línea
        }
    });
