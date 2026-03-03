import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import NoteApp from './pages/NoteApp'
import ArchivePage from './pages/ArchivePage'
import TrashPage from './pages/TrashPage'
import Login from './components/Login'
import { Link } from 'react-router'
import Register from './components/Register'
import Home from './components/Home'



const App = () => {
  const rounter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
      
        {
          path: "/register",
          element: <Register />
        },
        {
          path: "/login",
          element: <Login />
        },
      
    
    {
      path: "/note",
      element: <NoteApp />,
     
    }


  ])
   
  return (
    <RouterProvider router={rounter} />
  )
}

export default App;