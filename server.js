import dotenv from "dotenv";
import express from 'express'
import authRouter from './src/router/auth.router.js';
import connectDb from "./src/db/index.js";

dotenv.config("./env");

const app = express();

app.use(express.json());


const port = process.env.PORT || 8081


connectDb()
app.listen(port, () => {
    console.log("server running on port: ", port)
})


// app.post("/login", (req, res) => {
//     console.log("login")
// })
// app.post("/logout", (req, res) => {
//     console.log("logout")
// })

app.use("/api/v1/auth", authRouter);



// thallaaravindreddy123_db_user
// 7MCActWpcHEbggVz