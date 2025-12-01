const RAZAS_ELEGIDAS = [
    'pug',
    'beagle',
    'boxer',
    'husky',
    'labrador',
    'chihuahua',
    'shiba',
    'retriever/golden',
    'spaniel/brittany'
];

document.addEventListener("DOMContentLoaded", () => {
    
    const galeria = document.querySelector(".perros");

    RAZAS_ELEGIDAS.forEach(raza => {
        const apiUrl = `https://dog.ceo/api/breed/${raza}/images`;
        getData(apiUrl, (data) => {
            processData(data, raza);
        });
    });

    async function getData(url, callback) {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP error ${res.status}`);
            
            const data = await res.json();
            if (data.status !== 'success') throw new Error('API returned error');

            callback(data);

        } catch (error) {
            console.error("No se pudo cargar la info de:", url, error);
        }
    }

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    function processData(data, razaOriginal) {
        const { message } = data;
        
        const numDogs = message.length;
        const posDog = getRandomInt(numDogs);
        const imgDogUrl = message[posDog]; 

        createElement(imgDogUrl, razaOriginal);
    }

    function createElement(imgUrl, razaApi) {
        
        const razaParaUrl = razaApi.replace('/', '-');
        const razaBonita = razaParaUrl.replace(/-/g, ' ')
                                      .replace(/\b\w/g, c => c.toUpperCase());
        
        const bloque = document.createElement("div");
        bloque.className = "bloquePerro";

        const titulo = document.createElement("h2");
        titulo.className = "razaPerro";
        titulo.textContent = `Raza: ${razaBonita}`;

        const cajaFoto = document.createElement("div");
        cajaFoto.className = "imagenPerro";

        const imagen = document.createElement("img");
        imagen.src = imgUrl;

        imagen.addEventListener("click", () => {
            window.location.href = `raza.html?raza=${razaParaUrl}`;
        });

        cajaFoto.appendChild(imagen);
        bloque.appendChild(titulo);
        bloque.appendChild(cajaFoto);
        galeria.appendChild(bloque);
    }
});