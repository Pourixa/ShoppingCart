import { Btn } from "../mutual/generalButtons"
import { Link } from "react-router"
function ErrorPage()
{
    return <div className="error">
        <h1>ERROR</h1>
        <h2>404 NOT <div>FOUND</div>!</h2>
        <div>
            <Link to={"/"}>
                <Btn text={"HOME"}/>
            </Link>
            <Link to={"shop"}>
                <Btn text={"SHOP"}/>
            </Link>
        </div>
    </div>
}

export {ErrorPage}