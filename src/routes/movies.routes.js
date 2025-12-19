import { Router } from "express";
import { Getmovies } from "../controllers/movie.controllers.js";

const movieRoute = Router();


movieRoute.get('/api/movie', Getmovies)

export default movieRoute;