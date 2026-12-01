import mongoose from "mongoose"
import config from "config"

// Logger
import Logger from "./logger.js"

async function connect() {
    const dbUri = config.get<string>("dbUri")

    try {

        await mongoose.connect(dbUri)
        Logger.info("Conectou ao banco de dados!")

    } catch(e) {
        Logger.info("Não foi possível conectar!")
        Logger.info(`Erro: ${e}`)
        process.exit(1)
    }
}

export default connect