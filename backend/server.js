require("dotenv").config();

const app = require("./src/app");
const { Server } = require("socket.io");
const { createServer } = require("http");
const generateresponse = require("./src/service/ai.service");

const httpServer = createServer(app);
const io = new Server(httpServer);

// Chat history
const historyBox = [];

io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });

    socket.on("message-dog", async (data) => {
        try {
            console.log("User:", data.prompt);

            // User message history me save
            historyBox.push({
                role: "user",
                content: data.prompt,
            });

            // AI se poori history ke saath response lo
            const response = await generateresponse(historyBox);

            console.log("AI:", response);

            // AI response history me save
            historyBox.push({
                role: "assistant",
                content: response,
            });

            // Frontend ko response bhejo
            socket.emit("ai", response);

            console.log(historyBox);

        } catch (err) {
            console.error(err);
        }
    });
});

httpServer.listen(3000, () => {
    console.log("Server running on port 3000");
});