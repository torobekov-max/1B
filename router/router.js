import { Router } from "express";
import PostControllers from "../controllers/PostControllers.js";

const router = Router()

router.post("/tasks", PostControllers.create)
router.get("/tasks/search", PostControllers.search)
router.get("/tasks", PostControllers.getAll)
router.get("/tasks/:id", PostControllers.getOne)
router.put("/tasks/:id", PostControllers.update)
router.delete("/tasks/:id", PostControllers.delete)

export default router



// {
//     "title":"Qwerty",
//     "description":"Rey",
//     "status":"todo",
//     "createdAt":"11.11.2026"
// }