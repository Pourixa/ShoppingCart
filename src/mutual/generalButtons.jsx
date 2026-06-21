import ss from "./styles/generalButtons.module.css"

function Btn({onClick,style,text})
{
    return <button className={`${ss.btn}`} onClick={onClick} style={style}>{text}</button>
}
export {Btn}