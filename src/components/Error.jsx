import { useRouteError } from "react-router-dom"
export default function Error(){
    const err=useRouteError();
    return(
        <>
        <h1>Oops!</h1>
        <p>Enter correct path</p>
        <p>{err.status} {err.data}</p>
        </>
    )
}