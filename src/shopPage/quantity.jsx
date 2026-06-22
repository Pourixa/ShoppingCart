import styles from "./styles/quantity.module.css"

function Quantity({game,setGame})
{
    
    return <div className={`${styles.quantity}`}>
        <span>-</span>
        <span>{game.quantity}</span>
        <span>+</span>
    </div>
}

export {Quantity}