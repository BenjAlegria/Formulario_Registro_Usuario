const formulario = document.getElementById("formulario");


formulario.addEventListener("submit", function(event) {


    event.preventDefault();


    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let fecha = document.getElementById("fecha").value;
    let pais = document.getElementById("pais").value;


    let generoSeleccionado = document.querySelector('input[name="genero"]:checked');
    let genero = "";
    if (generoSeleccionado != null) {
        genero = generoSeleccionado.value;
    }

    let checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
    let intereses = [];
    for (let i = 0; i < checkboxes.length; i++) {
        intereses.push(checkboxes[i].value);
    }


    if (nombre == "") {
        alert("Por favor ingresa tu nombre.");
        return;
    }

    if (email == "") {
        alert("Por favor ingresa tu correo electrónico.");
        return;
    }

    if (password == "") {
        alert("Por favor ingresa una contraseña.");
        return;
    }

    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;

    }

    if (fecha == "") {
        alert("Por favor ingresa tu fecha de nacimiento.");
        return;
    }

    if (pais == "") {
        alert("Por favor selecciona tu país.");
        return;
    }

    if (genero == "") {
        alert("Por favor selecciona tu género.");
        return;
    }

    let interesesTexto = "Ninguno";
    if (intereses.length > 0) {
        interesesTexto = intereses.join(", ");
    }

    alert(
        "¡Registro exitoso!\n\n" +
        "Nombre: " + nombre + "\n" +
        "Email: " + email + "\n" +
        "Fecha de nacimiento: " + fecha + "\n" +
        "País: " + pais + "\n" +
        "Género: " + genero + "\n" +
        "Intereses: " + interesesTexto
    );

    let usuario = {
        nombre: nombre,
        email: email,
        password: password,
        fecha: fecha,
        pais: pais,
        genero: genero,
        intereses: intereses
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Los datos fueron enviados correctamente");

    formulario.reset();

});
