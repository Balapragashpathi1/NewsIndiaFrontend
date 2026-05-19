import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function NewsDetails(){
    const location = useLocation(); 
    const articles = location.state.articles;
   const navigate=useNavigate();
const cleanContent = articles.content.replace(/\[\d+\schars\]/, "");

    return(
        <>
        <button className="back-button" onClick={()=>navigate(-1)}>
          &larr; Back
        </button>
        <h1>{articles.title}</h1>
        <h5>{articles.description}</h5>
        <img src={articles.image} alt={articles.title}/>
<p>{cleanContent} Read more on <button onClick={() => window.open(articles.url, "_blank")}>"{articles.source && articles.source.name}"</button></p>

        {articles.publishedAt && (
            <p>
              {new Date(articles.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </p>
        )}
        {articles.source && <p>{articles.source.name}</p>}
        
</>
    );
}