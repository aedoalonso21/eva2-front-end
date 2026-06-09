let usuarios = [];

function validarFormulario() {
    let campoNombre = document.getElementById('input_nombre');
    let campoRut = document.getElementById('input_rut');
    let campoFechaNacimiento = document.getElementById('inputFechaNac');
    let campoCv = document.getElementById('input_cv');
    let campoEmail = document.getElementById('input_email');
    let campoGenero = document.getElementById('select_genero');
    let campoContrasena = document.getElementById('input_contrasena');
    let campoRepetirContrasena = document.getElementById('input_confirm_contrasena');
    let mensaje = document.getElementById('mensaje');

    let valido = true;

    if (validarNombre(campoNombre) == false) {
        valido = false;
    }

    if (validarRut(campoRut) == false) {
        valido = false;
    }

    if (validarFecha(campoFechaNacimiento) == false) {
        valido = false;
    }

    if (validarCurriculum(campoCv) == false) {
        valido = false;
    }

    if (validarEmail(campoEmail) == false) {
        valido = false;
    }

    if (validarContrasena(campoContrasena) == false) {
        valido = false;
    }

    if (validarRepetirContrasena(campoContrasena, campoRepetirContrasena) == false) {
        valido = false;
    }

    if (valido == true) {
        let usuario = {
            nombre: campoNombre.value,
            rut: campoRut.value,
            fechaNacimiento: campoFechaNacimiento.value,
            curriculum: campoCv.value,
            email: campoEmail.value,
            genero: campoGenero.value
        };

        usuarios.push(usuario);

        mensaje.textContent = 'Formulario enviado correctamente.';
        mensaje.style.color = 'green';
        alert('El envío de datos ha sido correcto.');
    } else {
        mensaje.textContent = 'Debe corregir los campos marcados.';
        mensaje.style.color = 'red';
    }
}

function validarNombre(campo) {
    let error = document.getElementById('error_nombre');

    if (campo.value == '') {
        campo.classList.add('inputInvalido');
        error.textContent = '* El nombre completo es obligatorio.';
        return false;
    } else {
        campo.classList.remove('inputInvalido');
        error.textContent = '';
        return true;
    }
}

function validarRut(campo) {
    let rut = campo.value;
    let error = document.getElementById('error_rut');

    if (rut == '') {
        campo.classList.add('inputInvalido');
        error.textContent = '* El RUT es obligatorio.';
        return false;
    }

    if (rut.length < 9 || rut.indexOf('-') == -1) {
        campo.classList.add('inputInvalido');
        error.textContent = '* Formato correcto: 12.345.678-9';
        return false;
    }

    campo.classList.remove('inputInvalido');
    error.textContent = '';
    return true;
}

function validarFecha(campo) {
    let fecha = campo.value;
    let error = document.getElementById('error_fecha');

    if (fecha == '') {
        campo.classList.remove('inputInvalido');
        error.textContent = '';
        return true;
    }

    if (fecha.length != 10) {
        campo.classList.add('inputInvalido');
        error.textContent = '* Formato correcto: dd/MM/yyyy';
        return false;
    }

    if (fecha[2] != '/' || fecha[5] != '/') {
        campo.classList.add('inputInvalido');
        error.textContent = '* Formato correcto: dd/MM/yyyy';
        return false;
    }

    campo.classList.remove('inputInvalido');
    error.textContent = '';
    return true;
}

function validarCurriculum(campo) {
    let archivo = campo.value.toLowerCase();
    let error = document.getElementById('error_cv');

    if (archivo == '') {
        campo.classList.remove('inputInvalido');
        error.textContent = '';
        return true;
    }

    if (archivo.indexOf('.pdf') != -1 || archivo.indexOf('.docx') != -1) {
        campo.classList.remove('inputInvalido');
        error.textContent = '';
        return true;
    } else {
        campo.classList.add('inputInvalido');
        error.textContent = '* Solo se permite archivo PDF o DOCX.';
        return false;
    }
}

function validarEmail(campo) {
    let email = campo.value;
    let error = document.getElementById('error_email');

    if (email == '') {
        campo.classList.add('inputInvalido');
        error.textContent = '* El email es obligatorio.';
        return false;
    }

    if (email.indexOf('@') == -1 || email.indexOf('.') == -1) {
        campo.classList.add('inputInvalido');
        error.textContent = '* Formato correcto: usuario@servidor.cl';
        return false;
    }

    campo.classList.remove('inputInvalido');
    error.textContent = '';
    return true;
}

function validarContrasena(campo) {
    let contrasena = campo.value;
    let error = document.getElementById('error_contrasena');
    let tieneMayuscula = false;
    let tieneMinuscula = false;
    let tieneNumero = false;
    let tieneEspecial = false;
    let especiales = ['!', '@', '#', '$', '%', '&', '*', '-', '_', '.', '?'];

    if (contrasena == '') {
        campo.classList.add('inputInvalido');
        error.textContent = '* La contraseña es obligatoria.';
        return false;
    }

    if (contrasena.length < 8 || contrasena.length > 12) {
        campo.classList.add('inputInvalido');
        error.textContent = '* Debe tener entre 8 y 12 caracteres.';
        return false;
    }

    for (let i = 0; i < contrasena.length; i++) {
        let caracter = contrasena[i];

        if (caracter >= 'A' && caracter <= 'Z') {
            tieneMayuscula = true;
        }

        if (caracter >= 'a' && caracter <= 'z') {
            tieneMinuscula = true;
        }

        if (caracter >= '0' && caracter <= '9') {
            tieneNumero = true;
        }

        for (let j = 0; j < especiales.length; j++) {
            if (caracter == especiales[j]) {
                tieneEspecial = true;
            }
        }
    }

    if (tieneMayuscula == true && tieneMinuscula == true && tieneNumero == true && tieneEspecial == true) {
        campo.classList.remove('inputInvalido');
        error.textContent = '';
        return true;
    } else {
        campo.classList.add('inputInvalido');
        error.textContent = '* Debe tener mayúscula, minúscula, número y carácter especial.';
        return false;
    }
}

function validarRepetirContrasena(campoContrasena, campoRepetir) {
    let error = document.getElementById('error_repetir');

    if (campoRepetir.value == '') {
        campoRepetir.classList.add('inputInvalido');
        error.textContent = '* Debe repetir la contraseña.';
        return false;
    }

    if (campoContrasena.value != campoRepetir.value) {
        campoRepetir.classList.add('inputInvalido');
        error.textContent = '* Las contraseñas deben ser iguales.';
        return false;
    }

    campoRepetir.classList.remove('inputInvalido');
    error.textContent = '';
    return true;
}

function limpiarFormulario() {
    document.getElementById('formRegistro').reset();

    document.getElementById('input_nombre').classList.remove('inputInvalido');
    document.getElementById('input_rut').classList.remove('inputInvalido');
    document.getElementById('inputFechaNac').classList.remove('inputInvalido');
    document.getElementById('input_cv').classList.remove('inputInvalido');
    document.getElementById('input_email').classList.remove('inputInvalido');
    document.getElementById('input_contrasena').classList.remove('inputInvalido');
    document.getElementById('input_confirm_contrasena').classList.remove('inputInvalido');

    document.getElementById('error_nombre').textContent = '';
    document.getElementById('error_rut').textContent = '';
    document.getElementById('error_fecha').textContent = '';
    document.getElementById('error_cv').textContent = '';
    document.getElementById('error_email').textContent = '';
    document.getElementById('error_contrasena').textContent = '';
    document.getElementById('error_repetir').textContent = '';

    document.getElementById('mensaje').textContent = '';
}