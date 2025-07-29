export class PageWebSocket {
  constructor(url, onMessage) {
    this.socket = new WebSocket(url);
    this.socket.onmessage = (event) => onMessage(JSON.parse(event.data));
  }

  close() {
    this.socket.close();
  }
}