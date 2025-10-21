const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Ruta: Usuarios
app.get('/api/usuarios', (req, res) => {
  res.json([
    { id: 1, nombre: 'Alexis' },
    { id: 2, nombre: 'David' },
    { id: 3, nombre: 'Carlos' }
  ]);
});

// Ruta: Productos
app.get('/api/productos', (req, res) => {
  res.json([
    { id: 1, nombre: 'Laptop', precio: 1000 },
    { id: 2, nombre: 'Mouse', precio: 25 },
    { id: 3, nombre: 'Teclado', precio: 75 }
  ]);
});

// Ruta: Contacto (recibe datos del formulario)
app.post('/api/contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  console.log('Mensaje recibido:', { nombre, email, mensaje });
  res.json({ exito: true, mensaje: 'Mensaje enviado correctamente' });
});

app.listen(3000, () => {
  console.log('Servidor Express escuchando en http://localhost:3000');
});