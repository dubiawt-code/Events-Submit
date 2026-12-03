const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const modalidad = document.getElementById("modalidad");
const correo = document.getElementById("correo");
const RegistroFormulario = document.getElementById("RegistroFormulario");
const confirmacion = document.getElementById("confirmacion")
const ayudanombre = document.getElementById("ayudanombre")
const ayudaedad = document.getElementById("ayudaedad")
const ayudacorreo = document.getElementById("ayudacorreo")
const ayudamodalidad = document.getElementById("ayudamodalidad")
const ayudacaracteres = document.getElementById("ayudacaracteres")

nombre.addEventListener ("input", function (){
    if (nombre.value.length > 3) {
        ayudanombre.textContent = "Nombre valido.";
    }else {
        ayudanombre.textContent = "Nombre muy corto.";
    }
    let cantidad = nombre.value.length;
    ayudacaracteres.textContent = "participante: " + nombre.value + " | " + cantidad + " caracteres";
});

edad.addEventListener("input", function(){
    let valor = Number(edad.value);
    if (valor >=14 && valor <=100) {
        ayudaedad.textContent = "Edad Valida.";
    } else {
        ayudaedad.textContent = "La edad debe estar entre 14 y 100 años."
    }
});

correo.addEventListener("input", function(){
    if (correo.value.includes("@") && correo.value.includes(".")) {
        ayudacorreo.textContent = "Correo valido.";
    }else {
        ayudacorreo.textContent = "Correo invalido."
    }
});

modalidad.addEventListener("change", function(){
    if (modalidad.value !== "") {
        ayudamodalidad.textContent = "modalidad: " + modalidad.value;
    } else {
        ayudamodalidad.textContent = "seleccione una opcion";
    }

});

Experiencia.addEventListener("change", function(){
    if (Experiencia.value !== "") {
        ayudaexperiencia.textContent = "Experiencia: " + Experiencia.value;
    } else {
        ayudaexperiencia.textContent = "seleccione una opcion";
    }

});

RegistroFormulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (nombre.value.length >= 3 || Number(edad.value) >= 12 || modalidad.value !== "" || correo.value.includes("@")) {
        confirmacion.innerHTML = `
            <h3>Confirmación del registro:</h3>
            <p>Nombre: ${nombre.value}</p>
            <p>Edad: ${edad.value}</p>
            <p>Modalidad: ${modalidad.value}</p>
            <p>Correo: ${correo.value}</p>
            <p>Experiencia: ${Experiencia.value}</p>
        `;
    } else {
        confirmacion.textContent = "Por favor diligencie todos los campos correctamente.";
    }
});

