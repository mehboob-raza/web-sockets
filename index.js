import { WebSocket } from "ws";
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 })

// readyStates 
// 0 : connecting 
// 1 : Open (the only state where you can safely .send())
// 2: closing 
// 3 : closed 


//   connection event 
wss.on("connection", (socket, req) => {
    const ip = req.socket.remoteAddress;

    socket.on('message', (rawData) => {
        const message = rawData.toString()
        console.log({ rawData });
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) client.send(`Server Broadcast ${message} `)
        })
    });

    socket.on('error', (err) => {
        console.error(`Error : ${err.message} : ${ip} `)
    })

    socket.on('close', () => {
        console.log('Cleint Disconneted');

    })

})



console.log('WebSocket server is live on Port ws://localhost:8080');


