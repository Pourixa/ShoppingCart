import { ArrowUp } from "lucide-react"
import { FaGithub } from "react-icons/fa";

function Footer()
{
    return <footer>
        <div>
            <ArrowUp onClick={() => {window.scrollTo({top:0,behavior:"smooth"})}}/>
            <FaGithub onClick={() => {window.open("https://github.com/Pourixa","_blank").focus()}}/>
        </div>
        <h2>MADE BY POURIXA</h2>
    </footer>
}

export {Footer}