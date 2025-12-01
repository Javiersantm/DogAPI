document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const raza = params.get('raza'); 
    const titulo = document.getElementById("titulo-raza");
    const btnRefrescar = document.getElementById("btn-refrescar");
    const galeria = document.querySelector(".perros");

    if (!raza) {
        titulo.textContent = "Error: No se especificó una raza.";
        return;
    }

    const razaBonita = raza.replace(/-/g, ' ')
                           .replace(/\b\w/g, c => c.toUpperCase());
    titulo.textContent = `Fotos de: ${razaBonita}`;
    const razaParaAPI = raza.replace('-', '/');


    async function cargarFotosDeRaza() {
        
        galeria.innerHTML = ''; 

        try {
            const apiUrl = `https://dog.ceo/api/breed/${razaParaAPI}/images`;
            const res = await fetch(apiUrl);
            
            if (!res.ok) throw new Error(`HTTP error ${res.status}`);
            
            const data = await res.json();
            if (data.status !== 'success') throw new Error('API returned error');

            const listaFotos = data.message; 

            if (listaFotos.length === 0) {
                document.querySelector(".perros").style.display = 'none';
                titulo.textContent = `No se encontraron fotos de: ${razaBonita}`;
                return;
            }

            shuffle(listaFotos);

            const fotosAMostrar = listaFotos.slice(0, 9);
            
            fotosAMostrar.forEach(urlImagen => {
                createElement(urlImagen);
            });

        } catch (error) {
            console.error("Error al cargar las fotos de la raza:", error);
            if (error.message !== "No hay fotos") {
                 titulo.textContent = "No se pudieron cargar las fotos.";
            }
        }
    }
    
    function createElement(imgUrl) {
        
        const bloque = document.createElement("div");
        bloque.className = "bloquePerro";

        const cajaFoto = document.createElement("div");
        cajaFoto.className = "imagenPerro";

        const imagen = document.createElement("img");
        imagen.src = imgUrl;
        imagen.addEventListener("click", () => {
            window.open(imgUrl, "_blank"); 
        });

        const contenedorEstrellas = document.createElement("div");
        contenedorEstrellas.className = "rating-stars";
        
        crearEstrellas(contenedorEstrellas); 

        cajaFoto.appendChild(imagen);
        bloque.appendChild(cajaFoto);
        bloque.appendChild(contenedorEstrellas);

        galeria.appendChild(bloque);
    }
    
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function crearEstrellas(contenedor) {
        contenedor.dataset.rating = 0; 
        for (let i = 1; i <= 5; i++) {
            const estrella = document.createElement("span");
            estrella.className = "star";
            estrella.dataset.value = i;
            estrella.innerHTML = "&#9733;";
            estrella.addEventListener("click", () => manejarClick(contenedor, i));
            estrella.addEventListener("mouseover", () => manejarHover(contenedor, i));
            contenedor.appendChild(estrella);
        }
        contenedor.addEventListener("mouseout", () => manejarMouseOut(contenedor));
    }

    function manejarClick(contenedor, valor) {
        contenedor.dataset.rating = valor; 
        Array.from(contenedor.children).forEach(star => {
            star.classList.remove("hidden");
            if (star.dataset.value <= valor) {
                star.classList.add("selected");
            } else {
                star.classList.remove("selected");
            }
        });
    }

    function manejarHover(contenedor, valor) {
        Array.from(contenedor.children).forEach(star => {
            if (star.dataset.value <= valor) {
                star.classList.add("hovered");
            } else {
                star.classList.remove("hovered");
            }
        });
    }

    function manejarMouseOut(contenedor) {
        Array.from(contenedor.children).forEach(star => {
            star.classList.remove("hovered");
        });
    }

    btnRefrescar.addEventListener("click", cargarFotosDeRaza);
    cargarFotosDeRaza();
});