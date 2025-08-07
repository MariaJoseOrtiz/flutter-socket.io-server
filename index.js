const express = require('express');
const path = require('path');
require('dotenv').config();

const port = process.env.PORT || 3000;

// App de Express
const app = express();

// Path público
const publicPath = path.resolve(__dirname, 'public');
app.use(express.static(publicPath));

// Crear servidor HTTP con Express
const server = require('http').createServer(app);

// Crear instancia de Socket.io
const io = require('socket.io')(server);

// Exportar io para usarlo en otros archivos
module.exports.io = io;

// Importar configuración de sockets (después de crear io)
require('./sockets/socket');

// Iniciar servidor
server.listen(port, (err) => {
  if (err) throw new Error(err);
  console.log(`Server is running on port ${port}`);
});
