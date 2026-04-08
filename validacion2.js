document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formRegistro2");

    
    const telefonos = formulario.querySelectorAll("input[type='tel']");

    telefonos.forEach(tel => {
        tel.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9]/g, "");
        });
    });

    
    function mostrarMensaje(texto, tipo) {
        const mensaje = document.getElementById("mensaje");

        mensaje.textContent = texto;
        mensaje.className = "mensaje mostrar " + tipo;

        setTimeout(() => {
            mensaje.classList.remove("mostrar");
        }, 3000);
    }

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        let valido = true;
        let primerError = null;

        // Reset estilos
        const inputs = formulario.querySelectorAll("input, textarea");
        inputs.forEach(input => {
            input.style.border = "1px solid #ccc";
        });

        const requeridos = formulario.querySelectorAll("input[required], textarea[required]");

        requeridos.forEach(campo => {
            if (!campo.value.trim()) {
                campo.style.border = "2px solid red";
                valido = false;

                if (!primerError) primerError = campo;
            }
        });

        
        requeridos.forEach(campo => {
            if (campo.pattern) {
                const regex = new RegExp("^" + campo.pattern + "$");

                if (!regex.test(campo.value)) {
                    campo.style.border = "2px solid red";
                    valido = false;

                    if (!primerError) primerError = campo;
                }
            }
        });

        
        const email = formulario.querySelector("input[type='email']");
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !regexEmail.test(email.value)) {
            email.style.border = "2px solid red";
            valido = false;

            if (!primerError) primerError = email;
        }

        const checkboxes = formulario.querySelectorAll(".checkbox-group input[type='checkbox']");
        let algunoMarcado = false;

        checkboxes.forEach(c => {
            if (c.checked) algunoMarcado = true;
        });

        if (!algunoMarcado) {
            checkboxes.forEach(c => {
                c.parentElement.style.color = "red";
            });
        }


        if (!valido) {
            primerError.focus();
            mostrarMensaje("Completatodos los campos", "error");
        } else {
            mostrarMensaje("Formulario enviado", "exito");

            setTimeout(() => {
                formulario.submit();
            }, 1000);
        }
    });

});