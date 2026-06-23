import { ArrowRight } from "lucide-react";
import { CartElement } from "./cartElements"
import { Btn } from "../mutual/generalButtons";
    function Cart({setIsCartOpen ,setGame,cart , games ,setCart,className})
    {
        function clearCart()
        {
            const gamescp = [...games]
            cart.map((loc) => {
                gamescp[loc[0]][loc[1]].inCart = false;
            })
            setGame(gamescp);
            setCart([])
        }

        if (cart.length === 0) {
            return <div id = "cart" className={className}>
                <div>
            <ArrowRight onClick={() =>setIsCartOpen(false)}/> 
            <h1>CART</h1>
            <Btn text={"CLEAR"} style={{pointerEvents: "none",boxShadow:"none", border:"3px solid black",backgroundColor:"rgba(230, 57, 71, 0.312)"}}/>
            </div>
            <h2>THE CART IS EMPTY!</h2>
            </div>
        }
        return (<div id="cart" className={className}>
            <div>
            <ArrowRight onClick={() =>setIsCartOpen(false)}/> 
            <h1>CART</h1>
            <Btn text={"CLEAR"} onClick={clearCart}/>
            </div>
            {cart.map((loc,index) =>
            {const game = games[loc[0]][loc[1]];
            return <CartElement index = {index} loc = {loc} key={game.name + 'cart'} game={game} setCart={setCart} setGame={setGame}/>
            })}
        </div>)
    }

    export {Cart}
