const express = require("express");
const cors = require("cors");

const app = express(); // Initialize app first

app.use(cors());
app.use(express.json());

const mainRouter = require("./routes/index");

app.use("/api/v1", mainRouter);

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

// app.use("/api/v2",)

// /api/v1/user/signup
// /api/v1/user/signin
// /api/v1/user/changepassword ...

// /api/v1/account/transferMoney
// /api/v1/account/balance
