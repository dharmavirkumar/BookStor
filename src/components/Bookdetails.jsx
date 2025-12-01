
import { useParams } from "react-router-dom"
import {items} from "../utils/mockdata"
export default function Bookdetails(){
    const params=useParams();
    
    return(
        <>
        <h1>{`Book details of Book with id ${params.id}`}</h1>
        {
            items.filter((item)=>item.id==params.id).map((item)=>(
                <div>
                <h1>{item.title}</h1>
                <h2>{item.author}</h2>
                <img src={item.image_url} width={100} height={100}></img>
                <h2>{item.description}</h2>
                </div>
            ))
        }
        </>
    )
}