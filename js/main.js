document.addEventListener("DOMContentLoaded", () => {
  // 1. Botón volver arriba
  const btnArriba = document.getElementById("btnArriba");
  if (btnArriba) {
    window.addEventListener("scroll", () => {
      btnArriba.classList.toggle("visible", window.scrollY > 300);
    });
    btnArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Filtro de platos en productos.html
  const botonesFiltro = document.querySelectorAll(".btn-filtro");
  const productos = document.querySelectorAll(".item-producto");

  botonesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("active", "btn-sg"));
      btn.classList.add("active", "btn-sg");
      const categoria = btn.dataset.categoria;

      productos.forEach((item) => {
        if (categoria === "todos" || item.dataset.categoria === categoria) {
          item.classList.remove("oculto");
        } else {
          item.classList.add("oculto");
        }
      });
    });
  });

  // 3. Validación de formulario en contacto.html
  const formContacto = document.getElementById("formContacto");
  if (formContacto) {
    formContacto.addEventListener("submit", (e) => {
      e.preventDefault();
      const alerta = document.getElementById("alertaEnvio");
      if (alerta) {
        alerta.classList.remove("d-none");
        formContacto.reset();
      }
    });
  }
});