 // Referencias a elementos del DOM
        const loginForm = document.getElementById('loginForm');
        const loginBtn = document.getElementById('loginBtn');
        const mensaje = document.getElementById('mensaje');
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');

        // Función para mostrar/ocultar contraseña
        togglePassword.addEventListener('click', function() {
            // Cambiar el tipo de input entre 'password' y 'text'
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                togglePassword.textContent = '';
            } else {
                passwordInput.type = 'password';
                togglePassword.textContent = '';
            }
        });

        // Función para mostrar mensajes
        function mostrarMensaje(texto, tipo) {
            mensaje.textContent = texto;
            mensaje.className = tipo + ' show';
            
            // Ocultar mensaje después de 3 segundos
            setTimeout(() => {
                mensaje.classList.remove('show');
            }, 3000);
        }

        // Manejar el envío del formulario
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir el envío tradicional del formulario
            
            // Obtener los valores de los inputs
            const usuario = document.getElementById('usuario').value;
            const password = document.getElementById('password').value;

            // Deshabilitar el botón mientras procesa
            loginBtn.disabled = true;
            loginBtn.textContent = 'Verificando...';

            // Simular un pequeño delay (como si consultara un servidor)
            setTimeout(() => {
                // Validar las credenciales
                if (usuario === 'admin' && password === '1234') {
                    // Login exitoso
                    mostrarMensaje('✓ Login exitoso! Redirigiendo...', 'success');
                    
                    // Aquí normalmente redirigirías a otra página
                    setTimeout(() => {
                        alert('¡Bienvenido! En una aplicación real, aquí te redirigirías al dashboard.');
                        // window.location.href = 'dashboard.html';
                    }, 1500);
                    
                } else {
                    // Login fallido
                    mostrarMensaje('✗ Usuario o contraseña incorrectos', 'error');
                    
                    // Reactivar el botón
                    loginBtn.disabled = false;
                    loginBtn.textContent = 'Iniciar Sesión';
                }
            }, 800);
        });

        // Prevenir el enlace de "olvidaste tu contraseña" por ahora
        document.querySelector('.forgot-password').addEventListener('click', function(e) {
            e.preventDefault();
            alert('Funcionalidad de recuperación de contraseña no implementada en este demo');
        });