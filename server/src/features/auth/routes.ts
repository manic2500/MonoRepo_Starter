import { Router } from "express";
import { register } from "./controller";


const authRoutes = Router()

authRoutes.post('/register', register)
//authRoutes.post("/login", validateData(LoginSchema), loginHandler);
//router.post('/forgot-password', forgotPassword);
//router.post('/reset-password', resetPassword);

export default authRoutes

