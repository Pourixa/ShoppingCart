import js from "@eslint/js"
import styles from "./styles/quantity.module.css"

function Quantity({game,setGame , index,pageNumber})
{
    
    function dec()
    {
        if(game.quantity>1 && !game.inCart)
        {
            setGame(prev => {
                const arr =[]
                prev[pageNumber-1].map((g,i) => {
                    const obj = {
                        ...g,
                        quantity: (i === index ? prev[pageNumber-1][i].quantity-1 : prev[pageNumber-1][i].quantity)
                    }
                    arr.push(obj)
                })
                const cp = [...prev];
                cp[pageNumber-1] = arr;
                return cp;
            })
        }
        else if (game.quantity<=1 )
        {
            alert("Can not decrease under 1")
        }
        else 
            alert("change the quantity through the cart!")
    }

        function inc()
    {
        if(!game.inCart)
{        setGame(prev => {
            const arr =[]
            prev[pageNumber-1].map((g,i) => {
                const obj = {
                    ...g,
                    quantity: (i === index ? prev[pageNumber-1][i].quantity+1 : prev[pageNumber-1][i].quantity)
                }
                arr.push(obj)
            })
            const cp = [...prev];
            cp[pageNumber-1] = arr;
            return cp;
        })}
        else
            alert("change the quantity through the cart!")
    }
    return <div className={`${styles.quantity}`}>
        <span onClick={dec}>-</span>
        <span>{game.quantity}</span>
        <span onClick={inc}>+</span>
    </div>
}

export {Quantity}