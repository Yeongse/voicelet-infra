import express from "express";
const app = express();
app.get("/api/health", (request, response) => {
    response.status(200).send("Hello World");
});
app
    .listen(8000, () => {
    console.log("Server running at PORT: 8000");
})
    .on("error", (error) => {
    throw new Error(error.message);
});
//# sourceMappingURL=main.js.map