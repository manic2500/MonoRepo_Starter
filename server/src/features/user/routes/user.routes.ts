import { Router, Request, Response } from "express";
import { User } from "@common/shared-types";

const router = Router();

router.get("/", (req: Request, res: Response) => {
    const users: User[] = [
        { id: "1", name: "Mani", email: "mani@mail.com" },
        { id: "2", name: "Sara", email: "sara@mail.com" }
    ];
    res.json(users);
});

export default router;
