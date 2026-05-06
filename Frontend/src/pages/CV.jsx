import Competences from "./Competences";
import Parcours from "./Parcours";
import Banner from "../components/Banner";
import photoprofil from "../assets/photo_profil.png"

import "./cv.scss"

function CV(){
    
const bannerDivClassName = "banner-div-cv"

    return(<div className="cv-container">
        <Banner bannerDivClassName={bannerDivClassName} text="Curriculum Vitae" height="auto"/>
        <section className="section-presentation">
            <img src={photoprofil} />
            <div>
                <p>Vincent Probst</p>
                <p><strong>Mail : </strong>vincent.probst@outlook.com</p>
            </div>
        </section>
            <div className="light-line"></div>
        <div className="cv-content">
            <Competences />
            <div className="light-line-flex"></div>
            <Parcours />
        </div>
    </div>)
}
export default CV