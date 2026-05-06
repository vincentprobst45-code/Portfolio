import crumble from "../assets/header-crumble-top.svg"
import "../css/banner.css"

function Banner(props){
    const {src,bannerDivClassName,text,text2,height,nohex} = props

    const imgStyle= height ? {width: "100%", height: height} : {width: "100%", height: "auto"}
    //const imgStyle= {width: "100%", height: "500px"}


    return(<div className='banner-container'>
        <div className="banner-img-container">
            {bannerDivClassName ? <div className={bannerDivClassName}></div> : <img className="banner-img" src={src} style={imgStyle}></img>}
            {/* <img className="crumble-top" src={crumble}></img> */}
            
            {nohex ?  null : <div className="hexagones-pattern-bottom"></div> }
            {nohex ?  null : <div className="hexagones-pattern"></div>}

            {text2 ? <h1 className='banner-text'>{text} <br/> {text2}</h1> : <h1 className='banner-text'>{text}</h1>}
            
        </div>
        <div className='layer'></div>
    </div>)
}
export default Banner