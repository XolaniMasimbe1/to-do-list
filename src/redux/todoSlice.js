import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore";

// Async thunks
export const loadTodos = createAsyncThunk("todos/loadTodos", async () => {
  const querySnapshot = await getDocs(collection(db, "todos"));
  const tasks = [];
  querySnapshot.forEach((doc) => {
    tasks.push({ id: doc.id, ...doc.data() });
  });
  return tasks;
});

export const createTodo = createAsyncThunk("todos/createTodo", async (task) => {
  const docRef = await addDoc(collection(db, "todos"), {
    title: task.title,
    completed: false,
    createdAt: new Date(),
    dueDate: task.dueDate, // Save dueDate
  });
  return { id: docRef.id, ...task };
});

export const toggleTodo = createAsyncThunk("todos/toggleTodo", async ({ id, completed }) => {
  const taskRef = doc(db, "todos", id);
  await updateDoc(taskRef, {
    completed: !completed,
  });
  return { id, completed: !completed };
});

export const removeTodo = createAsyncThunk("todos/removeTodo", async (id) => {
  await deleteDoc(doc(db, "todos", id));
  return id;
});

export const updateTodo = createAsyncThunk("todos/updateTodo", async ({ id, title, dueDate }) => {
  const taskRef = doc(db, "todos", id);
  await updateDoc(taskRef, {
    title: title,
    dueDate: dueDate,
  });
  return { id, title, dueDate };
});

// Slice
const todoSlice = createSlice({
  name: "todos",
  initialState: {
    todos: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.fulfilled, (state, action) => {
        state.todos = action.payload;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const todo = state.todos.find((todo) => todo.id === action.payload.id);
        if (todo) {
          todo.completed = action.payload.completed;
        }
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        const todo = state.todos.find((todo) => todo.id === action.payload.id);
        if (todo) {
          todo.title = action.payload.title;
          todo.dueDate = action.payload.dueDate;
        }
      });
  },
});

export default todoSlice.reducer;