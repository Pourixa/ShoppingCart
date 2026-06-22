import { Header } from "../mutual/header";
import { Outlet } from "react-router";
import {Footer} from "../mutual/footer"
import { useState } from "react";


function HomePage()
{
    const [cart,setCart] = useState([])
    
    return <>
        <Header cart={cart}/>
        <Outlet context={[cart,setCart]}/>
        <Footer/>
    </>
}

export {HomePage}