import styles from "./styles/quantity.module.css"

function Quantity({game,setGame , index,pageNumber})
{
    
    function dec()
    {
        if(game.quantity>1)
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
        else
        {
            alert("Can not decrease under 1")
        }
    }

        function inc()
    {

      setGame(prev => {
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
        })
    }
    return <div className={`${styles.quantity}`}>
        <span onClick={dec}>-</span>
        <span>{game.quantity}</span>
        <span onClick={inc}>+</span>
    </div>
}

export {Quantity}