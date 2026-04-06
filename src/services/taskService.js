import API from "./api.js";

export const fetchTasks = async () => {
  const res = await fetch(`${API}/tasks`);
  return res.json();
};

export const createTask = async (title) => {
  return fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });
};

export const updateTask = async (id, status) => {
  return fetch(`${API}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ status })
  });
};

export const deleteTask = async (id) => {
  return fetch(`${API}/tasks/${id}`, {
    method: "DELETE"
  });
};