window.addEventListener("load", () => {
  console.log("Bienvenido al curso 🎓");
});

document.addEventListener("DOMContentLoaded", () => {
  const imagenes = document.querySelectorAll(".galeria img");
  imagenes.forEach(img => {
    img.addEventListener("click", () => {
      alert(`Has hecho clic en: ${img.alt}`);
    });
  });
});