import React, {useState, useEffect, useRef} from "react";
import "./css/canvas.scss"
import Victor from "victor";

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

const useFrameTime = () => {
  const [frameTime, setFrameTime] = useState(performance.now());
  React.useEffect(() => {
    let frameId;
    const frame = (time) => {
      setFrameTime(time);
      frameId = requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  console.log(frameId)
    return () => cancelAnimationFrame(frameId);
  }, []);
  return frameTime;
};

function PowderSimWithPhysics(){
  const canvasRef = useRef(null);
  const [pixels,setPixels] = useState([]);
  const [grid,setGrid] = useState([]);
  //const [collisionGrid,setCollisionGrid] = useState([]);
  const [emptyGrid,setEmptyGrid] = useState([]);
  let collisionGrid = []
  const [mouseDown,setMouseDown] = useState(false)
  const [clickReleased,setClickReleased] = useState(true)
  const [autoClick,setAutoClick] = useState(true)
  const [mouseStatePosition,setMouseStatePosition] = useState([])
  const [msByFrame,setMsByFrame] = useState(20)
  // const [context,setContext] = useState();
   const frameTime = useFrameTime();
   const [lastFrameTime, setLastFrameTime] = React.useState(0);
    // setTime(performance.now());
  // const displayTime = frameTime;
  
  const [pixelSize,setPixelSize] = useState(2)
  const [canvasWidth,setCanvasWidth] = useState(500)
  const [canvasHeight,setCanvasHeight] = useState(500)
  const [currentMaterial,setCurrentMaterial] = useState(2)
  const [cursorSize,setCursorSize] = useState(1)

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
    setEmptyGrid(tempGrid)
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

  function AddSlowParticleToCollisionGrid(fx,fy,ox,oy){
    if(fx <0){fx = 0}
    if(fx>=rowCount){fx=rowCount-1}
    if(fy<0){fy = 0}
    if(fy>=columnCount){fy=columnCount-1}

    if(collisionGrid[fx][fy] != undefined){
      collisionGrid[fx][fy].push(new Victor(ox,oy))
    }
    else
    {
      collisionGrid[fx][fy] = [new Victor(ox,oy)]
    }
  }

  function FillCollisionGrid(tempGrid,x,y){
    const Particle = tempGrid[x][y]
    const ParticleTruePosition = [Particle[1][0],Particle[1][1]]
    const ParticleVelocity = [Particle[2][0],Particle[2][1]]
    const positionPlusVelocity =[Particle[1][0]+Particle[2][0],Particle[1][1]+Particle[2][1]]
    const positionPlusVelocityRounded = [Math.round(Particle[1][0]+Particle[2][0]),Math.round(Particle[1][1]+Particle[2][1])]
    
    const ParticleRoundedFinalDistanceX = Math.abs(positionPlusVelocityRounded[0] - x) 
    const ParticleRoundedFinalDistanceY = Math.abs(positionPlusVelocityRounded[1] - y)
    if(ParticleRoundedFinalDistanceX < 2 || ParticleRoundedFinalDistanceY < 2)
    {
      AddSlowParticleToCollisionGrid(positionPlusVelocityRounded[0],positionPlusVelocityRounded[1],x,y)
      //if(collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] != undefined){
      //  collisionGrid.push([x,y])
      //}
      //else
      //{
      //  collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] = [x,y]
      //}
    } else{
      if(positionPlusVelocityRounded[0] <0){positionPlusVelocityRounded[0] = 0}
      if(positionPlusVelocityRounded[0] >= rowCount){positionPlusVelocityRounded[0] = rowCount-1}
      if(positionPlusVelocityRounded[1] < 0){positionPlusVelocityRounded[1] = 0}
      if(positionPlusVelocityRounded[1] >= columnCount){positionPlusVelocityRounded[1] = columnCount-1}
      collisionGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]] = [new Victor [x,y]]
    }
  }
  function checkCollisions(tempGrid){
      for (let x = 0; x < columnCount; x++)
      {
        collisionGrid[x].forEach((e,y) => {
          if(e.length > 1)
          {
            solveCollision(tempGrid,x,y)
          }
        })
      }
  }
  function solveCollision(tempGrid,x,y){
    console.log(collisionGrid[x][y][0].x)
    const particle1 = tempGrid[collisionGrid[x][y][0].x][collisionGrid[x][y][0].y]
    const particle2 = tempGrid[collisionGrid[x][y][1].x][collisionGrid[x][y][1].y]
    const particle1Velocity = new Victor (particle1[2][0],particle1[2][1]);
    const particle2Velocity = new Victor (particle2[2][0],particle2[2][1]);
    const newParticle1Velocity = particle1Velocity.add(particle2Velocity)
    const newParticle2Velocity = particle2Velocity.add(particle1Velocity)
    particle1[2][0] = newParticle1Velocity.x
    particle1[2][1] = newParticle1Velocity.y
    particle2[2][0] = newParticle2Velocity.x
    particle2[2][1] = newParticle2Velocity.y
    tempGrid[collisionGrid[x][y][0].x][collisionGrid[x][y][0].y] = particle1
    tempGrid[collisionGrid[x][y][1].x][collisionGrid[x][y][0].y] = particle2
  }


  function manageSand2(tempGrid,x,y){
    const sandParticle = tempGrid[x][y]
    const sandParticleTruePosition = [sandParticle[1][0],sandParticle[1][1]]
    const sandParticleVelocity = [sandParticle[2][0],sandParticle[2][1]]
    const positionPlusVelocity =[sandParticle[1][0]+sandParticle[2][0],sandParticle[1][1]+sandParticle[2][1]]
    const positionPlusVelocityRounded = [Math.round(sandParticle[1][0]+sandParticle[2][0]),Math.round(sandParticle[1][1]+sandParticle[2][1])]
    
    const sandParticleRoundedFinalDistanceX = Math.abs(positionPlusVelocityRounded[0] - x) 
    const sandParticleRoundedFinalDistanceY = Math.abs(positionPlusVelocityRounded[1] - y)
    if(sandParticleRoundedFinalDistanceX < 2 || sandParticleRoundedFinalDistanceY < 2)
    {
      if(collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] != undefined){
        collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] = ([...collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]],[x,y]])
        //collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]].push([x,y])
      }
      else
      {
        collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] = [x,y]
      }
    } else{
      collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] = [x,y]
    }


    //if(sandParticleVelocity[0] > sandParticleVelocity[1])
    //{
    //  if(sandParticleVelocity[0] > 2){
    //    
    //      sandParticle[4] = []
    //    for(let xx = 0 ; xx <= Math.round(sandParticleVelocity[0]) ; xx++)
    //    {
    //      sandParticle[4].push([x+xx,y+Math.round(sandParticleVelocity[1])])
    //      if(collisionGrid[x+xx,y+Math.round(sandParticleVelocity[1])] != 0)
    //      {
    //        console.log("collision")
    //      }
    //    }
    //  } 
    //  else{
    //    sandParticle[4] = positionPlusVelocityRounded
    //  }
    //} else if(sandParticleVelocity[0] < sandParticleVelocity[1])
    //{
    //  if(sandParticleVelocity[1] > 2){
    //    
    //      sandParticle[4] = []
    //    for(let xx = 0 ; xx <= Math.round(sandParticleVelocity[1]) ; xx++)
    //    {
    //      sandParticle[4].push([x+xx,y+Math.round(sandParticleVelocity[1])])
    //    }
    //  } 
    //  else{
    //    sandParticle[4] = positionPlusVelocityRounded
    //  }
    //} else{
    //  if(sandParticleVelocity[0] > 2){
    //    
    //      sandParticle[4] = []
    //    for(let xx = 0 ; xx <= Math.round(sandParticleVelocity[0]) ; xx++)
    //    {
    //      sandParticle[4].push([x+xx,y+xx])
    //    }
    //  } 
    //  else{
    //    sandParticle[4] = positionPlusVelocityRounded
    //  }
    //}
    //sandParticle[4].forEach((sp) => {
    //  if(tempGrid[sp[0],sp[1]] != 0)
    //  {
