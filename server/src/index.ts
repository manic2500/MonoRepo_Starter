import express, { Request, Response } from "express";
import cors from 'cors'
import { User } from "@common/shared-types"; // ✅ from your shared package
import userRoutes from "./features/user/routes/user.routes";

import dotenv from "dotenv";
dotenv.config();


const app = express();
const PORT = process.env.PORT || 3001;

// CORS
app.use(cors())

// Middleware
app.use(express.json());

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



app.use("/users", userRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
