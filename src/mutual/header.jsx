import { ShoppingCart } from "lucide-react"
function Header({cart})
{
    return <header>
        <h1>POURIGAME</h1>
        <ul>
            <li><h2>HOME</h2></li>
            <li><h2>SHOP</h2></li>

            <h2>|</h2>
            <li>
                <ShoppingCart/>
                <span>{cart.length >=1 && cart.length <= 99 ? cart.length : cart.length == 0 ? null : "99+"}</span>
            </li>
        </ul>
    </header>
}
export {Header}