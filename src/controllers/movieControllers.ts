import {Request, Response} from "express"

// Model
import { MovieModel } from "../models/Movie.js"

// Logger
import Logger from "../../config/logger.js"

export async function creatMovie(req: Request, res: Response) {
    try {
        const data = req.body
        const movie = await MovieModel.create(data)
        return res.status(201).json(movie)
    } catch (error: any) {
        Logger.error(`Erro no sistema: ${error.message}`)
    }
}