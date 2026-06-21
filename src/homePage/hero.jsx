import { Btn } from "../mutual/generalButtons"
import "./styles/hero.css"
import { Attr } from "./attributes"
import { Wind , Coins ,ShelvingUnit,Box} from "lucide-react"
function Hero()
{
    return <div className="hero">
        <p>DON’T JUST PLAY THE GAME. OWN IT</p>
        <p>We are making it easier than ever to build your dream collection with instant digital deliveries, safe physical shipping, and a dedicated trade-in program designed by players who love the medium just as much as you do.</p>
        <Btn text={"SHOP NOW"} />
        <div className="attributes">
            <Attr text={"Speed & Convenience"} icon={<Wind/>}/>
            <Attr text={"Best Value"} icon={<Coins/>}/>
            <Attr text={"Massive Selection"} icon={<ShelvingUnit/>}/>
            <Attr text={"All-In-One"} icon={<Box/>}/>
        </div>
    </div>
}
export {Hero}