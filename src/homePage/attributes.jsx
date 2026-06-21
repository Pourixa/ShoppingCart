import styles from "./styles/attributes.module.css"
function Attr({icon,text})
{
    return <div className={`${styles.attr}`}>
        {icon}
        <p>{text}</p>
    </div>
}
export {
    Attr
}