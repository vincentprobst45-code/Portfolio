import React, {useState, useEffect, useRef} from "react";
import "./css/canvas.scss"

function useInterval(callback, delay) {
  const savedCallback = useRef();

  // Remember the latest function.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval.
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}


function Canvas(){

  const canvasRef = useRef(null);
  const [pixels,setPixels] = useState([]);
  const [grid,setGrid] = useState([]);
  const [mouseDown,setMouseDown] = useState(false)
  const [clickReleased,setClickReleased] = useState(true)
  const [autoClick,setAutoClick] = useState(true)
  const [mouseStatePosition,setMouseStatePosition] = useState([])
  // const [context,setContext] = useState();
  // const frameTime = useFrameTime();
   const [lastFrameTime, setLastFrameTime] = React.useState(0);
    // setTime(performance.now());
  // const displayTime = frameTime;
  
  const [pixelSize,setPixelSize] = useState(5)
  const [canvasWidth,setCanvasWidth] = useState(500)
  const [canvasHeight,setCanvasHeight] = useState(500)
  const [currentMaterial,setCurrentMaterial] = useState(2)
  const [cursorSize,setCursorSize] = useState(3)

  let columnCount = canvasWidth / pixelSize;
  let rowCount = canvasHeight / pixelSize;
  const config = {
    "columnCount" : 50,
    "rowCount" : 50,
    "pixelSize" : 5,
  }

  function createGrid(){
    let tempGrid = [...grid]
    for (let x = 0; x < columnCount; x++)
    {
      tempGrid[x] = [];
      for (let y = 0; y< rowCount; y++)
      {
        tempGrid[x][y] = 0;
      }
    }
    setGrid(tempGrid);
  }

  function propagateWakeUp(tempGrid,x,y){
    if(y+1<rowCount)
    {  
      if(tempGrid[x][y+1] == 20)
      {
        tempGrid[x][y+1] = 2
      }
      if(x+1<columnCount)
      {
        if(tempGrid[x+1][y+1] == 20)
        {
          tempGrid[x+1][y+1] = 2
        }
      }
      if(x-1>=0)
      {
        if(tempGrid[x-1][y+1] == 20)
        {
          tempGrid[x-1][y+1] = 2
        }
      }
    }
    if(y-1>0)
    {  
      if(tempGrid[x][y-1] == 20)
      {
        tempGrid[x][y-1] = 2
      }
      if(x+1<columnCount)
      {
        if(tempGrid[x+1][y-1] == 20)
        {
          tempGrid[x+1][y-1] = 2
        }
      }
      if(x-1>=0)
      {
        if(tempGrid[x-1][y-1] == 20)
        {
          tempGrid[x-1][y-1] = 2
        }
      }
    }
    if(x+1<columnCount)
    {
      if(tempGrid[x+1][y] == 20)
      {
        tempGrid[x+1][y] = 2
      }
    }
    if(x-1>=0)
    {
      if(tempGrid[x-1][y] == 20)
      {
        tempGrid[x-1][y] = 2
      }
    }
  }
  function manageSand(tempGrid,x,y)
  {
    let cantMove = true;
    if(y+1<rowCount)
    {
      if(tempGrid[x][y+1] == 1)
      {
        cantMove = true;
      }
      else if(tempGrid[x][y+1] == 0)
      {
        tempGrid[x][y] = 0;
        tempGrid[x][y+1] = 2
        cantMove = false;
      }
      else if(tempGrid[x][y+1] == 2 || tempGrid[x][y+1] == 20) 
      {
        if (Math.random()>0.5)
        {
          if(x+1<columnCount)
          {
            if(tempGrid[x+1][y+1] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y+1] = 2
              cantMove = false;
            }
          }
          else if (x-1 >= 1)
          {
            if(tempGrid[x-1][y+1] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y+1] = 2
              cantMove = false;
            }
          } else {
            cantMove = true
          }
        }
        else
        {
          if (x-1 >= 0)
          {
            if(tempGrid[x-1][y+1] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y+1] = 2
              cantMove = false;
            }
          }
          else if(x+1<columnCount)
          {
            if(tempGrid[x+1][y+1] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y+1] = 2
              cantMove = false;
            }
          } else {
            cantMove = true
          }
        }
      }
    }
    else 
    {
        cantMove = true
    }
    if(cantMove)
    {
      //tempGrid[x][y] = 20
    }
    else {
      //propagateWakeUp(tempGrid,x,y)
    }
    
  }
  
  function manageWater(tempGrid,x,y)
  {
    let cantMove = true;
    if(y+1<rowCount)
    {
      if(tempGrid[x][y+1] == 1)
      {
        cantMove = true;
      }
      else if(tempGrid[x][y+1] == 0)
      {
        tempGrid[x][y] = 0;
        tempGrid[x][y+1] = 3
        cantMove = false;
      }
      else if(tempGrid[x][y+1] == 3 || tempGrid[x][y+1] == 30) 
      {
        if (Math.random()>0.5)
        {
          if(x+1<columnCount)
          {
            if(tempGrid[x+1][y+1] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y+1] = 3
              cantMove = false;
            } else if (tempGrid[x+1][y] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y] = 3
              cantMove = false;
            }
          }
          else if (x-1 >= 1)
          {
            if(tempGrid[x-1][y+1] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y+1] = 3
              cantMove = false;
            } else if(tempGrid[x-1][y] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y] = 3
              cantMove = false;
            }
          } else {
            cantMove = true
          }
        }
        else
        {
          if (x-1 >= 0)
          {
            if(tempGrid[x-1][y+1] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y+1] = 3
              cantMove = false;
            } else if(tempGrid[x-1][y] == 0)
            {
              tempGrid[x][y] = 0;
              tempGrid[x-1][y] = 3
              cantMove = false;
            }
          }
          else if(x+1<columnCount)
          {
            if(tempGrid[x+1][y+1] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y+1] = 3
              cantMove = false;
            } else if(tempGrid[x+1][y] == 0)
            {
              tempGrid[x][y] = 0
              tempGrid[x+1][y] = 3
              cantMove = false;
            }
          } else {
            cantMove = true
          }
        }
      }
    }
    else 
    {
        cantMove = true
    }
  }

  function manageSand2(){
    let action = "fallDown"

  }

  function updateGrid(){
    if(grid)
    {
      let tempGrid = [...grid]
      for (let x = 0; x < columnCount; x++)
      {
        for (let y = rowCount; y >= 0; y--)
        {
          if(tempGrid[x][y] > 1)
          {
            if(tempGrid[x][y] == 2)
            {
              manageSand(tempGrid,x,y)
            }
            else if (tempGrid[x][y] == 3)
            {
              manageWater(tempGrid,x,y)
            }
            
          }
        }
      }
      setGrid(tempGrid);
    }
  }

  function updatePixels(){
    if(pixels.length > 1) {
      const sortedpixels = pixels.sort((a,b) => b[1] - a[1])
      setPixels(() => {
        sortedpixels.forEach(pixel => {
          pixel[1] -= 10;
        });
      });
    } else if (pixels.length > 0) {
    } 
  }
   
  function addPixelToGrid(x,y){
    let tempGrid = [...grid]
    //if(pixels.length>0)
    //{
    //    let found = false
    //  pixels.forEach(pixel => {
    //    if(pixel[0] == x && pixel[1] == y)     
    //      {
    //        found = true;
    //      } 
    //  });
    //    if(!found)
    //    {
    //      setPixels((pixels) =>[...pixels,[x,y]])
    //    }
    //} else {
      
      tempGrid[x][y] = currentMaterial;
    //}
    setGrid(tempGrid);
  }

  function addPixel(x,y){
    if(pixels.length>0)
    {
        let found = false
      pixels.forEach(pixel => {
        if(pixel[0] == x && pixel[1] == y)     
          {
            found = true;
          } 
      });
        if(!found)
        {
          setPixels((pixels) =>[...pixels,[x,y]])
        }
    } else {
          setPixels([[x,y]])
          // setPixels("lol")
    }
  }

  function handleclick(e){
  // context.fillStyle= "green"
  // context.fillRect(Math.round(e.offsetX/10)*10,Math.round(e.offsetY/10)*10,10,10)
  addPixelToGrid(Math.round((e.pageX-e.target.offsetLeft)/10),Math.round((e.pageY-e.target.offsetTop)/10))
  //setPixels([1,2,3])
//     setPixels((pixels) => {
//     return pixels + 1;
//   });
  }

  function checkMouseDown(){
    if(mouseDown)
    {
      if(autoClick){
        let positionX = Math.floor((mouseStatePosition[0]-canvasRef.current.offsetLeft)/pixelSize)
        let positionY = Math.floor((mouseStatePosition[1]-canvasRef.current.offsetTop)/pixelSize)
        if(cursorSize == 1){
          addPixelToGrid(positionX,positionY)
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  addPixelToGrid(Math.round(positionX+x),Math.round(positionY+y))
                }
              }
            }
          }
        }
      } else if(clickReleased) {
        setClickReleased(false)
        let positionX = Math.floor((mouseStatePosition[0]-canvasRef.current.offsetLeft)/pixelSize)
        let positionY = Math.floor((mouseStatePosition[1]-canvasRef.current.offsetTop)/pixelSize)
        if(cursorSize == 1){
          addPixelToGrid(positionX,positionY)
        } else {
          for(let x = -cursorSize/2; x<= cursorSize/2 ; x++)
          {
            for(let y = -cursorSize/2; y<= cursorSize/2 ; y++)
            {
              if(positionX+x>=0 && positionX+x<rowCount && positionY+y >=0 && positionY+y<columnCount)
              {
                if(Math.pow(x,2)+Math.pow(y,2) < Math.pow(((cursorSize+0.5)/2),2))
                {
                  addPixelToGrid(Math.round(positionX+x),Math.round(positionY+y))
                }
              }
            }
          }
        }
      } 
    }
  }

  function getMousePosition(e){
    setMouseStatePosition([e.pageX,e.pageY])
  }

  function changePixelSize(){
    setPixelSize(document.querySelector(".pixel-size-input").value)
    resetGrid()
  }
  function changeCanvasWidth(){
    setCanvasWidth(document.querySelector(".canvas-width-input").value)
    resetGrid()
  }
  function changeCanvasHeight(){
    setCanvasHeight(document.querySelector(".canvas-height-input").value)
    resetGrid()
  }
  function resetGrid(){
    columnCount = canvasWidth / pixelSize;
    rowCount = canvasHeight / pixelSize;
    createGrid()
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d")
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    context.fillStyle = "rgb(0,0,0)"; 
    context.fillRect(0, 0, 500, 500);

    for (let x = 0; x < grid.length; x++) {
      for (let y = 0; y < grid[x].length; y++) {
        if(grid[x][y] > 0){
          if(grid[x][y] == 1)
          {
            context.fillStyle = "#aaaaaa";
          }
          else if(grid[x][y] == 2 || grid[x][y] == 20)
          {
            context.fillStyle = "#f6d7b0"
          }
          else if(grid[x][y] == 3 || grid[x][y] == 30)
          {
            context.fillStyle = "blue"
          }
          context.fillRect(x*pixelSize,y*pixelSize,pixelSize,pixelSize);
        }
      }
    }
  }, [grid]);

  useEffect(() =>{
    createGrid()
  },[])

    useInterval(() => {
    // Your custom logic here
    updateGrid()
    checkMouseDown()
  }, 20);

  function mouseOverHandle(e){
    setMouseStatePosition([e.pageX,e.pageY])
  }
  
  return(
    <div className="canvas-container">
        {/* <Timer /> */}
        <p>powdersim</p>
        <canvas 
        onMouseOver={(e) => {mouseOverHandle(e)}} 
        onTouchStart={(e) => { getMousePosition(e); setMouseDown(true)}} 
        onMouseMove={(e) => mouseOverHandle(e)} 
        onMouseDown={(e) => {setMouseDown(true);getMousePosition(e);checkMouseDown(e)}} 
        onMouseUp={() => {setMouseDown(false);setClickReleased(true)}} 
        ref={canvasRef} />
        <form></form>
        <label for="pixel-size">Pixel size : </label>
        <input name="pixel-size" className="pixel-size-input" type="text" placeholder={pixelSize} defaultValue={pixelSize} />
        <button onClick={() => {changePixelSize()}}>Apply</button>
        <label for="canvas-width">Canvas width : </label>
        <input name="canvas-width" className="canvas-width-input" type="text" placeholder={canvasWidth} defaultValue={canvasWidth}/>
        <button onClick={() => {changeCanvasWidth()}}>Apply</button>
        <label for="canvas-height">Canvas width : </label>
        <input name="canvas-height" className="canvas-height-input" type="text" placeholder={canvasHeight} defaultValue={canvasHeight}/>
        <button onClick={() => {changeCanvasHeight()}}>Apply</button>
        <button onClick={() => {setCurrentMaterial(0)}}>Eraser</button>
        <button onClick={() => {setCurrentMaterial(1)}}>Metal</button>
        <button onClick={() => {setCurrentMaterial(2)}}>Sand</button>
        <button onClick={() => {setCurrentMaterial(3)}}>Water</button>
        <button onClick={() => {setAutoClick(!autoClick)}}>Auto click</button>
        <button onClick={() => {setCursorSize(Math.max(cursorSize+1),10)}}>Cursor size +</button>
        <button onClick={() => {setCursorSize(Math.min(cursorSize-1),1)}}>Cursor size -</button>
        <span>Size : {cursorSize}</span>

    </div>)
}
export default Canvas