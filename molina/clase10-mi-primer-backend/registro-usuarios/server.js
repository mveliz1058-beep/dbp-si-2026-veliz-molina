const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Bienvenido al sistema de Registro de Usuarios');
});

app.get('/usuarios', (req, res) => {
    res.json({
        mensaje: 'Lista de usuarios',
        usuarios: []
    });
});

app.post('/usuarios', (req, res) => {
    const usuario = req.body;

    res.json({
        mensaje: 'Usuario registrado correctamente',
        usuario: usuario
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});