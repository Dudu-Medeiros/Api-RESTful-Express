import {Request, Response} from "express"

// Model
import { MovieModel } from "../models/Movie.js"

// Logger
import Logger from "../../config/logger.js"

export async function creatMovie(req: Request, res: Response) {
    return res.status(200).send("API Working")
}