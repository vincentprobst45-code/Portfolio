
import Victor from "victor";
// import * as THREE from "three"
// import { cloneElement } from "react";
// import { toneMappingExposure } from "three/tsl";
// import { UNSAFE_hydrationRouteProperties } from "react-router";

let grid = []
let collisionGrid = []
let emptyGrid = []
let tempGrid = []
let currentMaterial = 2
let columnCount = 0
let rowCount = 0;
let nextPixelToAdd = 0;
let addPixelDelay = 0
let mapCollisionGrid = new Map([])
let collisionsToSolve = []
let timeDilation = .03;
let particlesNextPosition = []

  export function createGrid(canvasWidth,canvasHeight,pixelSize){
    console.log("create")
    
    columnCount = canvasWidth / pixelSize;
    rowCount = canvasHeight / pixelSize;
    tempGrid = []
    for (let x = 0; x < columnCount; x++)
    {
      tempGrid[x] = [];
      for (let y = 0; y< rowCount; y++)
      {
        tempGrid[x][y] = 0;
      }
    }
    //setGrid(tempGrid);
    grid = JSON.parse(JSON.stringify(tempGrid));
    emptyGrid = JSON.parse(JSON.stringify(tempGrid));
    //grid = tempGrid.slice();
    //emptyGrid = tempGrid.slice();
    //setEmptyGrid(tempGrid)
  }
  export function getColumnCount(){
    return columnCount
  }
  export function getGrid(){
    return JSON.parse(JSON.stringify(grid))
  }
    export function setNextPixelToAdd(x,y){
        tempGrid = JSON.parse(JSON.stringify(grid));
        //tempGrid[x][y] = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
        if(x >= 0 && x < columnCount && y >= 0 && y < rowCount)
        {
            if(tempGrid[x][y][0] != currentMaterial)
            {
                //tempGrid[x][y] = [currentMaterial,[x,y],[1,0],[0,0],[0,0]];
                nextPixelToAdd = [currentMaterial,[x,y],[0,0],[0,0],[0,0]];
            }
        }
        //let llol = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
        grid = JSON.parse(JSON.stringify(tempGrid));
        //setGrid(tempGrid);
    }
    export function addPixelToGrid(){
        tempGrid = JSON.parse(JSON.stringify(grid));
        const x = nextPixelToAdd[1][0]
        const y = nextPixelToAdd[1][1]
        //tempGrid[x][y] = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
        if(x >= 0 && x < columnCount && y >= 0 && y < rowCount)
        {
            if(tempGrid[x][y][0] != currentMaterial)
            {
                tempGrid[x][y] = nextPixelToAdd;
                nextPixelToAdd = undefined
                //nextPixelToAdd = [currentMaterial,[x,y],[1,0],[0,0],[0,0]];
            }
        }
        //let llol = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
        grid = JSON.parse(JSON.stringify(tempGrid));
        //setGrid(tempGrid);
        console.log(grid)
        console.log(collisionGrid)
    }
    export function updateGrid(deltaTime,time){
        deltaTime = deltaTime*timeDilation
        mapCollisionGrid.clear()
        particlesNextPosition = []
        tempGrid = JSON.parse(JSON.stringify(grid));
      if(tempGrid.length > 0)
      {
        if(nextPixelToAdd){
            addPixelDelay +=deltaTime;
            if(addPixelDelay >= 20){
                addPixelToGrid(nextPixelToAdd)
                addPixelDelay = 0
            }
        }

        
        let particle
       

        //let tempGrid = [...grid]
        //setCollisionGrid([...emptyGrid])
        collisionGrid = JSON.parse(JSON.stringify(emptyGrid));
        //console.log(emptyGrid)
        collisionsToSolve = []
        //for (let x = 0; x < columnCount; x++)
        //{
        //  collisionGrid[x] = [];
        //}
        //console.log(collisionGrid)
        //let tempGrid = grid
        //let particle = [0,1]
        //let particle
        for (let x = 0; x < columnCount; x++)
        {
          for (let y = rowCount-1; y >= 0; y--)
          {
            //particle = tempGrid[x][y]
            if(tempGrid[x][y] == 0 || !tempGrid[x][y])
            {
              particle = 0
            } else {
              particle = tempGrid[x][y]
              if(particle[0] == 1){
                //AddSlowParticleToCollisionGrid(x,y,x,y)
              }
              if(particle[0] > 1)
              {
                //FillCollisionGrid(tempGrid,x,y)
                if(particle[0] == 2)
                {
                  FillCollisionGrid(tempGrid,x,y)
                }

              }
            }
          }
        }
        //checkCollisions(tempGrid)
        for (let x = 0; x < columnCount; x++)
        {
          for (let y = rowCount-1; y >= 0; y--)
          {
            if(tempGrid[x][y] == 0 || !tempGrid[x][y])
            {
              particle = 0
            } else {
              particle = tempGrid[x][y]
              moveParticles(tempGrid,x,y,deltaTime)
            }
          }
        }
        //mapCollisionGrid.clear()
        //mapCollisionGrid.set([12,24],[12,24])
        //mapCollisionGrid.set([15,24],[15,24])
        //mapCollisionGrid.set([12,24],[12,23])
        //mapCollisionGrid.set([15,24],[15,23])
        //console.log(mapCollisionGrid.keys())
        //const iterator = mapCollisionGrid.keys()
        //console.log(iterator.next().value)
        if(collisionsToSolve.length > 0)
        {
            //console.log(collisionsToSolve)
        }
        grid = JSON.parse(JSON.stringify(tempGrid));
        //console.log(grid[24][23])
        //console.log(grid[24][24])
            //console.log(collisionGrid)
            //setGrid(tempGrid);
        //setGrid(tempGrid);
      }
    }
    export function moveParticles(tempGrid,x,y,deltaTime){
        //grid = JSON.parse(JSON.stringify(tempGrid));
        let Particle = JSON.parse(JSON.stringify(tempGrid[x][y]));
        let ParticleTruePosition = new Victor(Particle[1][0],Particle[1][1]);
        let ParticleVelocity = new Victor(Particle[2][0]*(deltaTime),Particle[2][1]*(deltaTime));
        let positionPlusVelocity = ParticleTruePosition.add(ParticleVelocity);
        let positionPlusVelocityRounded = new Victor(Math.round(positionPlusVelocity.x), Math.round(positionPlusVelocity.y));
        let gravity = (0.1*deltaTime)
        if(positionPlusVelocityRounded.x != x || positionPlusVelocityRounded.y != y)
        {
            if(positionPlusVelocityRounded.x >= 0 && positionPlusVelocityRounded.x < columnCount && positionPlusVelocityRounded.y >= 0 && positionPlusVelocityRounded.y < rowCount)
            {
                //console.log(collisionGrid[24][24])
                //if(positionPlusVelocityRounded.x == 24 && positionPlusVelocityRounded.y == 24)
                //    {
                //        console.log("EEEEEEEEEEEEEEEEEEEEEEEEEEE")
                //    } 
                //if(collisionGrid[24][24] != 0)
                //{
                //    console.log("ddddddddddddddddddddd")
                //}
                if(collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] != 0)
                {
                    collisionsToSolve.push(tempGrid[x][y],collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y])
                    solveCollision(Particle,collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y],deltaTime,tempGrid)
                    console.log(collisionsToSolve)
                } else {
                    collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] = Particle
                }
                  tempGrid[x][y] = 0
                  Particle[1] = [positionPlusVelocity.x,positionPlusVelocity.y]
                  Particle[2] = [Particle[2][0],Particle[2][1]+gravity]
                  tempGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] = Particle
            } else {
                if (positionPlusVelocityRounded.y > rowCount-1){
                    const dif = Math.min(ParticleTruePosition.y - rowCount-1,rowCount-1 - ParticleTruePosition.y);
                    Particle[1] = [positionPlusVelocity.x,rowCount-1]
                    Particle[2] = [Particle[2][0],Particle[2][1]+gravity+(dif*deltaTime)]
                    tempGrid[x][y] = Particle

                } else if (positionPlusVelocityRounded.x < 0){
                    const dif = ParticleTruePosition.x;
                    ParticleVelocity.y += dif;

                } else if(positionPlusVelocityRounded.x > columnCount){
                    const dif = ParticleTruePosition.x - columnCount;
                    ParticleVelocity.y += dif;

                } else if(positionPlusVelocityRounded.y < 0){
                    const dif = ParticleTruePosition.y;
                    ParticleVelocity.y += dif;
                }
            }
        } else {
            Particle[1] = [positionPlusVelocity.x,positionPlusVelocity.y]
            Particle[2] = [Particle[2][0],Particle[2][1]+gravity]
            tempGrid[x][y] = Particle
            collisionGrid[x][y] = Particle
        }
    }

    export function AddSlowParticleToCollisionGrid(fx,fy,ox,oy){
        console.log("addwlos")
      if(fx <0){fx = 0}
      if(fx>=rowCount){fx=rowCount-1}
      if(fy<0){fy = 0}
      if(fy>=columnCount){fy=columnCount-1}

      //mapCollisionGrid.set([fx,fy],[ox,oy])

      if(collisionGrid[fx][fy] != undefined){
        //collisionGrid[fx][fy].push(new Victor(ox,oy))
        //collisionsToSolve.push(new Victor(ox,oy))
        //collisionsToSolve.push(collisionGrid[fx][fy].x,collisionGrid[fx][fy].y)
        console.log("NEEPZFOZNFZOZOIEFNAZOIFNAZAZOIEFNEIOZAOIFNAZOEFINAZOFINAEOFINAOEFINAEORFINAEOFIN")
      }
      else
      {
        //collisionsToSolve.push(new Victor(ox,oy))
        //collisionsToSolve.push(collisionGrid[fx][fy].x,collisionGrid[fx][fy].y)
        collisionGrid[fx][fy] = new Victor(ox,oy)
        //console.log(collisionGrid)
      }
    }

    export function FillCollisionGrid(tempGrid,x,y,deltaTime){

        const Particle = tempGrid[x][y];
        const ParticleTruePosition = new Victor(Particle[1][0],Particle[1][1]);
        const ParticleVelocity = new Victor(Particle[2][0]*(deltaTime),Particle[2][1]*(deltaTime));
        const positionPlusVelocity = ParticleTruePosition.add(ParticleVelocity);
        const positionPlusVelocityRounded = new Victor(Math.round(positionPlusVelocity.x), Math.round(positionPlusVelocity.y));
        if(positionPlusVelocityRounded.x >= 0 && positionPlusVelocityRounded.x < columnCount && positionPlusVelocityRounded.y >= 0 && positionPlusVelocityRounded.y < rowCount)
        {
            //console.log(collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y])
            //console.log(collisionGrid[24][24])
            if(positionPlusVelocityRounded.x != x && positionPlusVelocityRounded.y != y)
            {
                console.log("INCROEZUGBOFQ")
            }
            if(collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] != 0)
            {
                console.log("ol")
                console.log(collisionGrid)
                collisionsToSolve.push(tempGrid[x][y],collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y])
            }
            else 
            {
                collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] = [x,y]
            }
        }

    //    const Particle = tempGrid[x][y];
    //    const ParticleTruePosition = new Victor(Particle[1][0],Particle[1][1]);
    //    const ParticleVelocity = new Victor(Particle[2][0]*(1/deltaTime),Particle[2][1]*(1/deltaTime));
    //    const positionPlusVelocity = ParticleTruePosition.add(ParticleVelocity);
    //    const positionPlusVelocityRounded = new Victor(Math.round(positionPlusVelocity.x), Math.round(positionPlusVelocity.y));
