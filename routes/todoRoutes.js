import express from "express";
import {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  updateTodoStatus,
} from "../controller/todoController.js";

const router = express.Router();
/*
router.route("/").get(getAllTodos).post(createTodo);
router.route("/:id").get(getTodoById).put(updateTodo).delete(deleteTodo);
*/
router.get("/", getAllTodos);
router.post("/", createTodo);

router.get("/:id", getTodoById);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);
router.patch("/:id/status", updateTodoStatus);

export default router;
