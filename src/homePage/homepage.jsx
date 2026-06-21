import { Header } from "../mutual/header";
import { Hero } from "./hero";
function HomePage({cart})
{
    return <div className="home">
    <Header cart={cart}/>
    <Hero/>
    </div>

}

export {HomePage}