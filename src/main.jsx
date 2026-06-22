import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from './homePage/homepage.jsx';
import { Articles } from "./homePage/articles";
import { Hero } from "./homePage/hero";
import { ErrorPage } from './notFoundPage/notFound.jsx';
import {ShopPage} from "./shopPage/shopPage.jsx"
import "./main.css"


const articles = [{
    imageSrc:"img/article1.png",
    description:"Our passionate team painstakingly plays, reviews, and selects every title, from obscure indie masterpieces to blockbuster hits. We travel to gaming expos and scout online communities to curate a collection you won't find anywhere else. Every month, we feature a unique selection that challenges and delights, ensuring your next great adventure is always within reach."
},
{
    imageSrc:"img/article2.png",
    description:"When you order, our state-of-the-art fulfillment center springs into action. We understand the anticipation, so we've optimized our process for instant digital delivery and lightning-fast physical shipping. Whether you choose a retro cartridge or the latest release, your game is picked, packed with care, and shipped to your door or inbox with priority, so you can start playing sooner."
},
{
    imageSrc:"img/article3.png",
    description:"POURIGAME is more than just a place to buy games. It's a vibrant community where you can meet fellow players, attend tournament nights, trade stories, and get expert advice. Join us for weekly events, share your latest achievements, and discover new gaming buddies. We foster an inclusive space for all who love games, making every visit a quest of its own."
}
]

const router = createBrowserRouter(
[  {
  path:"/",
  element:<HomePage/>,
  errorElement:<ErrorPage/>,
  children:[
    {index:true , element: <>
    <Hero/>
        <Articles listOfArticles={articles}/>
        </>},
    {path:"shop",
    element:<ShopPage/>
  },  
    {path:"cart",
    element:<h1>bye</h1>}]
  }])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
