// import { useNavigate } from "react-router";

import "../css/card.scss"

function Card(props){
    const {cardTitle,cardText,buttonText,route} = props
    // let navigate = useNavigate(); 

    return(<article className="card-container">
        <h3>{cardTitle}</h3>
        <p>{cardText}</p>
        <button className="see-button" onClick={() => {window.location.replace(route);}}>{buttonText ? buttonText : "Voir"}</button>
    </article>)
}
export default Card