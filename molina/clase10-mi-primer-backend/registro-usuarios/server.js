const express = require('express');

const app = express();

app.use(express.json());

// Lista temporal de usuarios
const usuarios = [];

// Página principal del sistema
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Gestión de Usuarios</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
                font-family: Arial, sans-serif;
            }

            body {
                min-height: 100vh;
                background: linear-gradient(135deg, #080d27, #142b59, #421c70);
                color: white;
                padding: 30px 15px;
            }

            .contenedor {
                max-width: 1100px;
                margin: auto;
            }

            header {
                text-align: center;
                padding: 35px 15px;
                margin-bottom: 30px;
            }

            header h1 {
                font-size: 35px;
                margin-bottom: 12px;
            }

            header h1 span {
                color: #65d9ff;
            }

            header p {
                color: #cbd5ef;
                font-size: 16px;
            }

            .tarjetas {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 25px;
            }

            .tarjeta {
                background: rgba(255,255,255,0.09);
                border: 1px solid rgba(255,255,255,0.17);
                border-radius: 18px;
                padding: 28px;
                box-shadow: 0 12px 35px rgba(0,0,0,0.25);
                backdrop-filter: blur(12px);
            }

            .tarjeta h2 {
                margin-bottom: 22px;
                color: #65d9ff;
                font-size: 21px;
            }

            label {
                display: block;
                margin-bottom: 8px;
                color: #dce5ff;
                font-size: 14px;
            }

            input {
                width: 100%;
                padding: 14px;
                margin-bottom: 18px;
                border: 1px solid rgba(255,255,255,0.2);
                border-radius: 9px;
                background: rgba(255,255,255,0.1);
                color: white;
                outline: none;
            }

            input::placeholder {
                color: #b7c3df;
            }

            input:focus {
                border-color: #65d9ff;
            }

            button {
                border: none;
                border-radius: 9px;
                padding: 13px 20px;
                color: white;
                background: linear-gradient(90deg, #168bff, #8b45ed);
                cursor: pointer;
                font-weight: bold;
                transition: 0.3s;
            }

            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(60,150,255,0.35);
            }

            .boton-completo {
                width: 100%;
            }

            .estadistica {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                padding: 15px;
                background: rgba(255,255,255,0.07);
                border-radius: 10px;
            }

            .numero {
                font-size: 25px;
                font-weight: bold;
                color: #65d9ff;
            }

            .tabla-contenedor {
                overflow-x: auto;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                min-width: 300px;
            }

            th, td {
                padding: 14px 10px;
                text-align: left;
                border-bottom: 1px solid rgba(255,255,255,0.12);
            }

            th {
                color: #65d9ff;
                font-size: 14px;
            }

            td {
                color: #e2e9fa;
                font-size: 14px;
            }

            .mensaje {
                margin-top: 15px;
                padding: 12px;
                border-radius: 8px;
                display: none;
                font-size: 14px;
            }

            .exito {
                display: block;
                background: rgba(25,190,120,0.18);
                color: #7df5b7;
            }

            .error {
                display: block;
                background: rgba(255,70,90,0.18);
                color: #ff9da9;
            }

            .vacio {
                text-align: center;
                padding: 25px;
                color: #b7c3df;
            }

            footer {
                text-align: center;
                padding: 35px 10px 10px;
                color: #aab9dc;
                font-size: 13px;
            }

            @media (max-width: 600px) {
                header h1 {
                    font-size: 27px;
                }

                .tarjeta {
                    padding: 20px;
                }
            }
        </style>
    </head>

    <body>

        <div class="contenedor">

            <header>
                <h1>Gestión de <span>Usuarios</span></h1>
                <p>Bienvenido al sistema de registro y administración de usuarios.</p>
            </header>

            <div class="tarjetas">

                <section class="tarjeta">

                    <h2>Registrar nuevo usuario</h2>

                    <form id="formulario">

                        <label for="nombre">Nombre completo</label>

                        <input
                            type="text"
                            id="nombre"
                            placeholder="Ingrese el nombre"
                            required
                        >

                        <label for="correo">Correo electrónico</label>

                        <input
                            type="email"
                            id="correo"
                            placeholder="Ingrese el correo"
                            required
                        >

                        <button type="submit" class="boton-completo">
                            Registrar usuario
                        </button>

                    </form>

                    <div id="mensaje" class="mensaje"></div>

                </section>

                <section class="tarjeta">

                    <h2>Usuarios registrados</h2>

                    <div class="estadistica">
                        <span>Total de usuarios</span>
                        <span class="numero" id="total">0</span>
                    </div>

                    <button id="actualizar" class="boton-completo">
                        Actualizar lista
                    </button>

                    <br><br>

                    <div class="tabla-contenedor">

                        <table>

                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Correo</th>
                                </tr>
                            </thead>

                            <tbody id="listaUsuarios">
                                <tr>
                                    <td colspan="2" class="vacio">
                                        Cargando usuarios...
                                    </td>
                                </tr>
                            </tbody>

                        </table>

                    </div>

                </section>

            </div>

            <footer>
                Sistema desarrollado con Node.js y Express
            </footer>

        </div>

        <script>

            const formulario = document.getElementById('formulario');
            const mensaje = document.getElementById('mensaje');
            const lista = document.getElementById('listaUsuarios');
            const total = document.getElementById('total');

            // Consultar usuarios registrados
            async function cargarUsuarios() {

                try {

                    const respuesta = await fetch('/usuarios');
                    const datos = await respuesta.json();

                    lista.innerHTML = '';

                    total.textContent = datos.total;

                    if (datos.usuarios.length === 0) {

                        const fila = document.createElement('tr');
                        const celda = document.createElement('td');

                        celda.colSpan = 2;
                        celda.className = 'vacio';
                        celda.textContent = 'Todavía no hay usuarios registrados';

                        fila.appendChild(celda);
                        lista.appendChild(fila);

                        return;
                    }

                    datos.usuarios.forEach(function(usuario) {

                        const fila = document.createElement('tr');

                        const nombre = document.createElement('td');
                        const correo = document.createElement('td');

                        nombre.textContent = usuario.nombre;
                        correo.textContent = usuario.correo;

                        fila.appendChild(nombre);
                        fila.appendChild(correo);

                        lista.appendChild(fila);

                    });

                } catch (error) {

                    mostrarMensaje('No se pudo cargar la lista de usuarios', 'error');

                }

            }

            // Registrar nuevo usuario
            formulario.addEventListener('submit', async function(evento) {

                evento.preventDefault();

                const usuario = {
                    nombre: document.getElementById('nombre').value.trim(),
                    correo: document.getElementById('correo').value.trim()
                };

                try {

                    const respuesta = await fetch('/usuarios', {

                        method: 'POST',

                        headers: {
                            'Content-Type': 'application/json'
                        },

                        body: JSON.stringify(usuario)

                    });

                    const datos = await respuesta.json();

                    if (!respuesta.ok) {

                        mostrarMensaje(datos.mensaje, 'error');
                        return;

                    }

                    mostrarMensaje(datos.mensaje, 'exito');

                    formulario.reset();

                    cargarUsuarios();

                } catch (error) {

                    mostrarMensaje('Error al conectar con el servidor', 'error');

                }

            });

            // Mostrar mensajes
            function mostrarMensaje(texto, tipo) {

                mensaje.textContent = texto;
                mensaje.className = 'mensaje ' + tipo;

            }

            // Actualizar lista
            document.getElementById('actualizar').addEventListener('click', function() {

                cargarUsuarios();

            });

            // Cargar usuarios al abrir la página
            cargarUsuarios();

        </script>

    </body>
    </html>
    `);
});

// Consultar lista de usuarios
app.get('/usuarios', (req, res) => {

    res.status(200).json({

        estado: 'exitoso',
        mensaje: 'Lista de usuarios obtenida correctamente',
        total: usuarios.length,
        usuarios: usuarios

    });

});

// Registrar usuarios con validaciones
app.post('/usuarios', (req, res) => {

    const usuario = req.body;

    if (!usuario.nombre || !usuario.correo) {

        return res.status(400).json({

            estado: 'error',
            mensaje: 'El nombre y el correo son obligatorios'

        });

    }

    const nombre = usuario.nombre.trim();
    const correo = usuario.correo.trim();

    if (!nombre || !correo) {

        return res.status(400).json({

            estado: 'error',
            mensaje: 'El nombre y el correo no pueden estar vacíos'

        });

    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {

        return res.status(400).json({

            estado: 'error',
            mensaje: 'Ingrese un correo electrónico válido'

        });

    }

    const nuevoUsuario = {
        nombre: nombre,
        correo: correo
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({

        estado: 'exitoso',
        mensaje: 'Usuario registrado correctamente',
        usuario: nuevoUsuario

    });

});

// Puerto del servidor
const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Servidor funcionando en http://localhost:${PORT}`);

});

/*
CAMBIOS REALIZADOS:

1. Se creó una interfaz moderna para gestionar usuarios.
2. Se agregó un formulario para registrar usuarios.
3. Se incorporó una tabla para consultar los registros.
4. Se mejoraron las validaciones del nombre y correo.
5. Se implementó la actualización automática de la lista.
*/