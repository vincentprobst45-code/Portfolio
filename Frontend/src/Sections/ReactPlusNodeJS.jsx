import kasa1 from "../assets/kasa/kasa-react.jpg"
import kasa2 from "../assets/kasa/kasa-react-2.jpg"
import kasa3 from "../assets/kasa/kasa-react-3.jpg"

import grimoire1 from "../assets/grimoire/grimoire1.png"
import grimoire2 from "../assets/grimoire/grimoire2.png"

import "./reactPlusNodeJS.scss"
import { useRef, useState, useEffect } from "react"






function ReactPlusNodeJS(){

    const kasaRef = useRef()
    const kasaimg2Ref = useRef()
    const kasaimg3Ref = useRef()
    const grimoireRef = useRef()
    const grimoire2Ref = useRef()
    const [scrollPosition, setScrollPosition] = useState(0);
    const handleScroll = () => {
        const position = window.pageYOffset;
        setScrollPosition(position);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    
    useEffect(() => {
        const kasaY = kasaRef.current.getBoundingClientRect().y
        const kasaHeight = kasaRef.current.getBoundingClientRect().height
        if(kasaY-window.innerHeight+kasaHeight/10 < 0)
        {
           kasaRef.current.children[0].classList.remove("bigTranslateLeft")
           kasaRef.current.children[1].classList.remove("bigTranslateRight")
           kasaRef.current.classList.remove("smallTranslateRight")
        } else{
           kasaRef.current.children[0].classList.add("bigTranslateLeft")
           kasaRef.current.children[1].classList.add("bigTranslateRight")
           kasaRef.current.classList.add("smallTranslateRight")
        }
        

        const kasaimg2Y = kasaimg2Ref.current.getBoundingClientRect().y
        const kasaimg2Height = kasaimg2Ref.current.getBoundingClientRect().height
        if(kasaimg2Y-window.innerHeight+kasaimg2Height/10 < 0)
        {
           kasaimg2Ref.current.classList.remove("bigTranslateLeft")
        } else{
           kasaimg2Ref.current.classList.add("bigTranslateLeft")
        }
        const kasaimg3Y = kasaimg3Ref.current.getBoundingClientRect().y
        const kasaimg3Height = kasaimg3Ref.current.getBoundingClientRect().height
        if(kasaimg3Y-window.innerHeight+kasaimg3Height/10 < 0)
        {
           kasaimg3Ref.current.classList.remove("bigTranslateRight")
        } else{
           kasaimg3Ref.current.classList.add("bigTranslateRight")
        }


        const grimoireY = grimoireRef.current.getBoundingClientRect().y
        const grimoireHeight = grimoireRef.current.getBoundingClientRect().height
        if(grimoireY-window.innerHeight+grimoireHeight/15 < 0)
        {
           grimoireRef.current.children[0].classList.remove("bigTranslateLeft")
           grimoireRef.current.children[1].classList.remove("bigTranslateRight")
           grimoireRef.current.classList.remove("smallTranslateRight")
        } else{
           grimoireRef.current.children[0].classList.add("bigTranslateLeft")
           grimoireRef.current.children[1].classList.add("bigTranslateRight")
           grimoireRef.current.classList.add("smallTranslateRight")
        }
        const grimoire2Y = grimoire2Ref.current.getBoundingClientRect().y
        const grimoire2Height = grimoire2Ref.current.getBoundingClientRect().height
        if(grimoire2Y-window.innerHeight+grimoire2Height/15 < 0)
        {
           grimoire2Ref.current.firstChild.classList.remove("bigTranslateRight")
           grimoire2Ref.current.classList.remove("smallTranslateRight")
        } else{
           grimoire2Ref.current.firstChild.classList.add("bigTranslateRight")
           grimoire2Ref.current.classList.add("smallTranslateRight")
        }



    },[scrollPosition])

    return(
        <section className="section-react">
            <h2>React + Node.js</h2>
            <h3>Ce portfolio</h3>
            <p>Ce portfolio a été entièrement réalisé avec React et Node.js</p>
            <h3>Les projets de ma formation OpenClassRooms</h3>
            <p>Avec 8 projets à réaliser dans des mises en situations professionelles, la formation Développeur Web
                d'OpenClassRooms m'a permis de parfaire mes connaissances en développement web, notamment avec React et Node.js,
                en utilisant des méthodes de travail professionelles. Voici deux de ces projets</p>
                <h4>Créez l'application web de location immobilière Kasa avec React</h4>
                <div ref={kasaRef} className="projet-kasa-container smallTranslateRight">
                    <div className="projet-kasa-text-container bigTranslateLeft">
                        <p>Contexte : Kasa, entreprise de location immobilière, lance une refonte totale de son site pour se moderniser
                            en passant à React côté Front-End et Node.js côté Backend. 
                        </p>
                        <p>Objectifs : Faire le Front-End du nouveau site en React à partir des maquettes et prototypes Figma.</p>
                        <p>Stack technique : HTML/CSS/Javascript React</p>
                        <p>Compétences acquises/développés : React router, Sass, composants React dynamiques, gestion de données, responsive</p>
                        <p>Résultat : Front-End quasi pixel perfect par rapport à la maquette, site responsive multi-plateforme et performant.</p>
                    </div>
                    <div className="projet-kasa-img-container bigTranslateRight">
                        <div>
                            <img src={kasa1} />
                        </div>
                    </div>
                </div>
                <div className="projet-kasa-container2">
                    <img ref={kasaimg2Ref} src={kasa2} className="bigTranslateLeft"/>
                    <img ref={kasaimg3Ref} src={kasa3} className="bigTranslateRight" />
                </div>
                <h4>Développez le back-end du site de notation de livre Mon Vieux Grimoire</h4>
                <div ref={grimoireRef} className="projet-grimoire-container">
                    <div className="projet-grimoire-text-container">
                        <p>Contexte : Vous êtes contactés en tant que développeur Back-End freelance pour la création du site Mon Vieux Grimoire, site de référencement et de notation de livres
                        </p>
                        <p>Objectifs : Développez le Back-End du site à partir du document de spécifications techniques et du Front-End déjà fonctionnel.</p>
                        <p>Stack technique : Node.js + Express</p>
                        <p>Compétences acquises/développés : API RESTful, authentification sécurisée, gestion de fichiers, optimisations des images côté serveur, optimisation du serveur (green code)</p>
                        <p>Résultat : Back-End fonctionnel, sécurisé et optimisé.</p>
                    </div>
                    <div className="projet-grimoire-img-container">
                        <img src={grimoire1} />
                    </div>
                </div>
                <div ref={grimoire2Ref} className="projet-grimoire-img-container2">
                    <img src={grimoire2} />
                </div>
        </section>
    )
}
export default ReactPlusNodeJS