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

// Registrar usuarios
app.post('/usuarios', (req, res) => {
    const usuario = req.body;

    res.json({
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
SEGUNDO CAMBIO:
Se mejoró la respuesta del endpoint GET /usuarios.
Se agregó el estado HTTP 200, un mensaje
de confirmación y el total de usuarios.
Esto permite presentar una respuesta más
organizada al consultar la información.
*/