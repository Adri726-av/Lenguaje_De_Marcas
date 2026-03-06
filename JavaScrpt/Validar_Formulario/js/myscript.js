document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("formulario");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;
    let primerError = null

    // Limpiar errores previos
    document.querySelectorAll(".error").forEach(el => el.remove());
    document.querySelectorAll("input, select").forEach(el => {
        // Escribo esto aqui porque no se como hacerlo en css
      el.style.borderColor = "#444";
    });

    // Nombre
    const nombre = document.getElementById("nombreElegido");
    if (nombre.value.trim() === "") {
      mostrarError(nombre, "El nombre es obligatorio");
      valido = false;
    }

    // Email
    const email = document.getElementById("correoUsuario");
    const regexEmail = /^\S+@\S+\.\S+$/;
    if (!regexEmail.test(email.value)) {
      mostrarError(email, "Introduce un correo válido");
      valido = false;
    }

    // Contraseña
    const password = document.getElementById("contraseña");
    if (password.value.length < 6) {
      mostrarError(password, "La contraseña debe tener al menos 6 caracteres");
      valido = false;
    }

    // Segunda Contraseña
    const password2 = document.getElementById("contraseña2")
    if (password.value != password2.value || password2.value == "") {
        mostrarError(password2, "La constraseña debe coincidir con la anterior");
        valido = false;
    }

    // Juramento (radio)
    const juramento = document.querySelector('input[name="juramento"]:checked');
    if (!juramento) {
      const radios = document.querySelectorAll('input[name="juramento"]');
      mostrarError(radios[radios.length - 1], "Debes elegir un juramento");
      valido = false;
    }

    // Si todo está bien
    if (valido) {
      alert("Juramento aceptado. Bienvenido, Elegido.");
      form.submit();
    }

    // Función para mostrar errores
    function mostrarError(elemento, mensaje) {
        // Escribo aqui esto porque no se como hacerlo en el css
      elemento.style.borderColor = "#e74c3c";

      const error = document.createElement("span");
      error.classList.add("error");
      error.textContent = mensaje;

      elemento.insertAdjacentElement("afterend", error);
    }
  });

});

