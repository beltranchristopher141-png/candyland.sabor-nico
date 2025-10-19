document.addEventListener("DOMContentLoaded", () => {
  // === Año actual ===
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  
  // === Carrusel automático ===
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("carousel-dots");

  if (track && dotsContainer) {
    const slides = Array.from(track.children);
    let index = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        index = i;
        moveCarousel();
      });
      dotsContainer.appendChild(dot);
    });

    const moveCarousel = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
      dotsContainer.querySelectorAll("button").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
    };

    setInterval(() => {
      index = (index + 1) % slides.length;
      moveCarousel();
    }, 4000);
  }

 async function searchAllPages(query) {
  const pages = ["about.html", "products.html", "Crear.html", "contact.html"];
  const results = [];

  for (const page of pages) {
    const res = await fetch(page);
    const text = await res.text();
    if (text.toLowerCase().includes(query)) {
      results.push(page);
    }
  }

  return results;
}

document.getElementById("nav-search").addEventListener("keyup", async e => {
  if (e.key === "Enter") {
    const q = e.target.value.toLowerCase();
    const found = await searchAllPages(q);
    if (found.length > 0) {
      alert("Encontrado en: " + found.join(", "));
    } else {
      alert("No se encontró ningún resultado 🍬");
    }
  }
});


  // === Logo recarga ===
  const logo = document.getElementById("logo-link");
  if (logo) {
    logo.addEventListener("click", e => {
      e.preventDefault();
      window.location.reload();
    });
  }
});

  
const hamburger = document.getElementById('hamburger');
  const sideNav = document.getElementById('sideNav');
  const sideLabel = document.getElementById('sideLabel');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    sideNav.classList.toggle('open');
    document.body.classList.toggle('menu-open');

    // Muestra o esconde la etiqueta
    if (sideNav.classList.contains('open')) {
      sideLabel.classList.add('show');
      sideLabel.textContent = "Menu";
    } else {
      sideLabel.classList.remove('show');
    }
  });

  // Cerrar el menú al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (
      !sideNav.contains(e.target) &&
      !hamburger.contains(e.target) &&
      sideNav.classList.contains('open')
    ) {
      sideNav.classList.remove('open');
      hamburger.classList.remove('active');
      sideLabel.classList.remove('show');
      document.body.classList.remove('menu-open');
    }
  });

  const cartBtn = document.getElementById('cart-btn');

  cartBtn.addEventListener('click', () => {
    // Redirige al carrito
    window.location.href = 'carrito.html';
  });

