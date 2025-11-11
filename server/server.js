import express from 'express';
import { createServer  } from 'http';
import { WebSocketServer } from 'ws';
import {createplayerid, creategameid} from './utils/utils' 

const app = express();
const server = createServer(app);
app.use(express.static('../client'));
const socketServer = new WebSocketServer({server});

//game state storage
const gameids = new Map();// instances to the games 
const players = new Map();// map instances to the players websocket (playerid,gameid)


socketServer.on('connection', function connection(ws) {
    console.log('Client connected');
    const player = createplayerid();
    players.set(ws,{player,gameId : null});

    ws.on('message', function incoming(message) {
        //for debugging jsut print the messages from client to terminal 
        console.log('Received: %s', message);
        ws.send(`${message}`);
        // if  the button is clicked let make that the create game button for now create a gameid in the gameid map the send back to client 
        ws.send()

    });

    ws.on('close', function () {
        console.log('Client disconnected');
    });

    ws.on('error', function(){
        console.log('Client disconnected');
    });

});

server.listen(8080, () => {
    console.log(`Server running on http://localhost:8080`);
});