import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 3001 });

wss.on('connection', (socket) => {
  socket.on('message', (msg) => {
    socket.send(JSON.stringify({ type: 'ack', payload: msg.toString() }));
  });
});

console.log('WebSocket server running on :3001');
