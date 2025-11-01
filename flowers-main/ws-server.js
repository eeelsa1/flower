const WebSocket = require("ws");

// 創建 WebSocket 伺服器
const wss = new WebSocket.Server({ port: 8080 });

let clients = []; // 儲存所有連接的客戶端

wss.on("connection", (ws) => {
  console.log("Client connected");
  clients.push(ws); // 將新的客戶端加入陣列
  console.log(`Current number of clients: ${clients.length}`); // 顯示當前的客戶端數量

  // 當從客戶端收到消息時執行
  ws.on("message", (message) => {
    console.log("received: %s", message);

    // 發送給所有連接的客戶端
    clients.forEach((client, index) => {
      console.log(`Checking client ${index}, readyState: ${client.readyState}`);
      const messageStr = Buffer.isBuffer(message)
        ? message.toString()
        : message;
      // client.send(message);
      if (client.readyState === WebSocket.OPEN) {
        console.log(messageStr);
        console.log("Sending message to client");
        if (message == "next") {
          client.send("next");
          console.log("Switching to next page");
        } else if (message == "previous") {
          client.send("previous");
          console.log("Switching to previous page");
        }
      } else {
        console.error(`Client ${index} is not open, unable to send message.`);
      }
    });
  });

  ws.on("close", () => {
    console.log("Client disconnected");
    // 客戶端斷開後，從客戶端列表中移除
    clients = clients.filter((client) => client !== ws);
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err);
  });
});
