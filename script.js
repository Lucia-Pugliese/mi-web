// Animación simple al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor");
    contenedor.classList.add("animar");
  
    // Ejemplo de pequeña interactividad:
    // mostrar un mensaje emergente al pasar por la foto
    const foto = document.querySelector(".foto-perfil");
    foto.addEventListener("mouseenter", () => {
      foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseleave", () => {
      foto.style.transform = "scale(1)";
    });
  });
// Efecto de animación al cargar
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor");
    contenedor.classList.add("animar");
  
    // Efecto al pasar por la foto
    const foto = document.querySelector(".foto-perfil");
    foto.addEventListener("mouseenter", () => {
      foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseleave", () => {
      foto.style.transform = "scale(1)";
    });
  
    // --- INTERACTIVIDAD DEL ACORDEÓN ---
    const botones = document.querySelectorAll(".acordeon-btn");
  
    botones.forEach(btn => {
      btn.addEventListener("click", () => {
        const contenido = btn.nextElementSibling;
  
        // Cerrar los demás acordeones
        document.querySelectorAll(".acordeon-contenido").forEach(c => {
          if (c !== contenido) {
            c.classList.remove("activo");
          }
        });
  
        // Alternar visibilidad del actual
        contenido.classList.toggle("activo");
      });
    });
  });
    

  function abrirEtapa(evento, nombreEtapa) {
    // Ocultar todos los contenidos
    const contenidos = document.querySelectorAll('.tab-content');
    contenidos.forEach(contenido => contenido.classList.remove('active'));

    // Quitar clase active de todos los botones
    const botones = document.querySelectorAll('.tab-btn');
    botones.forEach(boton => boton.classList.remove('active'));

    // Mostrar la pestaña seleccionada y activar su botón
    document.getElementById(nombreEtapa).classList.add('active');
    evento.currentTarget.classList.add('active');
  }

  // --- CARRUSEL DE LUGARES ---

const lugares = [
  {
    nombre: "plaza",
    imagen: "recursos/fotos/lugares/plaza.jpeg"
  },
  {
    nombre: "hospital",
    imagen: "recursos/fotos/lugares/hospital.jpeg"
  },
  {
    nombre: "YPF",
    imagen: "recursos/fotos/lugares/YPF.jpeg"
  },
  {
    nombre: "artesalandia",
    imagen: "recursos/fotos/lugares/artesalandia.jpeg"
  },
  {
    nombre: "colegio",
    imagen: "recursos/fotos/lugares/colegio.jpeg"
  }
];

let indiceActual = 0;

function mostrarImagen() {
  const imagen = document.getElementById("imagenCarrusel");
  const nombre = document.getElementById("nombreLugar");

  imagen.src = lugares[indiceActual].imagen;
  imagen.alt = lugares[indiceActual].nombre;
  nombre.textContent = lugares[indiceActual].nombre;
}

function cambiarImagen(direccion) {
  indiceActual += direccion;

  if (indiceActual >= lugares.length) {
    indiceActual = 0;
  }

  if (indiceActual < 0) {
    indiceActual = lugares.length - 1;
  }

  mostrarImagen();
}

// Cambio automático cada 4 segundos
setInterval(() => {
  cambiarImagen(1);
}, 4000);