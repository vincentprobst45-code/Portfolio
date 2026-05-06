import '../css/carousel.scss'
import { useEffect } from 'react';

function makeImages(pictures){
    let list = []
    pictures.forEach((picture) => {
        list.push(<li key={picture}><img src={picture} /></li>)
    });
    if(pictures.length > 1)
    {
      list.push(<li key='last'><img src={pictures[0]} /></li>)
      list.unshift(<li key='first'><img src={pictures[pictures.length-1]} /></li>)
    }
    return list
}
function scrollCarousel(e,numberOfPictures){
  const ul = e.parentElement
  const pictureSize = ul.scrollWidth/numberOfPictures
  if(e.classList.contains("left"))
  {
    if(ul.scrollLeft <= 0 + pictureSize)
    {
      ul.scrollLeft = ul.scrollWidth - (pictureSize*2)
    } else {
      ul.scrollLeft -= ul.offsetWidth
    }
  } else {
    if(ul.scrollLeft >= ul.scrollWidth - (pictureSize*2))
    {
      ul.scrollLeft = pictureSize
    } else {
      ul.scrollLeft += ul.offsetWidth
    }
  }
}
function checkScrollMax(e,numberOfPictures)
{
  const pictureSize = (e.scrollWidth/numberOfPictures)
  if(e.scrollLeft< 2)
  {
    e.scrollLeft = e.scrollWidth - pictureSize*2+2
  }
  else if(e.scrollLeft> e.scrollWidth - pictureSize-2) 
  {
    e.scrollLeft = pictureSize-2
  }

}


function Carousel(props){
  
  const {pictures} = props
  const list = makeImages(pictures)
  useEffect(() => {
    const ul = document.querySelector("ul")
    ul.scrollLeft = (ul.scrollWidth/list.length)
}, []);


return(<div className="carousel-container">

  {pictures.length > 1 ? (
  <ul onScroll={(e) => {checkScrollMax(e.target,list.length)}}>
    <i className="fa-solid fa-angle-down left" onClick={(e) => scrollCarousel(e.target,list.length)}></i>
    <i className="fa-solid fa-angle-down right" onClick={(e) => scrollCarousel(e.target,list.length)}></i>
    {list}
  </ul>
  ) : (
  <ul>
    {list}
  </ul>)}
</div>)
}
export default Carousel