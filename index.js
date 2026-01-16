const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// rota shared
app.get("/shared/:id/:status", (req, res) => {
    const id = req.params.id;
    const status = req.params.status;

    res.json({
        success: true,
        id: id,
        status: status,
        online: status === "LIVE",
        time: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("API rodando na porta " + PORT);
});
