import "../css/Accueil.scss"
// import ImgBanner1 from '../assets/Image_Banner_1.jpg'
import ImgBanner1 from '../assets/banner_background1.jpg'
import Banner from '../components/Banner'
import Carousel from "../components/Carousel"
import GameLoop from "../components/PowderSim/GameLoop"
import PowderSimWithPhysics from "../components/PowderSim/PowderSimWithPhysics"
import ParticleSim from "../components/ParticleSim/ParticleSim"
import Card from "../components/Card"

import photoprofil from "../assets/photo_profil.png"
import ContactMe from "../components/ContactMe"

function Accueil(){

const pictures = [
      "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-12-1.jpg",
      "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-12-2.jpg",
      "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-12-3.jpg",
      "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-12-4.jpg",
      "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-12-5.jpg"
    ];

const bannerDivClassName = "banner-div-accueil"


    return (<main className="accueil-main">
        <Banner bannerDivClassName={bannerDivClassName} text="Vincent Probst" text2="Développeur" height="auto"/>
        <section className="section-presentation">
            <img className="photo-profil" src={photoprofil} alt="photo-portrait-vincent-probst" />
            <div className="presentation-title">
                <h2>Développeur Web Fullstack et Jeux Vidéos</h2>
                <p>Développeur passionné ayant déjà réalisé des programmes complexes et de grande envergure.</p>
                <p>J'aime que mes programmes soient fiables, ergonomiques et optimisés.</p>
                <p>Aujourd'hui grâce à l'IA je me sens plus que jamais capable de travailler de manière efficace et de créer des programmes puissants.</p>
            </div>
        </section>
        <section className="section-travaux">
            <Card cardTitle="cv" cardText="Résumé de mon parcours et de mes compétences" buttonText="Voir le CV" route="cv"/>
            <Card cardTitle="Unreal Engine" cardText="Mes 4 ans d'expérience sur Unreal Engine" buttonText="Voir mes travaux" route="unrealengine" />
            <Card cardTitle="Développement Web" cardText="Mes compétences en Développement Web et mes projets réalisés" route="developpementweb" />
            <Card cardTitle="Particle Simulator" cardText="Simulateur de particules réalisé à l'occasion de ce portfolio" route="ParticleSim" />
            <Card cardTitle="Meteors Map" cardText="Carte des météores tombées sur terre réalisé à l'occasion de ce portfolio" route="meteorsmap" />
        </section>
        <section className="section-contactme">
            <h2>Contact : </h2>
            <p>N'hésitez pas à me contacter pour toute proposition de travail. N'oubliez pas de m'envoyer vos coordonnées pour que je puisse vous recontacter !</p>

            <ContactMe />
        </section>

        {/* <div className="web-container">
            <h2>Web</h2>
            <p>lol</p>
        </div>
        <div className="jeux-container">
            <h2>Jeux vidéos</h2>
        </div>
        <Carousel pictures={pictures}/>
        <GameLoop />
        <PowderSimWithPhysics />
        <section>
            <h1>Portfolio Vincent Probst</h1>
            <p>Développeur passionné, j'ai à coeur de créer des programmes utiles, ergonomiques et performants.</p>
            <h2>Découvrez mes projets personnels</h2>
            <h3>Unreal Engine</h3>
                <p>lol</p>
            <h3>Android</h3>
                <p>mdr</p>
            <h3>Prestashop, Wordpress, Shopify</h3>
                <p>tmtc</p>
            <h3>Autres</h3>
                <p>masse trucs</p>
            <h2>Découvrez mes projets de formation</h2>
            <h3>React</h3>
            <h3>Node.js + Express</h3>
            <h3>Gestion de projet</h3>
        </section> */}
    </main>)
}
export default Accueil