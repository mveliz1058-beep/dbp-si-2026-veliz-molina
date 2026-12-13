const express = require('express');

const app = express();

app.use(express.json());

// Ruta principal del sistema
app.get('/', (req, res) => {
    res.send('Bienvenido al sistema de Registro de Usuarios');
});

// Consultar lista de usuarios
app.get('/usuarios', (req, res) => {
    res.json({
        mensaje: 'Lista de usuarios',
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
CODIGO INICIAL:
Se creó un servidor básico utilizando Node.js
y Express, con una ruta principal y dos
endpoints para consultar y registrar usuarios.
*/