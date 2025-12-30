// Referencias al DOM//
const btnCargarXhr = document.getElementById("cargar-xhr");
const btnCargarFetch = document.getElementById("cargar-fetch");
const resultado = document.getElementById("resultado");

const URL_USUARIOS = "https://jsonplaceholder.typicode.com/users";

// Función común de renderizado//
function renderizarUsuarios(usuarios) {
  resultado.innerHTML = "";

  const ul = document.createElement("ul");

  usuarios.forEach((usuario) => {
    const li = document.createElement("li");

    const nombre = document.createElement("h4");
    nombre.textContent = usuario.name;

    const email = document.createElement("p");
    email.textContent = usuario.email;

    li.appendChild(nombre);
    li.appendChild(email);
    ul.appendChild(li);
  });

  resultado.appendChild(ul);
}

function mostrarMensaje(mensaje) {
  resultado.innerHTML = `<p>${mensaje}</p>`;
}

// Parte 1: XMLHttpRequest//
btnCargarXhr.addEventListener("click", () => {
  mostrarMensaje("Cargando usuarios con XHR...");

  const xhr = new XMLHttpRequest();
  xhr.open("GET", URL_USUARIOS, true);

  xhr.onload = function () {
    if (this.status === 200) {
      const data = JSON.parse(this.responseText);
      renderizarUsuarios(data);
    } else {
      console.error("Error HTTP XHR:", this.status);
      mostrarMensaje("Error al cargar usuarios con XHR.");
    }
  };

  xhr.onerror = function () {
    console.error("Error de red XHR");
    mostrarMensaje("Error de red al usar XHR.");
  };

  xhr.send();
});

// Parte 2: Fetch API//
btnCargarFetch.addEventListener("click", () => {
  mostrarMensaje("Cargando usuarios con Fetch...");

  fetch(URL_USUARIOS)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error HTTP: " + response.status);
      }
      return response.json();
    })
    .then((data) => {
      renderizarUsuarios(data);
    })
    .catch((error) => {
      console.error("Error Fetch:", error);
      mostrarMensaje("Error al cargar usuarios con Fetch.");
    });
});
