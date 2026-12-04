import express from "express";
import { renderHome, about } from "./home.controller.js"; //⭐

const HomeRouter = express.Router();

// Enrutamos
// GET '/'
// GET '/home'
// GET '/index
HomeRouter.get(['/', '/home', '/index'], renderHome);

// GET '/about' - Muestra la página de información
HomeRouter.get("/about", about);

export default HomeRouter;