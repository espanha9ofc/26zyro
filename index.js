const express = require("express");

const app = express();

// rota inicial
app.get("/", (req, res) => {
    res.send("API ONLINE - TWO6ZYRO");
});

// rota shared (texto pra todo mundo)
app.get("/shared/:id/:status", (req, res) => {
    res.send("nem vem aqui já é do zyro!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("API rodando");
});
