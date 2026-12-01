// ENV variables
import "dotenv/config";

import express from "express"
import config from "config"

const app = express()

// JSON middleware
app.use(express.json())

// DB
import db from "../config/db.js"

// Routes
import router from "../config/router.js"

// Logger
import Logger from "../config/logger.js";

// Middlewares
import morganMiddleware from "./middleware/morganMiddleware.js";


app.use("/api/", router)

app.use(morganMiddleware)

// app port
const port = config.get<number>("port")

app.listen(3000, async() => {

    await db()

    Logger.info(`Aplicação está funcionando na porta: ${port}`)
})

