import DB_URL from "../config/TodoListConfig.js";

export const GetAllTasks = () => {
  return DB_URL.get("/all");
};

export const CraeteTask = (task) => {
  return DB_URL.post("/create", { name: task });
};

export const DeleteTask = (task) => {
  return DB_URL.delete("/delete", { data: { name: task } });
};

export const EditTask = (task, newtask) => {
  return DB_URL.patch("/edit", { name: task, newname: newtask });
};
