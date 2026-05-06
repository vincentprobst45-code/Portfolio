import "../css/header.css"
import { NavLink, Link } from "react-router";
import vplogo from "../assets/logo-vp.png"
import { useState,useRef, useEffect } from 'react';



function Header() {

  const menuTitleRef = useRef()
  // const magicTriangleContainerRef = useRef()
  // const magicTriangleRef = useRef()
  const [menuOpen,setMenuOpen] = useState(false)

  function triggerMenu()
  {
      
      // const descriptionContainer = e.parentNode.parentNode.querySelector(".collapse-description-container")
      const descriptionContainer = menuTitleRef.current.parentNode.querySelector(".collapse-description-container")
      // const descriptionWrapper = e.parentNode.parentNode.querySelector(".collapse-description-wrapper")
      console.log("lemnuededededede")
      console.log(menuOpen)
      if(menuOpen)
      {
        console.log("rturturuturutrutu")
          // e.style.animation = 'ReverseArrow .2s linear forwards'
          descriptionContainer.classList.add("collapse-description-container-close")
          descriptionContainer.classList.remove("collapse-description-container-open")
          // descriptionContainer.firstChild.classList.add("collapse-description-p-close")
          // descriptionContainer.firstChild.classList.remove("collapse-description-p-open")
          menuTitleRef.current.classList.remove("collapse-description-p-open")
          menuTitleRef.current.classList.add("collapse-description-p-close")
          // magicTriangleContainerRef.current.classList.remove("magic-triangle-container-open")
          // magicTriangleRef.current.classList.remove("magic-triangle-open")
          // descriptionWrapper.classList.remove("display-block")
      }
      else{
          // e.style.animation = 'rotateArrow .2s  linear forwards'
          descriptionContainer.classList.add("collapse-description-container-open")
          descriptionContainer.classList.remove("collapse-description-container-close")
          // descriptionContainer.firstChild.classList.add("collapse-description-p-open")
          // descriptionContainer.firstChild.classList.remove("collapse-description-p-close")
          menuTitleRef.current.classList.add("collapse-description-p-open")
          menuTitleRef.current.classList.remove("collapse-description-p-close")
          // magicTriangleContainerRef.current.classList.add("magic-triangle-container-open")
          // magicTriangleRef.current.classList.add("magic-triangle-open")
          // descriptionWrapper.classList.add("display-block")
      }
  }

  function handleClickOutsideMenu(e) {
    if(menuTitleRef)
    {
      const menuNav = menuTitleRef.current.parentNode.querySelector(".collapse-description-container")
      if (!menuTitleRef.current.contains(e.target) && !menuNav.contains(e.target)) {
        if(menuOpen)
        {
          setMenuOpen(false);
          triggerMenu()
        }
      }
    }
  }

  useEffect(()=>{
    document.addEventListener("mousedown", handleClickOutsideMenu);
    document.addEventListener("touchend", handleClickOutsideMenu);

  },[menuOpen])

    return(<header>
        <NavLink to="/" className={({ isActive }) =>
          isActive ? "active" : ""
        }><img className="vp-logo" src={vplogo} alt="logo Vincent Probst"/></NavLink>

      <Link to="/cv">CV</Link>
      <div className="nav-container">
        <nav className="nav-desktop">
            <Link to="/">Accueil</Link>
            <Link to="/developpementweb">Développement Web</Link>
            <Link to="/unrealengine">Unreal Engine</Link>
            <Link to="/android">Android</Link>
            <Link to="/ParticleSim">Particle Simulator</Link>
            <Link to="/meteorsmap">Meteors map</Link>
        </nav>
        
        <div className="collapse-container">
          {/* <div ref={menuTitleRef} className="collapse-title-container" onClick={() => {setMenuOpen((menuOpen) => !menuOpen);triggerMenu()}}> */}
          <div ref={menuTitleRef} className="collapse-title-container" onClick={() => {setMenuOpen((menuOpen) => !menuOpen);triggerMenu()}}>
              <p>Menu</p>
              <i className="fa-solid fa-angle-down" ></i>
          </div>
          <div className="collapse-description-container">
            <nav className="nav-mobile">
                <Link to="/">Accueil</Link>
                <Link to="/developpementweb">Développement Web</Link>
                <Link to="/unrealengine">Unreal Engine</Link>
                <Link to="/android">Android</Link>
                <Link to="/particlesim">Particle Simulator</Link>
                <Link to="/meteorsmap">Meteors map</Link>
            </nav>
          </div>
          {/* <div ref={magicTriangleContainerRef} className="magic-triangle-container">
            <div ref={magicTriangleRef} className="magic-triangle"></div>
          </div> */}
        </div>

      </div>
    </header>)
}
export default Header