import { useState, useRef, useEffect } from "react"
import { useFrameLoop } from "./FrameLoop"
//import "./OldGrid.js"
import * as grid from './Grid.js'; 

import "./particlesim.css"

let mouseDown = false
let clickReleased = true
let mousePosition = [0,0]
let initGrid = false

function ParticleSim(){

    const [time,setTime] = useState(0)
    const [deltaTime,setDeltaTime] = useState(0)
    const canvasRef = useRef(null);
    const [initGrid,setInitGrid] = useState(false)
    const [renderGrid,setRenderGrid] = useState([]);
    const [pixelSize,setPixelSize] = useState(10)
    const [canvasWidth,setCanvasWidth] = useState(500)
    const [canvasHeight,setCanvasHeight] = useState(500)
    //const [currentMaterial,setCurrentMaterial] = useState(2)

    //const [clickReleased,setClickReleased] = useState(false)
    const [autoClick,setAutoClick] = useState(false)
    const [mouseStatePosition,setMouseStatePosition] = useState([])
    const [cursorSize,setCursorSize] = useState(1)

    let columnCount = canvasWidth / pixelSize;
    let rowCount = canvasHeight / pixelSize;

    if(renderGrid.length<1)
    {
        setInitGrid(true)
    }
    if(initGrid)
    {
        setInitGrid(false)
        grid.createGrid(canvasWidth,canvasHeight,pixelSize)
        console.log("lol")
        setRenderGrid(grid.getGrid())
    }
    

  function checkMouseDown(){
    grid.setNextParticleToAdd(undefined)
    if(mouseDown)
    {
      console.log(mouseDown)
      if(autoClick){
        let positionX = Math.floor((mousePosition[0]-canvasRef.current.offsetLeft)/pixelSize)
        let positionY = Math.floor((mousePosition[1]-canvasRef.current.offsetTop)/pixelSize)
        if(cursorSize == 1){
          grid.setNextParticleToAdd(positionX,positionY)
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  grid.setNextParticleToAdd(Math.round(positionX+x),Math.round(positionY+y))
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
          grid.setNextParticleToAdd(positionX,positionY)
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  grid.setNextParticleToAdd(Math.round(positionX+x),Math.round(positionY+y))
                }
              }
            }
          }
        }
      } 
    }
  }

  function getMousePosition(e){
    //setMouseStatePosition([e.pageX,e.pageY])
    mousePosition = [e.pageX,e.pageY]
  }

    useEffect(() => {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d")
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      context.fillStyle = "rgb(0,0,0)"; 
      context.fillRect(0, 0, 500, 500);
      let particleMaterial
      for (let x = 0; x < renderGrid.length; x++) {
        for (let y = 0; y < renderGrid[x].length; y++) {
          particleMaterial = renderGrid[x][y]
          if(particleMaterial > 0){
            if(particleMaterial == 1)
            {
              context.fillStyle = "#aaaaaa";
            }
            else if(particleMaterial == 2)
            {
              context.fillStyle = "#f6d7b0"
            }
            context.fillRect(x*pixelSize,y*pixelSize,pixelSize,pixelSize);
          }
        }
      }
    }, [renderGrid]);
  
    //useEffect(() =>{
    //  createGrid()
    //},[])
    useFrameLoop((time,deltaTime) => {
        //logic
        //console.log(mousePosition)
        checkMouseDown()
        grid.updateDeltaTime(deltaTime)
        grid.updateGrid(deltaTime,time)
        setRenderGrid(grid.getGrid())
        setTime(time)
        setDeltaTime(deltaTime)
    });
  
    return(<div className="particlesim-container">
        <p>{time}</p>
        <p>{deltaTime}</p>
        <canvas 
        onMouseOver={(e) => {getMousePosition(e)}} 
        onTouchStart={(e) => { getMousePosition(e); mouseDown=true}} 
        onTouchEnd={(e) => { getMousePosition(e); mouseDown=false}}
        onMouseMove={(e) => getMousePosition(e)} 
        onMouseDown={(e) => {getMousePosition(e);mouseDown = true}} 
        onMouseUp={() => {mouseDown=false;clickReleased=true}} 
        ref={canvasRef} />
    </div>)
}
export default ParticleSim