import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from './homePage/homepage.jsx';
import "./main.css"


const router = createBrowserRouter(
[  {
  path:"/",
  element:<HomePage/>,
  children:[
    {path:"shop",
    element:<h2>HI babhe</h2>},  
    {path:"cart",
    element:<h1>bye</h1>}]
  }])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
