const chatBox = document.getElementById("chat-messages");
const input = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const helpBtn = document.getElementById("help-btn");
const helpMenu = document.getElementById("help-menu");

// Mensaje inicial
addBotMessage("👋 ¡Bienvenido a TechStore! Pregúntame por productos, precios, envíos o usa el botón de ayuda ❓");

// Eventos
sendBtn.onclick = sendMessage;
input.addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
});

helpBtn.onclick = () => {
    helpMenu.classList.toggle("hidden");
};

// Enviar mensaje
function sendMessage() {
    const text = input.value.trim();
    if (text === "") return;

    addUserMessage(text);
    input.value = "";

    const cleanText = normalize(text);

    setTimeout(() => {
        botResponse(cleanText);
    }, 400);
}

// Enviar desde help
function sendHelp(text) {
    addUserMessage(text);
    setTimeout(() => {
        botResponse(normalize(text));
    }, 300);
}

// Normalizar texto (CLAVE)
function normalize(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Mensajes
function addUserMessage(text) {
    const div = document.createElement("div");
    div.className = "msg user";
    div.textContent = text;
    chatBox.appendChild(div);
    scrollChat();
}

function addBotMessage(text) {
    const div = document.createElement("div");
    div.className = "msg bot";
    div.textContent = text;
    chatBox.appendChild(div);
    scrollChat();
}

function scrollChat() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Respuestas
function botResponse(msg) {

    /* =====================
       CONSULTAS GENERALES
    ===================== */
    if (msg.includes("envio")) {
        return addBotMessage("📦 Envíos en 24/48h a toda España.");
    }

    if (msg.includes("pago")) {
        return addBotMessage("💳 Pagos con tarjeta, PayPal y transferencia.");
    }

    if (msg.includes("garantia")) {
        return addBotMessage("🛡️ Todos los productos tienen 2 años de garantía.");
    }

    if (msg.includes("contacto")) {
        return addBotMessage("📧 soporte@techstore.com");
    }

    /* =====================
       PRODUCTOS
    ===================== */
    if (msg === "productos" || msg.includes("productos")) {
    return addBotMessage(
        "🛒 Estos son algunos de nuestros productos destacados:\n\n" +
        "🖥️ PC Gaming RTX 4070\n" +
        "💻 MacBook Air M2\n" +
        "🖥️ Monitor Gaming 165Hz\n" +
        "⌨️ Teclado Mecánico RGB\n" +
        "🖱️ Ratón Gaming\n" +
        "🎧 Auriculares 7.1\n\n" +
        "👉 Escribe el nombre del producto para más información."
    );
}


    if (msg.includes("pc gaming") || msg.includes("4070")) {
        return addBotMessage(
            "🖥️ PC Gaming Ultra RTX 4070\n" +
            "Intel i7 · 32GB RAM · 1TB NVMe\n" +
            "💰 1.749€"
        );
    }

    if (msg.includes("macbook") || msg.includes("m2")) {
        return addBotMessage(
            "💻 MacBook Air M2\n" +
            "13\" Retina · 256GB SSD\n" +
            "💰 1.199€"
        );
    }

    if (msg.includes("monitor")) {
        return addBotMessage(
            "🖥️ Monitor 27\" 165Hz\n" +
            "IPS · 1ms · Full HD\n" +
            "💰 249€"
        );
    }

    if (msg.includes("teclado")) {
        return addBotMessage(
            "⌨️ Teclado Mecánico RGB\n" +
            "Switch Red · Chasis metálico\n" +
            "💰 79€"
        );
    }

    if (msg.includes("raton") || msg.includes("mouse")) {
        return addBotMessage(
            "🖱️ Ratón Gaming 16000 DPI\n" +
            "RGB · Sensor óptico\n" +
            "💰 49€"
        );
    }

    if (msg.includes("auriculares") || msg.includes("cascos")) {
        return addBotMessage(
            "🎧 Auriculares 7.1 Surround\n" +
            "Micrófono HD · USB\n" +
            "💰 59€"
        );
    }

    if (msg.includes("ssd")) {
        return addBotMessage(
            "💾 SSD NVMe 1TB\n" +
            "3500 MB/s · PCIe 3.0\n" +
            "💰 89€"
        );
    }

    if (msg.includes("4060")) {
        return addBotMessage(
            "🎮 NVIDIA RTX 4060 Ti\n" +
            "8GB GDDR6 · DLSS 3\n" +
            "💰 459€"
        );
    }

    if (msg.includes("placa") || msg.includes("b550")) {
        return addBotMessage(
            "🧩 Placa Base ASUS B550\n" +
            "Ryzen · PCIe 4.0\n" +
            "💰 129€"
        );
    }

    if (msg.includes("5800x") || msg.includes("ryzen 7")) {
        return addBotMessage(
            "⚙️ AMD Ryzen 7 5800X\n" +
            "8 núcleos · 4.7GHz\n" +
            "💰 289€"
        );
    }

    if (msg.includes("torre") || msg.includes("caja")) {
        return addBotMessage(
            "🖥️ Torre ATX RGB Cristal\n" +
            "Vidrio templado · 3 ventiladores\n" +
            "💰 69€"
        );
    }

    if (msg.includes("silla")) {
        return addBotMessage(
            "🪑 Silla Gaming Pro\n" +
            "Ergonómica · Reclinable\n" +
            "💰 159€"
        );
    }

    /* =====================
       DEFAULT
    ===================== */
    addBotMessage("❓ No he entendido tu consulta. Prueba con el nombre del producto o usa Ayuda.");
}
