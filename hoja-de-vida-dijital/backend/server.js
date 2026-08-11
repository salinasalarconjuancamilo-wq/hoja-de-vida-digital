const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Tu usuario de MySQL
  password: '', // Tu contraseña (si no tienes, déjalo vacío)
  database: 'hoja de vida' // NOMBRE DE TU BASE DE DATOS
});

// Verificar conexión
db.connect((err) => {
  if (err) {
    console.error(' Error conectando a MySQL:', err);
    return;
  }
  console.log(' Conectado a MySQL correctamente');
});

// Ruta para recibir datos del formulario
app.post('/api/contacto', (req, res) => {
  const { nombre, correo, servicios, info_request } = req.body;

  const sql = 'INSERT INTO contacto (nombre, correo, servicios, info_request) VALUES (?, ?, ?, ?)';
  const valores = [nombre, correo, servicios, info_request];

  db.query(sql, valores, (err, resultado) => {
    if (err) {
      console.error(' Error guardando:', err);
      return res.status(500).json({ mensaje: 'Error al guardar los datos' });
    }
    res.json({ mensaje: ' Formulario enviado correctamente', id: resultado.insertId });
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});