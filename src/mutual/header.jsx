import { ShoppingCart } from "lucide-react"
import { Link } from "react-router"
function Header({cart})
{
    return <header>
        <h1>POURIGAME</h1>
        <ul>
            <Link to="/" style={{textDecoration:"none" ,color:"black"}}>
                <h2>HOME</h2>
            </Link>
            <Link to={"shop"} style={{textDecoration:"none" ,color:"black"}}>
                <h2>SHOP</h2>
            </Link>

            <h2>|</h2>
                <Link to={"cart"}  style={{textDecoration:"none" ,color:"black"}}>
                    <ShoppingCart/>
                    <span>{cart.length >=1 && cart.length <= 99 ? cart.length : cart.length == 0 ? null : "99+"}</span>
                </Link>
        </ul>
    </header>
}
export {Header}