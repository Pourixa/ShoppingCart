import { Btn } from "../mutual/generalButtons";
import { Quantity } from "./quantity";
import styles from "./styles/item.module.css"
function Item({game})
{
    return <div className={`${styles.item}`}>
        <img src={game.src} alt={`${game.title} game`} />
        <div>
            <h3>{game.title}</h3>
            <h3>{game.price} $</h3>
        </div>
        <div>
            <div>
                {game.platforms.map((platform,index) => {
                    return <i key={game.title + platform.name + index}>
                    {platform.icon}
                    </i>
                })}
            </div>
            <div>
                <h4>{game.rating} / {game.ratingTop} ⭐</h4>
            </div>
        </div>
        <Quantity game={game}/>
        {game.inCart ? <Btn text={"ALREADY IN CART"} style={{boxShadow:"none", border:"3px solid black",backgroundColor:"rgba(230, 57, 71, 0.312) "}}/> :<Btn text={"ADD"} style={{boxShadow:"none", border:"3px solid black"}}/>}

    </div>
}

export {Item}