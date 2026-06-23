import styles from "./styles/cartElements.module.css";
import { Quantity } from "../shopPage/quantity"
import { Btn } from "../mutual/generalButtons"
function CartElement({loc,index,game,setCart  ,setGame})
{
    function removeGame()
    {
        setGame(prev => 
        {
            const gamescp = [...prev];
            gamescp[loc[0]][loc[1]].inCart = false;
            return gamescp
        }
        )
        setCart(prev => 
        {
            const a = [...prev]
            a.splice(index,1);
            return a;
        }
        )
    }
return <div className={`${styles.cartElement}`}>
    <img src={game.src} alt={game.name} />
    <div>
        <h3>{game.title}</h3>
        <div>
            <h3>TOTAL PRICE : </h3>
            <h3>{(game.price * game.quantity).toFixed(2)} $</h3>
        </div>
    </div>
    <div>
        <Quantity game={game} setGame={setGame} setCart={setCart} index={game.index} pageNumber={game.pageNumber}/>
        <Btn text={"REMOVE"} onClick={removeGame} />
    </div>
</div>
}

export {CartElement}