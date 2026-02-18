//Configuracion con datos de cloudinary
const cloudname= "dnsdko6ru"
const preset = "Diegooes"

//elementos del DOM 
const inputf = document.getElementById("fileinput");
const imagen = document.getElementById("imagen");
const btnSubir = document.getElementById("btn-subir");
const loadingText = document.getElementById("loading-text");

const subirimg = () => {
    const foto = inputf.files[0];

    if (!foto) {
        alert("Por favor, selecciona una imagen primero.");
        return;
    }

    const formdata = new FormData();
    formdata.append('file', foto);
    formdata.append('upload_preset', preset);
    btnSubir.disabled = true;
    btnSubir.innerText = "Subiendo...";
    loadingText.style.display = "block";

    fetch(`https://api.cloudinary.com/v1_1/${cloudname}/image/upload`, {
        method: 'POST',
        body: formdata
    })
    .then(response => {
        if (!response.ok) 
            throw new Error("Falla al subir la imagen. Revisa tu configuración.");
        return response.json();
    })
    .then(data => {
        alert("¡Imagen subida con éxito!");
        imagen.src = data.secure_url;
        imagen.style.display = "block"; 
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Hubo un error: " + error.message);
    })
    .finally(() => {
        btnSubir.disabled = false;
        btnSubir.innerText = "Cargar imagen...";
        loadingText.style.display = "none";
    });
};

