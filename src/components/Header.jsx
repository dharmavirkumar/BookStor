import { Link } from 'react-router-dom'
import './style.css'
export default function Header(){
    return(
        <>
        <ul className="list">
            
           <Link to="/"><li>Home</li></Link> 
            <Link to="/about"><li>About</li></Link> {/*anchor tag loads whole app whereas only loads component */}
            <Link to="/contact"><li>Contact</li></Link>
            <Link to="/demo"><li>Demo</li></Link>
        </ul>
        </>
    )
}