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
                <span>99+</span>
            </li>
        </ul>
    </header>
}
export {Header}