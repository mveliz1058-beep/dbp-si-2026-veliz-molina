const express = require('express');

const app = express();

// Configuración para recibir datos JSON
app.use(express.json());

// Ruta principal del sistema
app.get('/', (req, res) => {
    res.send('Bienvenido al sistema de Registro de Usuarios');
});

// Consultar lista de usuarios
app.get('/usuarios', (req, res) => {
    res.status(200).json({
        estado: 'exitoso',
        mensaje: 'Lista de usuarios obtenida correctamente',
        total: 0,
        usuarios: []
    });
});

// Registrar usuarios con validaciones
app.post('/usuarios', (req, res) => {
    const usuario = req.body;

    // Validar que el nombre y el correo sean obligatorios
    if (!usuario.nombre || !usuario.correo) {
        return res.status(400).json({
            estado: 'error',
            mensaje: 'El nombre y el correo son obligatorios'
        });
    }

    res.status(201).json({
        estado: 'exitoso',
        mensaje: 'Usuario registrado correctamente',
        usuario: usuario
    });
});

// Puerto del servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});

/*
TERCER CAMBIO:
Se agregaron validaciones al registro de usuarios
para comprobar que el nombre y el correo
sean obligatorios.

Se incorporó el código HTTP 400 para indicar
datos incorrectos y HTTP 201 para confirmar
un registro exitoso.
*/