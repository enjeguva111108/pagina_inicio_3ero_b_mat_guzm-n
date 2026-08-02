// ==========================================
// LÓGICA DEL VIDEO BANNER (SLIDER)
// ==========================================
const videos = [
    "video1.mp4",
    "Video2.mp4",
    "Video3.mp4"
];

let currentIndex = 0;
const videoElement = document.getElementById("hero-video");

function changeVideo() {
    if (!videoElement) return;
    
    currentIndex = (currentIndex + 1) % videos.length;
    videoElement.style.opacity = 0;
    
    setTimeout(() => {
        videoElement.src = videos[currentIndex];
        videoElement.load();
        videoElement.play().catch(err => console.log("Video play interrupted"));
        videoElement.style.opacity = 1;
    }, 800); 
}

if (videoElement) {
    setInterval(changeVideo, 7000);
}

// ==========================================
// LÓGICA DEL MODAL DE PRODUCTOS Y SECCIONES
// ==========================================
const modal = document.getElementById("product-modal");
const closeModalBtn = document.querySelector(".close-modal");

const modalImg = document.getElementById("modal-img");
const modalBrand = document.getElementById("modal-brand");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");

// 1. Tarjetas de Lanzamiento y Populares
const allProductCards = document.querySelectorAll(".product-card, .popular-card");

allProductCards.forEach(card => {
    card.addEventListener("click", () => {
        const brand = card.getAttribute("data-brand");
        const title = card.getAttribute("data-title");
        const desc = card.getAttribute("data-desc");
        const price = card.getAttribute("data-price");
        const img = card.getAttribute("data-img");

        if (modalImg) modalImg.src = img;
        if (modalImg) modalImg.alt = title;
        if (modalBrand) modalBrand.textContent = brand;
        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;

        if (modalDesc) {
            modalDesc.innerHTML = ""; 
            const specsArray = desc.split("|"); 
            const specList = document.createElement("ul");
            specList.className = "modal-specs-list"; 
            
            specsArray.forEach(spec => {
                const listItem = document.createElement("li");
                if(spec.includes(":")) {
                    const parts = spec.split(":");
                    listItem.innerHTML = `<strong>${parts[0].trim()}:</strong> ${parts[1].trim()}`;
                } else {
                    listItem.textContent = spec.trim();
                }
                specList.appendChild(listItem);
            });
            modalDesc.appendChild(specList);
        }

        if (modal) modal.classList.add("show");
    });
});

// 2. Tarjetas de Género (Sección 4 - Muestra perfumes recomendados al hacer clic)
const genderCards = document.querySelectorAll(".gender-card");

genderCards.forEach(card => {
    card.addEventListener("click", () => {
        const category = card.getAttribute("data-category");
        
        let titleText = "";
        let descText = "";
        let priceText = "";
        let imgSrc = "";

        if (category === "mens") {
            titleText = "COLECCIÓN RECOMENDADA: MENS";
            imgSrc = "Producto1.jpg";
            priceText = "Desde $145.00";
            descText = "Selección Especial Caballero | • Dior Sauvage: Notas de Bergamota y Madera de Ámbar | • Bleu de Chanel: Elegancia atemporal amaderada | • Creed Aventus: Símbolo de éxito y poder masculino | Concentración: Eau de Parfum / Parfum";
        } else if (category === "womens") {
            titleText = "COLECCIÓN RECOMENDADA: WOMENS";
            imgSrc = "Producto2.jpg";
            priceText = "Desde $135.00";
            descText = "Selección Especial Dama | • Miss Dior: Notas florales de Rosa Centifolia y Lirio | • Lost Cherry (Unisex): Acordes de Cereza Negra y Almendra | Concentración: Eau de Parfum";
} else if (category === "kids") {
            titleText = "COLECCIÓN RECOMENDADA: KIDS";
            imgSrc = "bebe2.webp"; // <-- PON AQUÍ EL NOMBRE DE TU IMAGEN
            priceText = "Desde $55.00";
            descText = "Cuidado y Fragancias Infantiles | • Característica: Fórmulas hipoalergénicas, extra suaves y sin alcohol | • Baby Dior: Notas tiernas de pera, rosa silvestre y almizcle blanco | • Tous Kids: Toques divertidos de caramelo, mandarina y flor de azahar | Presentación: 100 ml";
        }

        if (modalImg) modalImg.src = imgSrc;
        if (modalImg) modalImg.alt = titleText;
        if (modalBrand) modalBrand.textContent = "G & O PARFUMS SELECTION";
        if (modalTitle) modalTitle.textContent = titleText;
        if (modalPrice) modalPrice.textContent = priceText;

        if (modalDesc) {
            modalDesc.innerHTML = ""; 
            const specsArray = descText.split("|"); 
            const specList = document.createElement("ul");
            specList.className = "modal-specs-list"; 
            
            specsArray.forEach(spec => {
                const listItem = document.createElement("li");
                if(spec.includes(":")) {
                    const parts = spec.split(":");
                    listItem.innerHTML = `<strong>${parts[0].trim()}:</strong> ${parts[1].trim()}`;
                } else {
                    listItem.textContent = spec.trim();
                }
                specList.appendChild(listItem);
            });
            modalDesc.appendChild(specList);
        }

        if (modal) modal.classList.add("show");
    });
});

// ==========================================
// FUNCIONES PARA CERRAR EL MODAL
// ==========================================
function closeModal() {
    if (modal) modal.classList.remove("show");
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
}

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// ==========================================
// NAVEGACIÓN DEL CARRUSEL POPULAR
// ==========================================
const carouselWrapper = document.querySelector(".popular-carousel-wrapper");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

if (carouselWrapper && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", () => {
        const cardWidth = document.querySelector(".popular-card").offsetWidth + 15;
        carouselWrapper.scrollBy({ left: cardWidth, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
        const cardWidth = document.querySelector(".popular-card").offsetWidth + 15;
        carouselWrapper.scrollBy({ left: -cardWidth, behavior: "smooth" });
    });
}