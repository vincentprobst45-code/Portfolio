import Prestashop from "../Sections/Prestashop"
import ReactPlusNodeJS from "../Sections/ReactPlusNodeJS"
import Shopify from "../Sections/Shopify"
import Wordpress from "../Sections/Wordpress"
import { useState,useRef,useEffect } from "react"
import bannerDevWeb from "../assets/banner-dev-web-2.jpg"

import "./developpementWeb.scss"

function DeveloppementWeb(){

    //const mainRef = useRef()
    //const [scrollPosition, setScrollPosition] = useState(0);
//
    //const handleScroll = () => {
    //    const position = window.pageYOffset;
    //    setScrollPosition(position);
    //};
//
    //useEffect(() => {
    //    window.addEventListener('scroll', handleScroll, { passive: true });
//
    //    return () => {
    //        window.removeEventListener('scroll', handleScroll);
    //    };
    //}, []);
    //
    //useEffect(() => {
    //    const h2Nodes = mainRef.current.querySelectorAll("h2")
    //    console.log(h2Nodes)
    //    h2Nodes.forEach((h2) =>{
    //        const h2Y = h2.getBoundingClientRect().y
    //        if(h2Y< 0)
    //        {
    //            // h2.classList.add("sticky")
    //        }
    //    })
        //  if(kasaY-window.innerHeight < -200)
        //  {
        //     kasaRef.current.children[0].classList.remove("bigTranslateLeft")
        //     kasaRef.current.children[1].classList.remove("bigTranslateRight")
        //     kasaRef.current.classList.remove("smallTranslateRight")
        //  } else{
        //     kasaRef.current.children[0].classList.add("bigTranslateLeft")
        //     kasaRef.current.children[1].classList.add("bigTranslateRight")
        //     kasaRef.current.classList.add("smallTranslateRight")
        //  }
        //  const grimoireY = grimoireRef.current.getBoundingClientRect().y
        //  if(grimoireY-window.innerHeight < -200)
        //  {
        //     grimoireRef.current.children[0].classList.remove("bigTranslateLeft")
        //     grimoireRef.current.children[1].classList.remove("bigTranslateRight")
        //     grimoireRef.current.classList.remove("smallTranslateRight")
        //  } else{
        //     grimoireRef.current.children[0].classList.add("bigTranslateLeft")
        //     grimoireRef.current.children[1].classList.add("bigTranslateRight")
        //     grimoireRef.current.classList.add("smallTranslateRight")
        //  }
    //},[scrollPosition])

    return(
        <main  className="developpementweb-container">
            <h1>Développement Web</h1>
            <img className="banner-web-img" src={bannerDevWeb} />
            <ReactPlusNodeJS />
            <Wordpress />
            <Prestashop />
            <Shopify />
        </main>
    )
}
export default DeveloppementWeb