//
    //  const ParticleRoundedFinalDistanceX = Math.abs(positionPlusVelocityRounded.x - x) 
    //  const ParticleRoundedFinalDistanceY = Math.abs(positionPlusVelocityRounded.y - y)
    //  if(ParticleRoundedFinalDistanceX < 2 || ParticleRoundedFinalDistanceY < 2)
    //  {
    //    AddSlowParticleToCollisionGrid(positionPlusVelocityRounded.x,positionPlusVelocityRounded.y,x,y)
    //    //if(collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] != undefined){
    //    //  collisionGrid.push([x,y])
    //    //}
    //    //else
    //    //{
    //    //  collisionGrid[positionPlusVelocityRounded[0],positionPlusVelocityRounded[1]] = [x,y]
    //    //}
    //  } else{
    //    if(positionPlusVelocityRounded.x <0){positionPlusVelocityRounded.x = 0}
    //    if(positionPlusVelocityRounded.x >= rowCount){positionPlusVelocityRounded.x = rowCount-1}
    //    if(positionPlusVelocityRounded.y < 0){positionPlusVelocityRounded.y = 0}
    //    if(positionPlusVelocityRounded.y >= columnCount){positionPlusVelocityRounded.y = columnCount-1}
    //    //collisionGrid[positionPlusVelocityRounded.x][positionPlusVelocityRounded.y] = [new Victor [x,y]]
    //  }
    }

    function checkCollisions(tempGrid){
        //for (let x = 0; x < columnCount; x++)
        //{
        //    let counter = 0
        //  collisionGrid[x].forEach((e,y) => {
        //    counter +=1;
        //    if(counter == 2)
        //    {
        //      solveCollision(tempGrid,x,y)
        //    }
        //  })
        //}
        for (let x = 0; x < columnCount; x++)
        {
            for(let y = 0; y < rowCount; y++)
            {
                if(collisionGrid[x][y])
                {
                    let counter = 0
                    collisionGrid[x][y].forEach((e,y) => {
                        counter +=1;
                        if(counter > 1)
                        {
                          solveCollision(tempGrid,x,y)
                        }
                    })
                }
            }
        }
        //let cont = 0
        //for (let x = 0; x < columnCount; x++)
        //{
        //    for(let y = 0; y < rowCount; y++)
        //    {
        //        if(collisionGrid[x][y])
        //        {
        //        cont +=1
        //        let counter = 0
        //        collisionGrid[x][y].forEach(element => {
        //            counter +=1;
        //            if(counter > 2)
        //            {
        //            }
        //            
        //        });
        //            if(collisionGrid[x][y].length > 1)
        //            {
        //                solveCollision(tempGrid,x,y)
        //            }
        //        }
        //    }
        //}

    }
    function solveCollision(Particle1,Particle2,deltaTime){
        //console.log("solvecol")
        //console.log(collisionGrid[x])
        //console.log(collisionGrid[x][y][0].x)
        //console.log(collisionGrid[x][y][0].y)
        console.log("gosolve")
        console.log(Particle1)
        console.log(Particle2)
        const particle1Velocity = new Victor.fromArray(Particle1[2])
        const particle2Velocity = new Victor.fromArray(Particle2[2])
        console.log(particle1Velocity)
        console.log(particle2Velocity)
        let particle1NewVelocity = new Victor(particle1Velocity.x,particle1Velocity.y).subtract(particle2Velocity)
        let particle2NewVelocity = new Victor(particle2Velocity.x,particle2Velocity.y).subtract(particle1Velocity)
        console.log("FFFFFFFFFFFFFFFFFVVVVVVVVVV")
        console.log(particle1NewVelocity)
        console.log(particle2NewVelocity)
        Particle1[2] = particle1NewVelocity
        Particle2[2] = particle2NewVelocity
        let P1articleTruePosition = new Victor(Particle1[1][0],Particle1[1][1]);
        let P1articleVelocity = new Victor(Particle1[2][0]*(deltaTime),Particle1[2][1]*(deltaTime));
        let p1ositionPlusVelocity = P1articleTruePosition.add(P1articleVelocity);
        let p1ositionPlusVelocityRounded = new Victor(Math.round(p1ositionPlusVelocity.x), Math.round(p1ositionPlusVelocity.y));

        let P2articleTruePosition = new Victor(Particle1[1][0],Particle1[1][1]);
        let P2articleVelocity = new Victor(Particle1[2][0]*(deltaTime),Particle1[2][1]*(deltaTime));
        let p2ositionPlusVelocity = P2articleTruePosition.add(P2articleVelocity);
        let p2ositionPlusVelocityRounded = new Victor(Math.round(p2ositionPlusVelocity.x), Math.round(p2ositionPlusVelocity.y));
        console.log("pute")
        console.log(p1ositionPlusVelocityRounded)
        
        console.log(p2ositionPlusVelocityRounded)
        if(p1ositionPlusVelocityRounded.x == p2ositionPlusVelocityRounded.x && p1ositionPlusVelocityRounded.y == p2ositionPlusVelocityRounded.y)
        {
            if(P1articleVelocity.y > P2articleVelocity.y)
            {
                p2ositionPlusVelocityRounded.y -=1
            } else {
                p1ositionPlusVelocityRounded.y -=2

            }
            console.log("repute")
        console.log(p1ositionPlusVelocityRounded)
        
        console.log(p2ositionPlusVelocityRounded)
            Particle1[1] = p1ositionPlusVelocity
            Particle2[1] = p2ositionPlusVelocity
            tempGrid[Math.round(P1articleTruePosition.x)][Math.round(P1articleTruePosition.y)] = 0
            tempGrid[p1ositionPlusVelocityRounded.x][p1ositionPlusVelocityRounded.y] = Particle1

            tempGrid[Math.round(P2articleTruePosition.x)][Math.round(P2articleTruePosition.y)] = 0
            tempGrid[p2ositionPlusVelocityRounded.x][p2ositionPlusVelocityRounded.y] = Particle2
        } else {
            Particle1[1] = p1ositionPlusVelocity
            Particle2[1] = p2ositionPlusVelocity
            tempGrid[Math.round(P1articleTruePosition.x)][Math.round(P1articleTruePosition.y)] = 0
            tempGrid[p1ositionPlusVelocityRounded.x][p1ositionPlusVelocityRounded.y] = Particle1

            tempGrid[Math.round(P2articleTruePosition.x)][Math.round(P2articleTruePosition.y)] = 0
            tempGrid[p2ositionPlusVelocityRounded.x][p2ositionPlusVelocityRounded.y] = Particle2
        }

        //collisionGrid[x].forEach((e,y) => {
        //    //console.log("foreach")
        //    //console.log(y)
        //})

      
      //const particle1 = tempGrid[collisionGrid[x][y][0].x][collisionGrid[x][y][0].y]
      //const particle2 = tempGrid[collisionGrid[x][y][1].x][collisionGrid[x][y][1].y]
      //const particle1Velocity = new Victor (particle1[2][0],particle1[2][1]);
      //const particle2Velocity = new Victor (particle2[2][0],particle2[2][1]);
      //const newParticle1Velocity = particle1Velocity.add(particle2Velocity)
      //const newParticle2Velocity = particle2Velocity.add(particle1Velocity)
      //particle1[2][0] = newParticle1Velocity.x
      //particle1[2][1] = newParticle1Velocity.y
      //particle2[2][0] = newParticle2Velocity.x
      //particle2[2][1] = newParticle2Velocity.y
      //tempGrid[collisionGrid[x][y][0].x][collisionGrid[x][y][0].y] = particle1
      //tempGrid[collisionGrid[x][y][1].x][collisionGrid[x][y][0].y] = particle2
    }