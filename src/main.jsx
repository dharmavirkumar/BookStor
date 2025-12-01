import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Error from './components/Error.jsx'
import Booklist from './components/Booklist.jsx'
import Bookdetails from './components/Bookdetails.jsx'
import Demo from './components/Demo.jsx'

//create routing configuration

const appRouter=createBrowserRouter([
  {
    path: "/",  //default path
    element:<App/>,
    errorElement: <Error/>,
    children:[
  {path:"/",
    element:<Booklist/>
  },
  {
    path:"/about",
    element:<About/>,
  },
  {
    path:"/contact",
    element:<Contact/>,
  },
  {
    path:"/book/:id",
    element:<Bookdetails/>,
  },
  {
    path:"/demo",
    element:<Demo/>,
  }
],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}/>
  </StrictMode>,
)
