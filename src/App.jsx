import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import NoteApp from './pages/NoteApp'
import ArchivePage from './pages/ArchivePage'
import TrashPage from './pages/TrashPage'
import Login from './components/Login'
import { Link } from 'react-router'



const App = () => {
  const rounter = createBrowserRouter([
    {
      path: "",
      element: <Login />
    },
    {
     
     path: "Note",
     element: <NoteApp />
        }
      
      ])
   
  return (
    <RouterProvider router={rounter} />
  )
}

export default App;