import styles from "./styles/articles.module.css"
function Article({article})
{
    return <article className={`${styles.article}`}>
        <img src={article.imageSrc} alt="article" />
        <p>{article.description}</p>
    </article>
}


function Articles({listOfArticles})
{
   return<div className={`${styles.articles}`}>
    {listOfArticles.map((article,index) => {
        return <Article article = {article} key={index}/>
    })}</div>
}
export {Articles}