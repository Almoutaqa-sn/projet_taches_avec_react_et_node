import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import LoginCard from './components/LoginCard'
import AccueilCard from './components/AccueilCard'
import RegisterCard from './components/RegisterCard'

import './App.css'

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const router = createBrowserRouter([
    { path: "/", element: <LoginCard onLogin={handleLogin} /> },
    { path: "/accueil", element: <AccueilCard user={user} setUser={setUser} /> },
    { path: "/register", element: <RegisterCard /> },
  ]);

  return <RouterProvider router={router} />
}

export default App
