import {Router, Request, Response} from "express"
import { creatMovie, findMovieById, getAllMovies, removeMovie } from "./controllers/movieControllers.js";

// Validations
import { validate } from "./middleware/handleValidation.js"; 
import { movieCreateValidation } from "./middleware/movieValidation.js";

const router = Router()

export default router.get("/test", (req: Request, res: Response) => {
    res.status(200).send("API Working!");
})
.post("/Movie", movieCreateValidation, validate, creatMovie)
.get("/Movie/:id", findMovieById)
.get("/movie", getAllMovies)
.delete("/movie/:id", removeMovie)