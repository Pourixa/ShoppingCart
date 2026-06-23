import { useOutletContext } from "react-router";
import { FaPlaystation , FaXbox ,  } from "react-icons/fa";
import { MdOutlineLaptopChromebook } from "react-icons/md";
import { useEffect, useState } from "react";
import { LoadingPage } from "./loadingPage";
import {Item} from "./item"
import {PageNumber} from "./pageNumbers"
const key = import.meta.env.VITE_RAWG_API_KEY
const MAX_PRICE = 80;

const platform = ((Name,Icon) => {
    return {
        name:Name,
        icon:Icon
    }
})

const platforms = ((platformsJSON) => {
    const platformsSet =[];
    let xbox = false ,pc = false ,ps = false
    for(const platformObj of platformsJSON)
    {
        if(!xbox && platformObj.platform.name.toLowerCase().includes("xbox"))
            {platformsSet.push(platform(platformObj.name,<FaXbox/>)) ; xbox =true;}
        else if (!ps & platformObj.platform.name.toLowerCase().includes("playstation"))
            {platformsSet.push(platform(platformObj.name,<FaPlaystation/>)) ; ps = true;}
        else if (!pc && platformObj.platform.name.toLowerCase().includes("pc"))
            {platformsSet.push(platform(platformObj.name,<MdOutlineLaptopChromebook/>)) ; pc = true;}
        }   
        return platformsSet;
})

function ratingPrice(rating,ratingTop)
{
    const ratio = MAX_PRICE / ratingTop

    return (rating * ratio).toFixed(2);
}

const item = ((Title,ImgSrc,Platforms,Rating , RatingTop, PageNumber , Index) => {
    return {
        title:Title,
        price:ratingPrice((Rating > RatingTop) ? (Rating - (Rating - RatingTop)) : Rating,RatingTop),
        src:ImgSrc,
        platforms:platforms(Platforms),
        rating:(Rating > RatingTop) ? (Rating - (Rating - RatingTop)) : Rating,
        ratingTop:RatingTop,
        inCart:false,
        quantity:1,
        pageNumber:PageNumber,
        index:Index,

    }
})

function ShopPage()
{
    const [pageNumber,setPageNumber] = useState(1)
    const [cart , setCart,games,setGames] = useOutletContext();
    const [loading , setLoading] = useState(true)
    const [error, setError] = useState(false)
    useEffect(() => {
        async function getGames()
        {
            setLoading(true);
            try{
            const response = await fetch(`https://api.rawg.io/api/games?key=${key}&page=${pageNumber}&page_size=8`)
            const resultsObj  = await response.json();
            const results = resultsObj.results;
            const pageGames = [];
            for(let i = 0; i<results.length ;i++ )
            {
            const game = results[i]
            pageGames.push(item(game["name"],game["background_image"],game["platforms"],game["rating"],game["rating_top"],pageNumber,i))
            }
            setGames(prev => {
                const a = [...prev];
                if(prev[pageNumber-1] == undefined)
                {a[pageNumber-1]=pageGames
                return a;}
                else return prev
            })
            }
            catch(error)
            {
                setError(true)
                console.log(error)
            }
            finally
            {
                setLoading(false)
            }
        }
    getGames();
    },[pageNumber])

if(!games[pageNumber-1])
    return <LoadingPage/>

if(loading)
    return <LoadingPage/>
if(error)
    return <div>
        <h1>
            THERE WAS AN ERROR GETTING THE DATA!
        </h1>
        <h1>
            CHECK THE CONSOLE FOR MORE INFORMATION!
        </h1>
    </div>
return <div id="shop">

{
games[pageNumber-1].map((game,index) => {
return <Item game = {game} key={game.title + index} setCart={setCart} setGame={setGames}  index={index} pageNumber={pageNumber}/>
})}
<PageNumber pageNumber = {pageNumber} setPage = {setPageNumber}/>
</div>
}


export {ShopPage}