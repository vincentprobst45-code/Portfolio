import '../css/collapse.scss'

function triggerCollapse(e)
{
    console.log("jsuitriger")
    const descriptionContainer = e.parentNode.parentNode.querySelector(".collapse-description-container")
    if(e.style.animation.includes('rotateArrow'))
    {
        e.style.animation = 'ReverseArrow .2s linear forwards'
        descriptionContainer.classList.add("collapse-description-container-close")
        descriptionContainer.classList.remove("collapse-description-container-open")
        descriptionContainer.firstChild.classList.add("collapse-description-p-close")
        descriptionContainer.firstChild.classList.remove("collapse-description-p-open")
    }
    else{
        e.style.animation = 'rotateArrow .2s  linear forwards'
        descriptionContainer.classList.add("collapse-description-container-open")
        descriptionContainer.classList.remove("collapse-description-container-close")
        descriptionContainer.firstChild.classList.add("collapse-description-p-open")
        descriptionContainer.firstChild.classList.remove("collapse-description-p-close")
    }
}

function Collapse(props) {
    const {title,description} = props

    return(<div data-title={title} className="collapse-container">
        <div className="collapse-title-container" onClick={(e) => triggerCollapse(e.target)}>
            <p>{title}</p>
            <i className="fa-solid fa-angle-down" ></i>
        </div>
        <div className="collapse-description-wrapper">
            <div className="collapse-description-container">
                <p>{description}</p>
            </div>
        </div>
    </div>)
}
export default Collapse