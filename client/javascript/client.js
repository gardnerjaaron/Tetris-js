// import { error } from "console";
import {setupInput} from './input.js'

const url = "ws://localhost:8080";
const socket = new WebSocket(url);
//test button
const button = document.getElementById("test_button");
button.addEventListener("click",() => {
    console.log("button clicked client side");
  //sever send message
    socket.send("button clicked sent to sever");
}) 

//websocket functions
socket.addEventListener("open", (event) => {
    socket.send(JSON.stringify({gameType : 'basegame'}));
    setupInput(socket);
});

socket.addEventListener("message", (event) => {
    console.log("Message from server ", event.data);

});

socket.addEventListener("error", (event) => {
    console.log("Message from server ", error);
});

socket.addEventListener("close", (event) => {
    socket.send("message closed from server");
});

