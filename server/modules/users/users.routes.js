import express from "express";

// Importando los controladores de usuarios
import { getUsers, login, logout, register } from "./users.controller.js";

// Importando el Router de express para 
// poder establecer las rutas
const UsersRouter = express.Router();

// Definiendo las rutas para los usuarios

// GET '/user/login' - Ruta para el login de usuarios
UsersRouter.get("/login", login);

// GET '/user/logout' - Ruta para el logout de usuarios
UsersRouter.get("/logout", logout);

// GET '/user/register' - Ruta para el registro de usuarios
UsersRouter.get("/register", register);

// GET '/user' - Ruta para obtener todos los usuarios
UsersRouter.get("/", getUsers);

// Exportando el router de usuarios
export default UsersRouter;