import { Header } from "../mutual/header";
import { Outlet } from "react-router";
import {Footer} from "../mutual/footer"
import { useState } from "react";
import {Cart} from "../cart/cart"

function HomePage()
{
    const [cart,setCart] = useState([])
    const [isCartOpen, setCartOpen] = useState(false)   
    const [games,setGames] = useState([])
    return <>
        <Cart setIsCartOpen={setCartOpen} setGame={setGames} games={games} cart={cart} setCart={setCart} className={isCartOpen ? "openCart" : "closeCart"}/>
        <div style={{pointerEvents:isCartOpen ? "none" : "auto"}} className={isCartOpen ? "blured" : ""}>
            <Header cart={cart} isCartOpen={isCartOpen} setCartOpen = {setCartOpen} setGame={setGames}/>
            <Outlet context={[cart,setCart,games,setGames]}/>
            <Footer/>
        </div>
    </>
}

export {HomePage}