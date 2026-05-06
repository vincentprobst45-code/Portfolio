import plandrian1 from "../assets/plandrian/plandrian_1.png"
import plandrian2 from "../assets/plandrian/plandrian_2.png"
import { useState,useEffect,useRef } from "react";

import "./shopify.scss"

function Shopify(){

    const sectionshopifyRef = useRef()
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
        const imgContainer = sectionshopifyRef.current.querySelector(".section-shopify-img-container")
        const image1 = imgContainer.children[0]
        const img1Y = image1.getBoundingClientRect().y
        const img1Height = image1.getBoundingClientRect().height

        if(img1Y-window.innerHeight+img1Height/5 < 0)
        {
           image1.classList.remove("bigTranslateLeft")
        } else{
           image1.classList.add("bigTranslateLeft")
        }        
        const image2 = imgContainer.children[1]
        const img2Y = image2.getBoundingClientRect().y
        const img2Height = image2.getBoundingClientRect().height

        if(img2Y-window.innerHeight+img2Height/5 < 0)
        {
           image2.classList.remove("bigTranslateRight")
        } else{
           image2.classList.add("bigTranslateRight")
        }





        const p1 = sectionshopifyRef.current.querySelector(".shopify-p1")
        const p1Y = p1.getBoundingClientRect().y
        if(p1Y-window.innerHeight < 0)
        {
           p1.classList.remove("smallTranslateRight")
        } else {
           p1.classList.add("smallTranslateRight")
        }
        const p2 = sectionshopifyRef.current.querySelector(".shopify-p2")
        const p2Y = p2.getBoundingClientRect().y
        const p2Height = p2.getBoundingClientRect().height
        if(p2Y-window.innerHeight < 0)
        {
           p2.classList.remove("bigTranslateLeft")
        } else {
           p2.classList.add("bigTranslateLeft")
        }
    },[scrollPosition])
    
    return(
        <section ref={sectionshopifyRef} className="section-shopify">
            <h2>Shopify</h2>
            <p className="shopify-p1">Développement d'une fonctionnalitée pour le site Plandrian utilisant l'API Google Maps pour transmettre
                à l'artiste une photo du lieu choisi par le client au moment de la commande.
            </p>
            <div className="shopify-p2">
                <p>La fonctionnalitée est performante et responsive.</p>
                <a target="_blank" rel="noopener noreferrer" href="https://plandrian.com/products/creer-ma-ville">https://plandrian.com/products/creer-ma-ville</a>
            </div>
            <div className="section-shopify-img-container">
                <img src={plandrian1} />
                <img src={plandrian2} />
            </div>
        </section>
    )
}
export default Shopify