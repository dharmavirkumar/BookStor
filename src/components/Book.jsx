import "./style.css"
export default function Book(props){
    return(
        <div className="book_card"> 
        <img src={props.detail.image_url} width={200} height={200} className="book_cover"></img>
        <div className="book_content">
            <h1 className="book_title">{props.detail.title}</h1>
            <p className="book_author">{props.detail.author}</p>
            <p className="book_desc">{props.detail.description}</p>
        </div>
        </div>
    );
}