//
    //  }
    //})
    if(tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]] == 0)
    {
      tempGrid[x][y] = 0
      sandParticle[1] = [positionPlusVelocity[0],positionPlusVelocity[1]]
      sandParticle[2] = [sandParticle[2][0],sandParticle[2][1]+(2/msByFrame)]
      tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]] = sandParticle
    }
  }

  function updateGrid(){
    if(grid)
    {
      let tempGrid = [...grid]
      //setCollisionGrid([...emptyGrid])
      for (let x = 0; x < columnCount; x++)
      {
        collisionGrid[x] = [];
      }
      //let tempGrid = grid
      let particle = [0,1]
      //console.log(tempGrid)
      for (let x = 0; x < columnCount; x++)
      {
        for (let y = rowCount; y >= 0; y--)
        {
          //particle = tempGrid[x][y]
          if(tempGrid[x][y] == 0 || !tempGrid[x][y])
          {
            particle = 0
          } else {
            particle = tempGrid[x][y]
            if(particle[0] == 1){
              AddSlowParticleToCollisionGrid(x,y,x,y)
            }
            if(particle[0] > 1)
            {
              FillCollisionGrid(tempGrid,x,y)
              if(particle[0] == 2)
              {
                //FillCollisionGrid(tempGrid,x,y)
              }

            }
          }
        }
      }
      //checkCollisions(tempGrid)
      for (let x = 0; x < columnCount; x++)
      {
        for (let y = rowCount; y >= 0; y--)
        {
          if(tempGrid[x][y] == 0 || !tempGrid[x][y])
          {
            particle = 0
          } else {
            particle = tempGrid[x][y]
            moveParticles(tempGrid,x,y)
          }
        }
      }
      setGrid(tempGrid);
    }
  }

  function moveParticles(tempGrid,x,y){
    const Particle = tempGrid[x][y]
    const ParticleTruePosition = [Particle[1][0],Particle[1][1]]
    const ParticleVelocity = [Particle[2][0],Particle[2][1]]
    const positionPlusVelocity =[Particle[1][0]+Particle[2][0],Particle[1][1]+Particle[2][1]]
    const positionPlusVelocityRounded = [Math.floor(Particle[1][0]+Particle[2][0]),Math.floor(Particle[1][1]+Particle[2][1])]
    console.log(positionPlusVelocityRounded)
if(tempGrid[Math.max(positionPlusVelocityRounded[0],columnCount-1)][Math.max(positionPlusVelocityRounded[1],rowCount-1)] == 0)
    {
      tempGrid[x][y] = 0
      Particle[1] = [positionPlusVelocity[0],positionPlusVelocity[1]]
      Particle[2] = [Particle[2][0],Particle[2][1]+(0.5/msByFrame)]
      tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]] = Particle
    } 

  //  if(positionPlusVelocityRounded[1]>249)
  //  {
  //    console.log(Particle[2])
  //    console.log(ParticleTruePosition[1])
  //    Particle[2] = [Particle[2][0],(249-ParticleTruePosition[1])]
  //    tempGrid[x][y] = 0
  //    tempGrid[positionPlusVelocityRounded[0]][249] = Particle
  //  }
