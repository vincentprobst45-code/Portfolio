import wordpress1 from "../assets/wordpress/wordpress-1.png"
import wordpress2 from "../assets/wordpress/wordpress-2.png"
import { useRef, useState, useEffect } from "react"

import "./wordpress.scss"

function Wordpress(){


    const img1Ref = useRef()
    const img2Ref = useRef()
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
         const img1Y = img1Ref.current.getBoundingClientRect().y
         const img1Height = img1Ref.current.getBoundingClientRect().height
         if(img1Y-window.innerHeight+img1Height/10 < 0)
         {
            img1Ref.current.classList.remove("bigTranslateLeft")
            // img1Ref.current.classList.remove("smallTranslateRight")
         } else{
            img1Ref.current.classList.add("bigTranslateLeft")
            // img1Ref.current.classList.add("smallTranslateRight")
         }
         const img2Y = img2Ref.current.getBoundingClientRect().y
         const img2Height = img2Ref.current.getBoundingClientRect().height
         if(img2Y-window.innerHeight+img2Height/15 < 0)
         {
            img2Ref.current.classList.remove("bigTranslateRight")
            // img2Ref.current.classList.remove("smallTranslateRight")
         } else{
            img2Ref.current.classList.add("bigTranslateRight")
            // img2Ref.current.classList.add("smallTranslateRight")
         }
    },[scrollPosition])


    return(
        <section className="section-wordpress">
            <h2>Wordpress</h2>
            <p>Développement d'un site vitrine et vente pour l'artiste peintre Annick Berla</p>
            <a target="_blank" rel="noopener noreferrer" href="https://annickberla.fr/">https://annickberla.fr/</a>
                <div className="img-container">
                    <img ref={img1Ref} src={wordpress1} />
                    <img ref={img2Ref} src={wordpress2} />
                </div>
        </section>
    )
}
export default Wordpress