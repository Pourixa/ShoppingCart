    import { Btn } from "../mutual/generalButtons";
    import { Quantity } from "./quantity";
    import styles from "./styles/item.module.css"
    function Item({game , setCart , setGame , index , pageNumber})
    {
        function addToCart()
        {
            setGame(prev => {
                const arr = []
                prev[pageNumber-1].map((g,i) => {
                    const obj = {
                        ...g,
                        inCart:(i === index ? true : prev[pageNumber-1][i].inCart)
                    }
                    arr.push(obj)
                })
                const cp = [...prev];
                cp[pageNumber-1] = arr;
                return cp;
            })
            setCart(prev => {
                return [...prev , [pageNumber-1,index]]
            })
        }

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
            <Quantity game={game} setGame={setGame} index={index} pageNumber={pageNumber}/>
            {game.inCart ? <Btn text={"ALREADY IN CART"} style={{pointerEvents: "none",boxShadow:"none", border:"3px solid black",backgroundColor:"rgba(230, 57, 71, 0.312)"}}/> :<Btn text={"ADD"} style={{boxShadow:"none", border:"3px solid black"}} onClick={addToCart}/>}

        </div>
    }

    export {Item}