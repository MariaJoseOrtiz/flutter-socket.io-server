const { io } = require('../index');

io.on('connection', (client) => {
  console.log('New client connected');

  client.on('disconnect', () => {
    console.log('Client disconnected');
  });

  client.on('mensaje', (data) => {
    console.log('Mensaje recibido:', data);
    io.emit('mensaje', { admin: 'Nuevo mensaje' });
  });
});