//
  //  if(tempGrid[Math.max(positionPlusVelocityRounded[0],columnCount-1)][Math.max(positionPlusVelocityRounded[1],rowCount-1)] == 0)
  //  {
  //    tempGrid[x][y] = 0
  //    Particle[1] = [positionPlusVelocity[0],positionPlusVelocity[1]]
  //    Particle[2] = [Particle[2][0],Particle[2][1]+(2/msByFrame)]
  //    tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]] = Particle
  //  } 
  //  else if (ParticleVelocity[1] > 1.5){
  //    if(tempGrid[Math.max(positionPlusVelocityRounded[0],columnCount-1)][Math.max(positionPlusVelocityRounded[1]-1,rowCount-1)] == 0)
  //    {
  //      tempGrid[x][y] = 0
  //      Particle[2] = [Particle[2][0],0]
  //      tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]-1] = Particle
//
  //    } else if (tempGrid[Math.max(positionPlusVelocityRounded[0],columnCount-1)][Math.max(positionPlusVelocityRounded[1]-2,rowCount-1)] == 0)
  //    {
  //      tempGrid[x][y] = 0
  //      Particle[2] = [Particle[2][0],0]
  //      tempGrid[positionPlusVelocityRounded[0]][positionPlusVelocityRounded[1]-2] = Particle
//
  //    }
  //  }
  //  else if(tempGrid[Math.max(positionPlusVelocityRounded[0],columnCount-1)][Math.max(positionPlusVelocityRounded[1],rowCount-1)] != 0)
  //  {
  //    Particle[2] = [0,-30]
  //    tempGrid[x][y] = Particle
  //  }
  //  else
  //  {
  //      tempGrid[x][y] = 0
  //      tempGrid[x][y+1] = Particle
  //    console.log("dtokpokepofk")
  //    Particle[2] = [0,0]
  //  }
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
      //console.log(collisionGrid)
      //console.log(collisionGrid[3][5].length)
      //collisionGrid[3][5]= [... collisionGrid[3][5],[7,8]]
      //console.log(collisionGrid[3][5].length)
//
      //console.log(collisionGrid)
      tempGrid[x][y] = [currentMaterial,[x,y],[1,2],[0,0],[0,0]];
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
    let particle
    for (let x = 0; x < grid.length; x++) {
      for (let y = 0; y < grid[x].length; y++) {
        particle = grid[x][y]
        if(particle[0] > 0){
          if(particle[0] == 1)
          {
            context.fillStyle = "#aaaaaa";
          }
          else if(particle[0] == 2)
          {
            context.fillStyle = "#f6d7b0"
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
  }, msByFrame);

  function mouseOverHandle(e){
    setMouseStatePosition([e.pageX,e.pageY])
  }
  
  return(
    <div className="canvas-container">
        {/* <Timer /> */}
        <p>powdersim with physics</p>
        <p>{frameTime}</p>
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
export default PowderSimWithPhysics