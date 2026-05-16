// =========================================
// IMPORTACIÓN DE LIBRERÍAS
// =========================================
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// =========================================
// CONFIGURACIÓN DE LA APP
// =========================================
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// =========================================
// BASE DE DATOS TEMPORAL
// =========================================
let usuarios = [];

// =========================================
// SERVICIO WEB - REGISTRO
// =========================================
app.post('/registro', (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const existeUsuario = usuarios.find(
        u => u.usuario === usuario
    );

    if (existeUsuario) {
        return res.status(400).json({
            mensaje: 'El usuario ya existe'
        });
    }

    const nuevoUsuario = {
        usuario,
        password
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
        mensaje: 'Usuario registrado correctamente'
    });
});

// =========================================
// SERVICIO WEB - LOGIN
// =========================================
app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario &&
             u.password === password
    );

    if (usuarioEncontrado) {

        res.status(200).json({
            mensaje: 'Autenticación satisfactoria'
        });

    } else {

        res.status(401).json({
            mensaje: 'Error en la autenticación'
        });
    }
});

// =========================================
// INICIAR SERVIDOR
// =========================================
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
