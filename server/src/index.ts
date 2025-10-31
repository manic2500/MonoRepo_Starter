import express, { Request, Response } from "express";
import cors from 'cors'
import { User } from "@common/shared-types"; // ✅ from your shared package
//import userRoutes from "./features/user/routes/user.routes";

import dotenv from "dotenv";
/* import { PrismaClient } from "./db/prisma/client";
import { UsersRepository } from "./features/users/repository";
import { UsersService } from "./features/users/service";
import { initAuthController } from "./features/auth/controller"; */
import authRoutes from "./features/auth/routes";
import { PrismaClient } from "./db/prisma/client";

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3001;

// CORS
app.use(cors())

// Middleware
app.use(express.json());

const prisma = new PrismaClient();

// manual DI
/*const usersRepository = new UsersRepository(prisma);
const usersService = new UsersService(usersRepository);
initAuthController(usersService); */

// Example route
app.get("/", (req: Request, res: Response) => {
    const user: User = {
        id: "1",
        name: "Mani",
        email: "mani@mail.com"
    };

    res.json({
        message: "Server is running 🚀",
        user
    });
});



app.use("/auth", authRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
