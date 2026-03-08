document.addEventListener("DOMContentLoaded", () => {
    
    // 1. BUSCADOR
    const search = document.getElementById("search");
    if (search) {
        search.addEventListener("keyup", () => {
            const text = search.value.toLowerCase();
            document.querySelectorAll(".item").forEach(item => {
                const name = item.querySelector("h3").textContent.toLowerCase();
                item.style.display = name.includes(text) ? "block" : "none";
            });
        });
    }

    // 2. BIENVENIDA (INDEX)
    const userName = localStorage.getItem("userName");
    const welcomeTitle = document.getElementById("welcome-title");
    const userGreeting = document.getElementById("user-greeting");
    const logoutBtn = document.getElementById("logout-btn");

    if (userName && welcomeTitle) {
        welcomeTitle.innerHTML = `¡Hola de nuevo, <span>${userName}</span>!`;
        if(userGreeting) {
            userGreeting.textContent = "Es un gusto verte en TechStore.";
            userGreeting.style.display = "block";
        }
        if(logoutBtn) {
            logoutBtn.style.display = "inline-block";
            logoutBtn.onclick = () => {
                localStorage.removeItem("userName");
                location.reload();
            };
        }
    }
});

// 3. MODAL DE INFO (FUNCIONES GLOBALES)
const productSpecs = {
    'portatiles': { title: "Portátiles Gaming", specs: ["Intel i9", "RTX 4080", "32GB RAM"] },
    'teclados': { title: "Teclados Mecánicos", specs: ["RGB", "Switches Red", "Aluminio"] },
    'monitores': { title: "Monitores", specs: ["144Hz", "1ms Responce", "4K IPS"] },
    'auriculares': { title: "Auriculares Premium", specs: ["7.1 Surround", "Wireless", "Noise Cancel"] }
};

function openModal(type) {
    const modal = document.getElementById("info-modal");
    const body = document.getElementById("modal-body");
    if(!modal || !productSpecs[type]) return;

    body.innerHTML = `<h3>${productSpecs[type].title}</h3><br><ul>` + 
        productSpecs[type].specs.map(s => `<li>✅ ${s}</li>`).join('') + 
        `</ul><br><a href="productos.html" class="btn-primary">Ver todos</a>`;
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("info-modal").style.display = "none";
}

window.onclick = (e) => {
    const modal = document.getElementById("info-modal");
    if (e.target == modal) closeModal();
};