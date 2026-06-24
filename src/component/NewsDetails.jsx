import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function NewsDetails(){
    const location = useLocation(); 
    const navigate = useNavigate();
    
    if (!location.state || !location.state.articles) {
        return (
            <>
                <button className="back-button" onClick={() => navigate(-1)}>
                    &larr; Back
                </button>
                <p>No article found. Please select an article from the list.</p>
            </>
        );
    }
    
    const articles = location.state.articles;
    const sourceName = articles.source?.name || articles.source || "Unknown source";
    const cleanContent = articles.content ? articles.content.replace(/\[\d+\schars\]/, "") : "Content not available";
    const defaultImage = "https://placehold.co/900x500/e2e8f0/475569?text=News";

    return(
        <>
        <button className="back-button" onClick={()=>navigate(-1)}>
          &larr; Back
        </button>
        <h1>{articles.title}</h1>
        <h5>{articles.description}</h5>
        <img src={articles.image || defaultImage} alt={articles.title}/>
<p>{cleanContent} Read more on <button onClick={() => window.open(articles.url, "_blank")}>"{sourceName}"</button></p>

        {articles.publishedAt && (
            <p>
              {new Date(articles.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </p>
        )}
        <p>{sourceName}</p>
        
</>
    );
}
