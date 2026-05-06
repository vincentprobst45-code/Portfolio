import { useState, useRef, useEffect } from "react"
import { useFrameLoop } from "./FrameLoop"
//import "./OldGrid.js"
import * as grid from './Grid.js'; 

import "./particlesim.scss"

let mouseDown = false
let clickReleased = true
let mousePosition = [0,0]
let lastmousePosition = [0,0]
let mouseVelocity = [0,0]
let initGrid = false

let countRubber = 8;
let particleCounts = [0,0,0,0,0,0]

function ParticleSim(){

    const [time,setTime] = useState(0)
    const [deltaTime,setDeltaTime] = useState(0)
    const canvasRef = useRef(null);
    const [initGrid,setInitGrid] = useState(false)
    const [renderGrid,setRenderGrid] = useState([]);
    const [pixelSize,setPixelSize] = useState(5)
    const [canvasWidth,setCanvasWidth] = useState(400)
    const [canvasHeight,setCanvasHeight] = useState(400)
    const [particles,setParticles] = useState([])
    const [columnCount,setColumnCount] = useState(100)
    const [rowCount,setRowCount] = useState(100)
    const [collisionsAdditionalSteps,setCollisionsAdditionalSteps] = useState(4)
    const [positionCorrectionPercentage,setPositionCorrectionPercentage] = useState(1)
    const [positionCorrectionTolerance,setPositionCorrectionTolerance] = useState(0)
    const [currentMaterial,setCurrentMaterial] = useState(2)

    //const [clickReleased,setClickReleased] = useState(false)
    const [autoClick,setAutoClick] = useState(true)
    const [mouseVelocityOn,setMouseVelocityOn] = useState(true)
    const [mouseStatePosition,setMouseStatePosition] = useState([])
    const [cursorSize,setCursorSize] = useState(1)


    //setColumnCount(canvasWidth / pixelSize)
    //setRowCount(canvasHeight / pixelSize)
    if(renderGrid.length<1)
    {
        setInitGrid(true)
    }
    if(initGrid)
    {
        setInitGrid(false)
        grid.createGrid(canvasWidth,canvasHeight,pixelSize)
        setRenderGrid(grid.getGrid())
    }
    grid.changeValues(canvasWidth,canvasHeight,pixelSize,collisionsAdditionalSteps,positionCorrectionPercentage,positionCorrectionTolerance,currentMaterial)
  function resetSimulation(){
    grid.resetSimulation()
  }

  function checkMouseDown(){
    grid.setNextParticleToAdd(undefined)
    if(mouseVelocityOn)
    {
      mouseVelocity = [(mousePosition[0]-lastmousePosition[0])*(deltaTime/1000),(mousePosition[1]-lastmousePosition[1])*deltaTime/1000]
    }
    else
    {
      mouseVelocity = [0,0]
    }
    //console.log(pixelSize)
    if(mouseDown)
    {
      //console.log(mouseDown)
      if(autoClick){
        let positionX = Math.floor((mousePosition[0]-canvasRef.current.offsetLeft)/pixelSize)
        let positionY = Math.floor((mousePosition[1]-canvasRef.current.offsetTop)/pixelSize)
        if(cursorSize == 1){
          grid.setNextParticleToAdd(positionX,positionY,mouseVelocity[0],mouseVelocity[1])
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  grid.setNextParticleToAdd(Math.round(positionX+x),Math.round(positionY+y),mouseVelocity[0],mouseVelocity[1])
                }
              }
            }
          }
        }
      } else if(clickReleased) {
        //setClickReleased(false)
        clickReleased = false
        let positionX = Math.floor((mousePosition[0]-canvasRef.current.offsetLeft)/pixelSize)
        let positionY = Math.floor((mousePosition[1]-canvasRef.current.offsetTop)/pixelSize)
        if(cursorSize == 1){
          grid.setNextParticleToAdd(positionX,positionY,mouseVelocity[0],mouseVelocity[1])
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  grid.setNextParticleToAdd(Math.round(positionX+x),Math.round(positionY+y),mouseVelocity[0],mouseVelocity[1])
                }
              }
            }
          }
        }
      } 
    }
    lastmousePosition = [mousePosition[0],mousePosition[1]]
  }

  function getMousePosition(e){
    //setMouseStatePosition([e.pageX,e.pageY])
    mousePosition = [e.pageX,e.pageY]

    if(e.changedTouches)
    {
      e.preventDefault()
      mousePosition = [e.changedTouches[0].pageX,e.changedTouches[0].pageY]
    }
  }

    useEffect(() => {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d")
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      context.fillStyle = "rgb(0,0,0)"; 
      context.fillRect(0, 0, canvasWidth, canvasHeight);
      let particleMaterial
      let particle
      //console.log("perf")
      let e = performance.now()
      //console.log(e)
      let bou = 0
      //for (let x = 0; x < renderGrid.length; x++) {
      //  for (let y = 0; y < renderGrid[x].length; y++) {
      //    if(renderGrid[x][y][0] != null)
      //    {
      //      if(renderGrid[x][y][0] != 0)
      //      {
      //        bou +=1
      //        particleMaterial = renderGrid[x][y][0].material
      //        particle = renderGrid[x][y][0]
      //        if(particleMaterial > 0){
      //          if(particleMaterial == 1)
      //          {
      //            context.fillStyle = "#aaaaaa";
      //          }
      //          else if(particleMaterial == 2)
      //          {
      //            context.fillStyle = "#f6d7b0"
      //          }
      //          //context.fillRect(x*pixelSize,y*pixelSize,pixelSize,pixelSize);
      //          context.beginPath();
      //          context.arc(particle.position.x*pixelSize,particle.position.y*pixelSize, pixelSize, 0, 2 * Math.PI);
      //          context.fill();
      //        }
      //      }
      //    } else {
      //      //console.log("BUG")
      //    }
      //  }
      //}
        particles.forEach((particle)=>{
          if(particle.material == 1)
          {
            context.fillStyle = "#0000ff"
          } 
          else if(particle.material == 2)
          {
            context.fillStyle = "#f6d7b0"
          } else if (particle.material == 3)
          {
            context.fillStyle = "#b4b4b4"
          } else if (particle.material == 4)
          {
            context.fillStyle = "#ff0000"
          } else if (particle.material == 5)
          {
            context.fillStyle = "#00ff00"
          } else if (particle.material == 6)
          {
            context.fillStyle = "#ff9100"
          }
          context.beginPath();
          context.arc(particle.position.x*pixelSize,particle.position.y*pixelSize, particle.size*pixelSize, 0, 2 * Math.PI);
          context.fill();
        })
    }, [particles]);
  
    //useEffect(() =>{
    //  createGrid()
    //},[])
    useFrameLoop((time,deltaTime) => {
        checkMouseDown()
        grid.updateDeltaTime(deltaTime)
      let e = performance.now()
        grid.updateGrid(deltaTime,time)
        particleCounts = grid.countParticles()
        setParticles(grid.getParticles())
        setTime(time)
        setDeltaTime(deltaTime)
    });
  
  function changePixelSize(){
    let value = document.querySelector(".pixel-size-input").value
    if(value < 2)
    {
      value = 2
    }
    setPixelSize( value > 1 && value < rowCount && value < columnCount ? value : 2)
    setColumnCount(canvasWidth / pixelSize)
    setRowCount(canvasHeight / pixelSize)
    // grid.changeSizes(canvasWidth,canvasHeight,pixelSize)
    //resetSimulation()
  }
  function changeCanvasWidth(){
    setCanvasWidth(document.querySelector(".canvas-width-input").value)
    setColumnCount(canvasWidth / pixelSize)
    setRowCount(canvasHeight / pixelSize)
    // grid.changeSizes(canvasWidth,canvasHeight,pixelSize)
    //resetSimulation()
  }
  function changeCanvasHeight(){
    setCanvasHeight(document.querySelector(".canvas-height-input").value)
    setColumnCount(canvasWidth / pixelSize)
    setRowCount(canvasHeight / pixelSize)
    // grid.changeSizes(canvasWidth,canvasHeight,pixelSize)
    //resetSimulation()
  }
  function setSelectButtons(){

  }
