import chichaouira1 from "../assets/prestashop/chichaouira1.png"
import lachicha1 from "../assets/prestashop/lachicha1.jpg"
import lachicha2 from "../assets/prestashop/lachicha2.jpg"
import { useRef, useState, useEffect } from "react"

import "./prestashop.scss"

function Prestashop(){

    const imgContainerRef = useRef()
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
         const images = Array.from(imgContainerRef.current.children)
         //const imgContainerY = imgContainerRef.current.getBoundingClientRect().y
         //const imgContainerHeight = imgContainerRef.current.getBoundingClientRect().height
         //if(imgContainerY-window.innerHeight+imgContainerHeight/10 < 0)
         //{
         //   images.forEach((image) => {
         //       image.classList.remove("bigTranslateRight")
         //   });
         //   // imgContainerRef.current.classList.remove("bigTranslateRight")
         //   // img1Ref.current.classList.remove("smallTranslateRight")
         //} else{
         //   images.forEach((image) => {
         //       image.classList.add("bigTranslateRight")
         //   });
         //   // imgContainerRef.current.classList.add("bigTranslateRight")
         //   // img1Ref.current.classList.add("smallTranslateRight")
         //}
         images.forEach((image) =>{
         const imgContainerY = image.getBoundingClientRect().y
         const imgContainerHeight = image.getBoundingClientRect().height
            if(imgContainerY-window.innerHeight+imgContainerHeight/10 < 0)
            {
                   image.classList.remove("bigTranslateRight")
            } else{
                   image.classList.add("bigTranslateRight")
            }

         })


    },[scrollPosition])

    return(
        <section className="section-prestashop">
            <h2>Prestashop</h2>
            <p>Développement d'un site e-commerce Prestashop de vente de chicha et produits associés</p>
            <p>Développement et design complet du site responsive ainsi que copywriting optimisé SEO d'une cinquantaine de produits,
                 d'un guide complet sur la chicha et des autres pages du site.</p>
            <p>Images du site à différents stades de développement :</p>
            <div ref={imgContainerRef} className="prestashop-img-container">
                <img src={chichaouira1} />
                <img className="img2" src={lachicha1} />
                <div className="scrollable-img-div">
                    <img className="scrollable-img" src={lachicha2} />
                </div>
            </div>
        </section>
    )
}
export default Prestashop