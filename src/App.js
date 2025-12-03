import React, { useEffect, useState } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Auth from "./components/Auth";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error during logout: ", error);
    }
  };

  return (
    <div className="app">
      <h1>To-Do List</h1>
      {user ? (
        <>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
          <TodoForm />
          <TodoList />
        </>
      ) : (
        <Auth />
      )}
    </div>
  );
}

export default App;

//cd todo-list-app