//   function sliderChange(e,valuep){
//     const slider = e.target
//   const min = slider.min
//   const max = slider.max
//   const value = valuep

//   slider.style.background = `linear-gradient(to right, red 0%, red ${(value-min)/(max-min)*100}%, #DEE2E6 ${(value-min)/(max-min)*100}%, #DEE2E6 100%)`

//   slider.oninput = function() {
//     this.style.background = `linear-gradient(to right, red 0%, red ${(this.value-this.min)/(this.max-this.min)*100}%, #DEE2E6 ${(this.value-this.min)/(this.max-this.min)*100}%, #DEE2E6 100%)`
// };

//   }

//   for (let e of document.querySelectorAll('input[type="range"].slider-progress')) {
//   e.style.setProperty('--value', e.value);
//   e.style.setProperty('--min', e.min == '' ? '0' : e.min);
//   e.style.setProperty('--max', e.max == '' ? '100' : e.max);
//   e.addEventListener('input', () => e.style.setProperty('--value', e.value));
// }
//   for (let e of document.querySelectorAll('.slider-box-shadow')) {
//     const range = e.nextElementSibling.max - e.nextElementSibling.min
//     const ratio = (e.nextElementSibling.value - e.nextElementSibling.min)/range*100
//     e.style = `
//     position:absolute;
//     margin:0;
//     margin-left:1em;
//     width:${ratio}px;
//     height:20px;
//     box-shadow:inset 2px 2px 5px blue;
//     border-radius:10px`
//   }

  // if(canvasWidth > )
  
    return(
      <section>
    
    <p className="intro-text">Simulateur de particule utilisant le CPU créé en React et JS. Seule librairie utilisée Victor js pour des vecteurs 2D</p>

    <div className="particlesim-container" onMouseUp={() => {mouseDown=false;clickReleased=true}} > 

      <div className="particle-count-container">
        <p>Particle counts : </p>
        <p>Water : {particleCounts[1]}</p>
        <p>Rubber : {particleCounts[2]}</p>
        <p>Metal : {particleCounts[3]}</p>
        <p>Magnet : {particleCounts[4]}</p>
        <p>Antimagnet : {particleCounts[5]}</p>
        <p>Plasma : {particleCounts[6]}</p>
      </div>
        <div className="sim-container">
          {/* <p>{time}</p> */}
          <p>Frame duration : {(Math.round(deltaTime * 100) / 100).toFixed(2)} ms</p>
          <canvas 
          onMouseOver={(e) => {getMousePosition(e);}} 
          onTouchStart={(e) => { getMousePosition(e); mouseDown=true}} 
          onTouchEnd={(e) => { getMousePosition(e); mouseDown=false}}
          onTouchMove={(e) => {getMousePosition(e);}} 
          onMouseMove={(e) => {getMousePosition(e)}} 
          onMouseDown={(e) => {getMousePosition(e);mouseDown = true;}} 
          onMouseUp={() => {mouseDown=false;clickReleased=true}} 
          ref={canvasRef} />
        </div>
        <div className="sim-options-container">
          <div className="reset-button-container">
            <button className="reset-button" onClick={() => resetSimulation()}>Reset</button>
          </div>
          <div className="select-buttons-container">
              <button className="select-button" disabled={currentMaterial == 2 ? true : false} onClick={() => setCurrentMaterial(2)}>Rubber</button>
              <button className="select-button" disabled={currentMaterial == 1 ? true : false} onClick={() => setCurrentMaterial(1)}>Water</button>
              <button className="select-button" disabled={currentMaterial == 3 ? true : false} onClick={() => setCurrentMaterial(3)}>Metal</button>
              <button className="select-button" disabled={currentMaterial == 4 ? true : false} onClick={() => setCurrentMaterial(4)}>Magnet</button>
              <button className="select-button" disabled={currentMaterial == 5 ? true : false} onClick={() => setCurrentMaterial(5)}>AntiMagnet</button>
              <button className="select-button" disabled={currentMaterial == 6 ? true : false} onClick={() => setCurrentMaterial(6)}>Plasma</button>
          </div>
          <div>
            <label htmlFor="pixel-size">Pixel size : </label>
            <div className="inline-block-no-margin">
              <input name="pixel-size" className="pixel-size-input size-input" type="number" min="2" placeholder={pixelSize} defaultValue={pixelSize} />
              <button className="apply-button" onClick={() => changePixelSize()}>Apply</button>
            </div>
          </div>
          <div>
            <label htmlFor="canvas-width">Canvas width : </label>
            <div className="inline-block-no-margin">
              <input name="canvas-width" className="canvas-width-input size-input" type="number" min="10" step="50" placeholder={canvasWidth} defaultValue={canvasWidth}/>
              <button className="apply-button" onClick={() => {changeCanvasWidth()}}>Apply</button>
            </div>
          </div>
          <div>
            <label htmlFor="canvas-height">Canvas height : </label>
            <div className="inline-block-no-margin">
              <input name="canvas-height" className="canvas-height-input size-input" type="number" min="10" step="50" placeholder={canvasHeight} defaultValue={canvasHeight}/>
              <button className="apply-button" onClick={() => {changeCanvasHeight()}}>Apply</button>
            </div>
          </div>
          <div>
            <label htmlFor="autoclick">Autoclick</label>
            <label className="switch">
              <input name="autoclick" type="checkbox" checked={autoClick} onChange={(e) => setAutoClick(e.target.checked)} />
              <span className="slider-toggle"></span>
              <span className="onspan">on</span>
              <span className="offspan">off</span>
            </label>
          </div>
          <div>
            <label htmlFor="mouse-velocity">Mouse velocity</label>
            <label className="switch">
              <input name="mouse-velocity" type="checkbox" checked={mouseVelocityOn} onChange={(e) => setMouseVelocityOn(e.target.checked)} />
              <span className="slider-toggle"></span>
              <span className="onspan">on</span>
              <span className="offspan">off</span>
            </label>
          </div>
          <div>
            <label htmlFor="additional-steps">Collisions Additional Steps</label>
            <input name="additional-steps" className="slider-color" type="range" min="0" max="20" onChange={(e) => {setCollisionsAdditionalSteps(e.target.value)}} value={collisionsAdditionalSteps} step="1"/>
            <span>{collisionsAdditionalSteps}</span>
          </div>
          {/* <div>
            <label for="position-correction-percentage">Position Correction Percentage</label>
            <input name="position-correction-percentage" className="slider-normal" type="range" min="0" max="1" onChange={(e) => {setPositionCorrectionPercentage(e.target.value);}} value={positionCorrectionPercentage} step=".01"/>
            <input className="input-number" type="number" step="0.01" min="0" max="1" value={positionCorrectionPercentage} onChange={(e) => {setPositionCorrectionPercentage(Math.min(1,Math.max(0, e.target.value)))}} />
          </div>
          <div>
            <label for="position-correction-tolerance">Position Correction Tolerance</label>
            <input name="position-correction-toleranc"className="slider-normal" type="range" min="0" max="1" onChange={(e) => {setPositionCorrectionTolerance(e.target.value)}} value={positionCorrectionTolerance} step=".01"/>
            <input className="input-number" type="number" step="0.01" min="0" max="1" value={positionCorrectionTolerance} onChange={(e) => {setPositionCorrectionTolerance(Math.min(1,Math.max(0, e.target.value)))}} />
          </div> */}
        </div>
    </div>
    {navigator.maxTouchPoints > 0 ?
    <div className="scrolldiv">
      <p>scroller</p>
    </div>
     : null}
    </section>)
}
export default ParticleSim