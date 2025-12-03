// src/services/firestore.js
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore";

// Add a new task
export const addTask = async (task) => {
  try {
    const docRef = await addDoc(collection(db, "todos"), {
      title: task.title,
      completed: false,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding task: ", error);
  }
};

// Fetch all tasks
export const fetchTasks = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "todos"));
    const tasks = [];
    querySnapshot.forEach((doc) => {
      tasks.push({ id: doc.id, ...doc.data() });
    });
    return tasks;
  } catch (error) {
    console.error("Error fetching tasks: ", error);
  }
};

// Update a task
export const updateTask = async (id, completed) => {
  try {
    const taskRef = doc(db, "todos", id);
    await updateDoc(taskRef, {
      completed: !completed,
    });
  } catch (error) {
    console.error("Error updating task: ", error);
  }
};

// Delete a task
export const deleteTask = async (id) => {
  try {
    await deleteDoc(doc(db, "todos", id));
  } catch (error) {
    console.error("Error deleting task: ", error);
  }
};