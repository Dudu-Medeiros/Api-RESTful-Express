import {Router, Request, Response} from "express"
import { creatMovie } from "./controllers/movieControllers.js";

const router = Router()

export default router.get("/test", (req: Request, res: Response) => {
    res.status(200).send("API Working!");
}).post("/Movie", creatMovie)