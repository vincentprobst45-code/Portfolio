
// import { calcBasisFunctionDerivatives } from "three/examples/jsm/curves/NURBSUtils.js";
// import { cos, If, sqrt } from "three/tsl";
// import { FunctionNode } from "three/webgpu";
import Victor from "victor";

let elapsedTime = 0
let grid = []
let collisionGrid = []
let collisionGridDivision = 3
let emptyGrid = []
let tempGrid = []
let currentMaterial = 2
let columnCount = 0
let rowCount = 0;
let nextColumnCount = 0
let nextRowCount = 0;
let nextParticleToAdd = 0;
let addPixelDelayTimer = 0
let addPixelDelay = 2
let mapCollisionGrid = new Map([])
let collisionsToSolve = []
let timeDilation = 1;
let particlesNextPosition = []
let particlesArray = []
const gravityVector = new Victor(0,1)
const gravityConstant = 0.001
let deltaTime = 0
let lol;
let testx;
let testy;
let lastParticleAdded
let collisionResolutionsAdditionalSteps = 3
let positionCorrectionPercentage = 0
let positionCorrectionTolerance = 1
let newParticleId = 0
let perfcounter = 0
let perfcalls = 0
let perfcalls2 = 0
let perfcalls3 = 0
let restingParticlesArray = []
let magnetArray = []

let particleCountWater = 0
let particleCountRubber = 0
let particleCountMetal = 0
let particleCountMagnet = 0
let particleCountAntiMagnet = 0
let particleCountPlasma = 0



const clonegrid = (items) => items.map(item => Array.isArray(item) ? clonegrid(item) : item);

class Particle {
    material = 2;   //0 Void 1 Metal 2 Sand 3 Water
    position
    velocity
    force
    pressure
    mass = 1
    bounciness = 1;
    size = 1;
    collisionRadius = 1;
    softCollisionRadius = 3;
    isLiquid = false;
    drag = .9
    frictionCoefficient = 0
    didCollide = 0
    particleId = 0
    rest = false
    checkrest = false
    couldrest = false
    restingOn = []
    lastPosition
    lastPositionTimer = 0
    highestCollisionRadiusPossible = 2

    constructor(material,position,velocity){
        // Create fresh Victor instances to avoid mutation issues
        this.position = new Victor(position.x || 0, position.y || 0)
        this.lastPosition = new Victor(position.x+10 || 0, position.y+10 || 0)
        this.velocity = new Victor(velocity.x || 0, velocity.y || 0)
        this.force = new Victor(0,0)
        this.pressure = new Victor(0,0)
        this.material = material
        this.drag = .9
        this.frictionCoefficient = 0.5
        this.particleId = newParticleId
        newParticleId+=1;
        
        if(material == 1) // Water
        {
            this.bounciness = 0;
            this.size = .5;
            this.softCollisionRadius = 1;
            this.isLiquid = false;
            this.mass = 0.1
            this.collisionRadius = .2;
        }            
        if(material == 2) // Rubber
        {
            this.bounciness = 0.9;
            this.size = 1;
            this.softCollisionRadius = 1;
            this.isLiquid = false;
            this.mass = 1
        }        
        if(material == 3) // Metal
        {
            this.bounciness = 0;
            this.size = 1;
            this.mass = 100
            this.softCollisionRadius = 1;
            this.isLiquid = false;
        }    
        if(material == 4) // Magnet
        {
            this.bounciness = 0;
            this.size = 1
            this.collisionRadius = 1;
            this.mass = 1
            this.softCollisionRadius = 2;
            this.isLiquid = false;
        }
        if(material == 5) // Antimagnet
        {
            this.bounciness = 0;
            this.size = 1;
            this.softCollisionRadius = 10;
            this.isLiquid = false;
            this.mass = 0.1
            this.collisionRadius = 1;
            this.highestCollisionRadiusPossible = 6
        }
        if(material == 6) // Plasma
        {
            this.bounciness = 0;
            this.size = .5;
            this.softCollisionRadius = 1;
            this.isLiquid = false;
            this.mass = 0.1
            this.collisionRadius = .1;
        }    
        if(material == 7) // UnstableMagnet
        {
            this.bounciness = 0;
            this.size = 1
            this.collisionRadius = 1;
            this.mass = 1
            this.softCollisionRadius = 4;
            this.isLiquid = false;
        }
    }
}

export function countParticles(){
    particleCountWater=0;
    particleCountRubber=0;
    particleCountMetal=0;
    particleCountMagnet=0;
    particleCountAntiMagnet=0;
    particleCountPlasma=0;
    particlesArray.forEach((particle) => {
        switch (particle.material)
        {
            case 1 :
                particleCountWater+=1;
                break
            case 2:
                particleCountRubber+=1;
                break
            case 3:
                particleCountMetal+=1;
                break;
            case 4:
                particleCountMagnet+=1;
                break;
            case 5:
                particleCountAntiMagnet+=1;
                break;
            case 6:
                particleCountPlasma+=1;
                break;
            default:
                break;
        }
    })
    if(particleCountMagnet > 0 || particleCountAntiMagnet > 0)
    {
        collisionGridDivision = 7
    }
    return [0,particleCountWater,particleCountRubber,particleCountMetal,particleCountMagnet,particleCountAntiMagnet,particleCountPlasma]
}

export function createGrid(canvasWidth,canvasHeight,pixelSize){
  
  columnCount = canvasWidth / pixelSize;
  rowCount = canvasHeight / pixelSize;
  nextColumnCount = canvasWidth / pixelSize;
  nextRowCount = canvasHeight / pixelSize;
  tempGrid = []
  for (let x = 0; x < columnCount; x++)
  {
    tempGrid[x] = [];
    for (let y = 0; y< rowCount; y++)
    {
      tempGrid[x][y] = [0];
    }
  }
  //setGrid(tempGrid);
  grid = JSON.parse(JSON.stringify(tempGrid));
  emptyGrid = JSON.parse(JSON.stringify(tempGrid));
  //grid = tempGrid.slice();
  //emptyGrid = tempGrid.slice();
  //setEmptyGrid(tempGrid)
}
export function changeValues(canvasWidth,canvasHeight,pixelSize,
        collisionResolutionsAdditionalStepsParam,positionCorrectionPercentageParam,
        positionCorrectionToleranceParam,currentMaterialParam)
{
  nextColumnCount = canvasWidth / pixelSize;
  nextRowCount = canvasHeight / pixelSize;
  collisionResolutionsAdditionalSteps = collisionResolutionsAdditionalStepsParam
  positionCorrectionPercentage = positionCorrectionPercentageParam
  positionCorrectionTolerance = positionCorrectionToleranceParam
  currentMaterial = currentMaterialParam
}
export function resetSimulation(){
  particlesArray = []
  //createGrid()
}
export function getColumnCount(){
  return columnCount
}
export function getGrid(){
  return JSON.parse(JSON.stringify(grid))
}
export function getParticles(){
  return [...particlesArray]
}
export function updateDeltaTime(deltaTimeParam){
  deltaTime = deltaTimeParam
  if(deltaTime > 200)
  {
      deltaTime = 200
  }
  deltaTime = 5
}
export function setNextParticleToAdd(x,y,vx,vy){
    if(x != undefined && y != undefined)
    {
    nextParticleToAdd = new Particle(currentMaterial,new Victor(x,y),new Victor(vx,vy))  
    }
}
export function addParticle(nextParticleToAdd){
        const posX = Math.max(1, Math.min(nextParticleToAdd.position.x, columnCount-1))
        const posY = Math.max(1, Math.min(nextParticleToAdd.position.y, rowCount-1))
        const velX = Number.isFinite(nextParticleToAdd.velocity.x) ? nextParticleToAdd.velocity.x : 0
        const velY = Number.isFinite(nextParticleToAdd.velocity.y) ? nextParticleToAdd.velocity.y : 0
        
        const confirmedParticleToAdd = new Particle(nextParticleToAdd.material,
                                    new Victor(Math.floor(posX), Math.floor(posY)),
                                    new Victor(velX, velY))
        //confirmedParticleToAdd.position.x += Math.random()
    particlesArray.push(confirmedParticleToAdd)
    //grid[Math.floor(posX)][Math.floor(posY)][0] = confirmedParticleToAdd
        if(grid[Math.floor(posX)][Math.floor(posY)][0][0] == 0)
        {
            grid[Math.floor(posX)][Math.floor(posY)][0][0] = confirmedParticleToAdd
        } else {
            grid[Math.floor(posX)][Math.floor(posY)].push(confirmedParticleToAdd)
        }
    lastParticleAdded = confirmedParticleToAdd
}
export function addPixelToGrid(){
    //tempGrid = JSON.parse(JSON.stringify(grid));
    //const x = nextPixelToAdd[1][0]
    //const y = nextPixelToAdd[1][1]
    ////tempGrid[x][y] = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
    //if(x >= 0 && x < columnCount && y >= 0 && y < rowCount)
    //{
    //    if(tempGrid[x][y][0] != currentMaterial)
    //    {
    //        tempGrid[x][y] = nextPixelToAdd;
    //        nextPixelToAdd = undefined
    //        //nextPixelToAdd = [currentMaterial,[x,y],[1,0],[0,0],[0,0]];
    //    }
    //}
    ////let llol = [Victor(x,y),Victor(4,2),Victor(0,0),Victor(0,0)];
    //grid = JSON.parse(JSON.stringify(tempGrid));
    ////setGrid(tempGrid);
    //console.log(grid)
    //console.log(collisionGrid)
}
function checkRestingOn(particle){
    particle.restingOn.forEach((p) => {
        if(p.position != p.lastPosition)
            //particle.lastPosition.distance(particle.position) < 1
        {
            particle.rest = false

            //const index = restingParticlesArray.map(e => e.particleId).indexOf(particle.particleId);
            //    restingParticlesArray.splice(index)
        }
    })
}

function setRestingOn(particle){
    particle.restingOn = []
    const squareGridToTestIndexes = [Math.floor(particle.position.x/collisionGridDivision),Math.floor(particle.position.y/collisionGridDivision)]
    let toTestSquareGrid = collisionGrid[squareGridToTestIndexes[0]][squareGridToTestIndexes[1]]
    
    for(let v = 0; v<toTestSquareGrid.length ; v++)
    {
        if(toTestSquareGrid[v].particleId != particle.particleId)
        {
            if(toTestSquareGrid[v].material != 0)
            {
                if(toTestSquareGrid[v].material == 2)
                {
                    if (particle.position.distance(toTestSquareGrid[v].position) <= particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                    {
                        particle.restingOn.push(toTestSquareGrid[v])
                    }
                }
            }
        }
    }

    if(collisionGrid[squareGridToTestIndexes[0]].length < squareGridToTestIndexes[1]+1)
    {
        toTestSquareGrid = collisionGrid[squareGridToTestIndexes[0]][squareGridToTestIndexes[1]+1]
        for(let v = 0; v<toTestSquareGrid.length ; v++)
        {
            if(toTestSquareGrid[v].particleId != particle.particleId)
            {
                if(toTestSquareGrid[v].material != 0)
                {
                    if(toTestSquareGrid[v].material == 2)
                    {
                        if (particle.position.distance(toTestSquareGrid[v].position) <= particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                        {
                            particle.restingOn.push(toTestSquareGrid[v])
                        }
                    }
                }
            }
        }
    }
}

function resolveParticleCollision(p1, p2,maxStepsLeft) {
  //console.log("PARTPIZJFIZJFOIEJZRPOKZPFOKPZOJFPZOJAFPOZAJPFOJAZPOJ")
const normal = p1.position.clone().subtract(p2.position);
const distance = normal.length();
//const p1VelLenght = p1.velocity.clone().length()
//const p2VelLenght = p2.velocity.clone().length()
//const TotalVelLenght = p1VelLenght + p2VelLenght
const radiusSum = p1.collisionRadius + p2.collisionRadius;
if (distance === 0 || distance >= radiusSum) return;
normal.normalize();
const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
const velAlongNormal = relativeVelocity.dot(normal);
if (velAlongNormal > 0) return;
const restitution = Math.min(p1.bounciness, p2.bounciness);
const invMass1 = 1 / p1.mass;
const invMass2 = 1 / p2.mass;
const j = -(1 + restitution) * velAlongNormal / (invMass1 + invMass2);
const impulse = normal.clone().multiplyScalar(j);
  //p1 réduire du résultat de la collision précédente 
p1.velocity.add(impulse.clone().multiplyScalar(invMass1));
p2.velocity.subtract(impulse.clone().multiplyScalar(invMass2));
const penetration = radiusSum - distance;
const percent = positionCorrectionPercentage;
const slop = positionCorrectionTolerance;
const correctionMagnitude = Math.max(penetration - slop, 0) / (invMass1 + invMass2) * percent;
const correction = normal.multiplyScalar(correctionMagnitude);

p1.position.add(correction.clone().multiplyScalar(invMass1))
p2.position.subtract(correction.clone().multiplyScalar(invMass2))


maxStepsLeft-=1;
// if(p1.position.y <= p1.lastPosition.y)
// {
//     p1.couldrest = true
// }
// if(p2.position.y <= p2.lastPosition.y)
// {
//     p2.couldrest = true
// }
// if(p2.rest == true && p2.velocity.length() > 0.01)
// {
//     p2.rest = false
//     p2.lastPositionTimer = 0
// }

    if(maxStepsLeft>0)
    {
        checkCollision(p2,maxStepsLeft)
    } 
    else {
        checkCollisionWithWall(p1)
        checkCollisionWithWall(p2)
    }
}
function resolveParticleCollision1(p1, p2,maxStepsLeft) {
  //console.log("PARTPIZJFIZJFOIEJZRPOKZPFOKPZOJFPZOJAFPOZAJPFOJAZPOJ")
  let e = performance.now()
  perfcalls +=1;
const normal = p1.position.clone().subtract(p2.position);
const distance = normal.length();
//const p1VelLenght = p1.velocity.clone().length()
//const p2VelLenght = p2.velocity.clone().length()
//const TotalVelLenght = p1VelLenght + p2VelLenght
const radiusSum = p1.collisionRadius + p2.collisionRadius;
if (distance === 0 || distance >= radiusSum) return;
normal.normalize();
const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
const velAlongNormal = relativeVelocity.dot(normal);
if (velAlongNormal > 0) return;
const restitution = Math.min(p1.bounciness, p2.bounciness);
const invMass1 = 1 / p1.mass;
const invMass2 = 1 / p2.mass;
const j = -(1 + restitution) * velAlongNormal / (invMass1 + invMass2);
const impulse = normal.clone().multiplyScalar(j);
  //p1 réduire du résultat de la collision précédente 
p1.velocity.add(impulse.clone().multiplyScalar(invMass1));
p2.velocity.subtract(impulse.clone().multiplyScalar(invMass2));
const penetration = radiusSum - distance;
const percent = positionCorrectionPercentage;
const slop = positionCorrectionTolerance;
const correctionMagnitude = Math.max(penetration - slop, 0) / (invMass1 + invMass2) * percent;
const correction = normal.multiplyScalar(correctionMagnitude);
  //p1 réduire du résultat de la collision précédente
//p1.position.add(correction.clone().multiplyScalar(invMass1)).add(correction.clone().multiplyScalar(invMass2));
//if(p1VelLenght != 0){
//} else{
//}
//  const p1VelPercentage = p1VelLenght/TotalVelLenght
//  const p2VelPercentage = p2VelLenght/TotalVelLenght
//p1.position.add(correction.clone().multiplyScalar(invMass1).multiplyScalar(p1VelPercentage*2));
//p2.position.subtract(correction.clone().multiplyScalar(invMass2).multiplyScalar(p2VelPercentage*2));

//p1.position.add(normal.multiplyScalar(penetration))
//console.log(p1.position.clone().subtract(p2.position))


p1.position.add(correction.clone().multiplyScalar(invMass1))
p2.position.subtract(correction.clone().multiplyScalar(invMass2))




//p2.position.subtract(correction.clone().multiplyScalar(invMass2)).add(correction.clone().multiplyScalar(invMass1));
 //debugParticleOutsideWalls(p2)
 //debugParticleOutsideWalls(p1)
maxStepsLeft-=1;
if(p1.position.y <= p1.lastPosition.y)
{
    p1.couldrest = true
}
if(p2.position.y <= p2.lastPosition.y)
{
    p2.couldrest = true
}
if(p2.rest == true && p2.velocity.length() > 0.01)
{
    p2.rest = false
            //const index = restingParticlesArray.map(e => e.particleId).indexOf(p2.particleId);
            //    restingParticlesArray.splice(index)
    p2.lastPositionTimer = 0
    // console.log("outrest")
    //p1.lastPositionTimer = 0
    //p1.rest = false
    //p2.lastPosition.x +=999
    //p2.lastPosition.y +=999
}
    if(maxStepsLeft>0)
    {
        //checkCollision(p1,maxStepsLeft)
        checkCollision(p2,maxStepsLeft)
    } 
    else {
        checkCollisionWithWall(p1)
        checkCollisionWithWall(p2)
        // console.log(p2.velocity.length())
        // console.log(p1.position.y)
        // console.log(maxStepsLeft)
    }
        //console.log(p1.position.y)
    //if(p1.velocity.length()<0.01)
    //{
    //    p1.rest = true
    //} 
    //if(p2.velocity.length()<0.01)
    //{
    //    p2.rest = true
    //} else {
    //    p2.rest = false
    //}
  //p1.didCollide = 40
  //p2.didCollide = 40
  perfcounter += performance.now()-e
}

function resolveParticleCollisionWithWall(p1,wallPosition) {
    let e = performance.now()
    perfcalls2 +=1
    const p2 = new Particle(p1.material,wallPosition,p1.velocity)
    //p2.position.add(p1.velocity.clone().norm().multiplyScalar(p1.collisionRadius).subtract(p1.velocity.clone().norm()))
    //p2.position.y += 1;
    p2.velocity.x *= -1
    p2.velocity.y *= -1
  const normal = p1.position.clone().subtract(p2.position);
  const distance = normal.length();
  const radiusSum = p1.collisionRadius + p2.collisionRadius;
  if (distance === 0 || distance >= radiusSum) return;
  normal.normalize();
  const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
  const velAlongNormal = relativeVelocity.dot(normal);
  if (velAlongNormal > 0) return;
  const restitution = Math.min(p1.bounciness, p2.bounciness);
  const invMass1 = 1 / p1.mass;
  const invMass2 = 1 / p2.mass;
  const j = -(1 + restitution) * velAlongNormal / (invMass1 + invMass2);
  const impulse = normal.clone().multiplyScalar(j);
  p1.velocity.add(impulse.clone().multiplyScalar(invMass1));
  //p2.velocity.subtract(impulse.clone().multiplyScalar(invMass2));
  const penetration = radiusSum - distance;
  const percent = positionCorrectionPercentage;
  const slop = positionCorrectionTolerance;
  //const correctionMagnitude = Math.max(penetration - slop, 0) / (invMass1 + invMass2) * percent;
  const correctionMagnitude = Math.max(penetration - slop, 0)*percent;
  const correction = normal.multiplyScalar(correctionMagnitude);
  //const correction = normal.multiply(correctionMagnitude);
  p1.position.add(correction);
  //p2.position.subtract(correction.clone().multiplyScalar(invMass2));
  p1.didCollide = 40
  perfcounter += performance.now()-e
}
function resolveParticleCollisionWithFloor(p1) {
    // const p2 = new Particle(p1.material,wallPosition,p1.velocity)
    // p2.velocity.x *= -1
    // p2.velocity.y *= -1
    const normal = new Victor(0,1)
    //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
    //const velAlongNormal = relativeVelocity.dot(normal);
    //const invMass1 = 1 / p1.mass;
    //const j = -(1 + p1.bounciness) * velAlongNormal / (invMass1*2);
    const j = -(1 + p1.bounciness) * p1.velocity.y;
    const impulse = normal.multiplyScalar(j);
    p1.velocity.add(impulse);
    p1.position.y = rowCount - 2;
}
function resolveParticleCollisionWithRoof(p1) {
    //const p2 = new Particle(p1.material,wallPosition,p1.velocity)
    //p2.velocity.x *= -1
    //p2.velocity.y *= -1
    const normal = new Victor(0,-1)
    const j = -(1 + p1.bounciness) *  p1.velocity.y * -1;
    const impulse = normal.multiplyScalar(j);
    p1.velocity.add(impulse);
    p1.position.y = 2;
}
function resolveParticleCollisionWithRightWall(p1) {
    const normal = new Victor(1,0)
    const j = -(1 + p1.bounciness) * p1.velocity.x;
    const impulse = normal.multiplyScalar(j);
    p1.velocity.add(impulse);
    p1.position.x = columnCount - 2;
}
function resolveParticleCollisionWithLeftWall(p1) {
    const normal = new Victor(-1,0)
    const j = -(1 + p1.bounciness) * p1.velocity.x * -1;
    const impulse = normal.multiplyScalar(j);
    p1.velocity.add(impulse);
    p1.position.x = 2;
}

export function applyFriction(particle){
    const frictionAccel = particle.frictionCoefficient * gravityConstant;
    particle.velocity.x -= Math.sign(particle.velocity.x) * frictionAccel * deltaTime;
    if (Math.sign(particle.velocity.x) !== Math.sign(particle.velocity.x - Math.sign(particle.velocity.x) * frictionAccel * deltaTime)) {
      particle.velocity.x = 0;
    }
}
export function checkCollisionWithWall(particle){
    if(particle.position.x-1 < 1)
    {
        resolveParticleCollisionWithLeftWall(particle)
        
    }
    if(particle.position.x+1 > columnCount-1)
    {
        resolveParticleCollisionWithRightWall(particle)
        
    }
    if(particle.position.y-1 < 1)
    {
        resolveParticleCollisionWithRoof(particle)
        //particle.position.y = 0
        //particle.velocity.y = 0
        //if(grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)] == 0)
        //{
        //    grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)] = particle
        //    grid[previousPosition.x][previousPosition.y] = 0
        //    console.log(particle)
        //}
        
    }
    if(particle.position.y+1 > rowCount-1)
    {
        resolveParticleCollisionWithFloor(particle)
        particle.couldrest = true
    }
}
function debugParticleOutsideWalls(particle){
    if(particle.position.x < 1)
    {
        particle.position.x=1
    }
    if(particle.position.x > columnCount-1)
    {
        particle.position.x = columnCount-1
    }
    if(particle.position.y < 1)
    {
        particle.position.y = 1
    }
    if(particle.position.y > rowCount-1)
    {
        particle.position.y = rowCount-1
    }        
}

function resolveSoftCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius
    if(distance > minDistance)
    {
        //const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        //const multiplier = (distance-minDistance)/(maxDistance-minDistance)
        //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
        const normal = p1.position.clone().subtract(p2.position)
        
        //normal.multiplyScalar(distance-2)
        
        const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
        const velAlongNormal = relativeVelocity.dot(normal);
        if (velAlongNormal > 0) return maxStepsLeft-1;
        
        normal.normalize()
        if(normal.x == 0)
        {
            normal.x += Math.random()*2 -1;
        }
        if(normal.y == 0)
        {
            normal.y -= Math.random()*2 -1;
        }
        normal.multiplyScalar((1/Math.pow(distance*2.5,2)))
        //normal.divideScalar(1)
        p1.velocity.add(normal)
        p2.velocity.subtract(normal)
        ////p2.velocity.add(normal.multiplyScalar(-1))
        //if(p1.velocity.clone().dot(normal) < 0)
        //{
        //    p1.velocity.add(normal)
        //    p2.velocity.subtract(normal)
        //
        //}
        //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
        //p1.velocity.add(normal/100)
        return maxStepsLeft-1
    } else if (distance == 0){
        p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    }
}

function resolvePlasmaCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius
    if(distance > minDistance)
    {
        //const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        //const multiplier = (distance-minDistance)/(maxDistance-minDistance)
        //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
        const normal = p1.position.clone().subtract(p2.position)
        
        //normal.multiplyScalar(distance-2)
        
        //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
        //const velAlongNormal = relativeVelocity.dot(normal);
        //if (velAlongNormal > 0) return maxStepsLeft-1;
        
        normal.normalize()
        if(normal.x == 0)
        {
            normal.x += Math.random()*2 -1;
        }
        if(normal.y == 0)
        {
            normal.y -= Math.random()*2 -1;
        }
        normal.multiplyScalar((1/Math.pow(distance*2.5,2)))
        //normal.divideScalar(1)
        p1.velocity.add(normal)
        p2.velocity.subtract(normal)
        ////p2.velocity.add(normal.multiplyScalar(-1))
        //if(p1.velocity.clone().dot(normal) < 0)
        //{
        //    p1.velocity.add(normal)
        //    p2.velocity.subtract(normal)
        //
        //}
        //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
        //p1.velocity.add(normal/100)
        return maxStepsLeft-1
    } else if (distance == 0){
        p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    }
}

function resolveViscousCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius
    if(distance > minDistance)
    {
        const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        const multiplier = (distance-minDistance)/(maxDistance-minDistance)
        //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
        const normal = p1.position.clone().subtract(p2.position)
        
        //normal.multiplyScalar(distance-2)
        
        const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
        const velAlongNormal = relativeVelocity.dot(normal);
        if (velAlongNormal > 0) return maxStepsLeft-1;
        
        normal.normalize()
        if(normal.x == 0)
        {
            normal.x += 1
        }
        if(normal.y == 0)
        {
            normal.y -=0.1
        }
        normal.multiplyScalar((1/Math.pow(distance,2)))
        normal.divideScalar(10)
        p1.velocity.add(normal)
        p2.velocity.add(normal.multiplyScalar(-1))
        if(p1.velocity.clone().dot(normal) < 0)
        {
            //p1.velocity.add(normal)
            //p2.velocity.subtract(normal)
        
        }
        //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
        //p1.velocity.add(normal/100)
        return maxStepsLeft-1
    } else if (distance == 0){
        p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    }
}

function resolveMagnetCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius

    if(distance > (minDistance))
    {
        const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        const multiplier = (distance-minDistance)/(maxDistance-minDistance)
        //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
        const normal = p1.position.clone().subtract(p2.position)
        
        //normal.multiplyScalar(distance-2)
        
        //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
        //const velAlongNormal = relativeVelocity.dot(normal);
        //if (velAlongNormal > 0) return maxStepsLeft-1;
        
        //normal.normalize()
        //if(normal.x == 0)
        //{
        //    normal.x += 1
        //}
        //if(normal.y == 0)
        //{
        //    normal.y -=1
        //}
        normal.multiplyScalar((1/Math.pow(distance,2)))
        normal.divideScalar(50)
        p1.velocity.multiplyScalar(0.999)
        p2.velocity.multiplyScalar(0.999)
        p1.velocity.subtract(normal)
        p2.velocity.add(normal)
        //if(p1.velocity.clone().dot(normal) < 0)
        //{
        //    //p1.velocity.add(normal)
        //    //p2.velocity.subtract(normal)
        //
        //}
        //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
        //p1.velocity.add(normal/100)
        return maxStepsLeft-5
    } 
    //else {
    //    p1.velocity.multiplyScalar(0.9)
    //    p2.velocity.multiplyScalar(0.9)
    //}
    //else if(distance < minDistance)
    //{
    //    //const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius
//
    //    //const multiplier = (distance-minDistance)/(maxDistance-minDistance)
    //    //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
    //    const normal = p1.position.clone().subtract(p2.position)
    //    
    //    //normal.multiplyScalar(distance-2)
    //    
    //    //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
    //    //const velAlongNormal = relativeVelocity.dot(normal);
    //    //if (velAlongNormal > 0) return maxStepsLeft-1;
    //    
    //    normal.normalize()
    //    if(normal.x == 0)
    //    {
    //        normal.x += Math.random()*2 -1;
    //    }
    //    if(normal.y == 0)
    //    {
    //        normal.y -= Math.random()*2 -1;
    //    }
    //    normal.multiplyScalar((1/Math.pow(distance*2.5,2)))
    //    normal.divideScalar(100)
    //    p1.velocity.add(normal)
    //    p2.velocity.subtract(normal)
    //    ////p2.velocity.add(normal.multiplyScalar(-1))
    //    //if(p1.velocity.clone().dot(normal) < 0)
    //    //{
    //    //    p1.velocity.add(normal)
    //    //    p2.velocity.subtract(normal)
    //    //
    //    //}
    //    //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
    //    //p1.velocity.add(normal/100)
    //    return maxStepsLeft-1
    //}
    
    //else if (distance == 0){
    //   p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    //}
}

function resolveUnstableMagnetCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius
    if(distance > minDistance+1)
    {
        const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        const multiplier = (distance-minDistance)/(maxDistance-minDistance)
        //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
        const normal = p1.position.clone().subtract(p2.position)
        
        //normal.multiplyScalar(distance-2)
        
        //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
        //const velAlongNormal = relativeVelocity.dot(normal);
        //if (velAlongNormal > 0) return maxStepsLeft-1;
        
        //normal.normalize()
        //if(normal.x == 0)
        //{
        //    normal.x += 1
        //}
        //if(normal.y == 0)
        //{
        //    normal.y -=1
        //}
        normal.multiplyScalar((1/Math.pow(distance,2)))
        normal.divideScalar(1)
        p1.velocity.subtract(normal)
        p2.velocity.add(normal)
        //if(p1.velocity.clone().dot(normal) < 0)
        //{
        //    //p1.velocity.add(normal)
        //    //p2.velocity.subtract(normal)
        //
        //}
        //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
        //p1.velocity.add(normal/100)
        return maxStepsLeft-5
    } 
    //else if(distance < minDistance)
    //{
    //    //const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius
//
    //    //const multiplier = (distance-minDistance)/(maxDistance-minDistance)
    //    //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
    //    const normal = p1.position.clone().subtract(p2.position)
    //    
    //    //normal.multiplyScalar(distance-2)
    //    
    //    //const relativeVelocity = p1.velocity.clone().subtract(p2.velocity);
    //    //const velAlongNormal = relativeVelocity.dot(normal);
    //    //if (velAlongNormal > 0) return maxStepsLeft-1;
    //    
    //    normal.normalize()
    //    if(normal.x == 0)
    //    {
    //        normal.x += Math.random()*2 -1;
    //    }
    //    if(normal.y == 0)
    //    {
    //        normal.y -= Math.random()*2 -1;
    //    }
    //    normal.multiplyScalar((1/Math.pow(distance*2.5,2)))
    //    normal.divideScalar(100)
    //    p1.velocity.add(normal)
    //    p2.velocity.subtract(normal)
    //    ////p2.velocity.add(normal.multiplyScalar(-1))
    //    //if(p1.velocity.clone().dot(normal) < 0)
    //    //{
    //    //    p1.velocity.add(normal)
    //    //    p2.velocity.subtract(normal)
    //    //
    //    //}
    //    //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
    //    //p1.velocity.add(normal/100)
    //    return maxStepsLeft-1
    //}
    
    else if (distance == 0){
       p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    }
}

function resolveAntiMagnetCollision(p1,p2,maxStepsLeft)
{
    const distance = p1.position.distance(p2.position)
    const minDistance = p1.collisionRadius + p2.collisionRadius
    if(distance > minDistance)
    {
        //const maxDistance = p1.softCollisionRadius + p2.softCollisionRadius

        //const multiplier = (distance-minDistance)/(maxDistance-minDistance)
    //const normal = p1.position.clone().add(p1.velocity).subtract(p2.position.clone().add(p2.velocity))
    const normal = p1.position.clone().subtract(p2.position)

    //normal.multiplyScalar(distance-2)


    normal.normalize()
    // if(normal.x == 0)
    // {
    //     normal.x += 1
    // }
    // if(normal.y == 0)
    // {
    //     normal.y +=0.1
    // }
    normal.multiplyScalar((1/Math.pow(distance,2)))
    //normal.divideScalar(1)
    if(p1.velocity.clone().dot(normal) <= 0)
    {
        //p1.velocity.add(normal)
        //p2.velocity.add(normal.multiplyScalar(-1))
        p1.velocity.add(normal)
        p2.velocity.subtract(normal)

    }
    //p2.velocity.subtract(p2.velocity.multiplyScalar(-1).multiply(normal))
    //p1.velocity.add(normal/100)
    } else if (distance == 0){
        p1.position.add(new Victor((Math.random()-0.5)/10,(Math.random()-0.5)/10))
    }
        return maxStepsLeft-1
}

export function checkCollision(particle,maxStepsLeft){
    perfcalls3 +=1
        checkCollisionWithWall(particle)
        magnetArray = []
    //if(particle.rest == false)
    //{
        //if(checkCollisionWithWall(particle)){return}
        let frictionCoefficient = 10
        //const newSquareGrid = grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)]
        //const newSquareGridIndexes = [Math.floor(particle.position.x),Math.floor(particle.position.y)]
        const newSquareGridIndexes = [Math.floor(particle.position.x/collisionGridDivision),Math.floor(particle.position.y/collisionGridDivision)]
        let toTestSquareGridIndexes
        let toTestSquareGrid
        let e = performance.now()
        let minx = -2
        let miny = -2
        let plusx = 2
        let plusy = 2
        //if(particlesInRangeParam.length > 0 || maxStepsLeft == collisionResolutionsAdditionalSteps)
        //if(true)
        //{
        //let particlesInRange = []
        //let collisionsDetected = []

            //    if(particle.velocity.x>0)
            //    {
            //         minx = -1
            //         plusx = 2
            //    } else {
            //         minx = -2
            //         plusx = 1
            //    }
            //    if(particle.velocity.y>0)
            //    {
            //         miny = -1 
            //         plusy = 2
            //    } else {
            //         miny = -2
            //         plusy = 1
            //    }
            //if(newSquareGridIndexes[0]< 2)
            //{
            //    minx += 2-newSquareGridIndexes[0]
            //}
            //if(newSquareGridIndexes[1]< 2)
            //{
            //    miny += 2-newSquareGridIndexes[1]
            //}
            //if(newSquareGridIndexes[0] > columnCount-3)
            //{
            //    plusx += -2+((columnCount-1)-newSquareGridIndexes[0])
            //}
            //if(newSquareGridIndexes[1] > rowCount-3)
            //{
            //    plusy += -2+((rowCount-1)-newSquareGridIndexes[1])
            //}


            //particlesArray.forEach((e) =>{
            //    if(e.particleId != particle.particleId)
            //    {
            //                if (particle.position.distance(e.position)-((particle.collisionRadius+e.collisionRadius)/2) < particle.collisionRadius + e.collisionRadius) {
            //                    resolveParticleCollision(particle, e,maxStepsLeft);
            //                }
            //        
            //    }
            //})

             minx = 0
             miny = 0
             plusx = 0
             plusy = 0

             // Modulo collisionGridDivision plutot ?? oui
                //if(particle.velocity.x>0)
                //{
                //    if(newSquareGridIndexes[0] < columnCount/collisionGridDivision-1){plusx = 1}
                //} else {
                //     if(newSquareGridIndexes[0] > 0){minx = -1}
                //}
                //if(particle.velocity.y>0)
                //{
                //    if(newSquareGridIndexes[1]<rowCount/collisionGridDivision-1){plusy = 1}
                //} else {
                //     if(newSquareGridIndexes[1] > 10){miny = -1}
                //}

                //save
                //if(particle.position.x % collisionGridDivision > collisionGridDivision-2)
                //{
                //    if(newSquareGridIndexes[0] < columnCount/collisionGridDivision-1){plusx = 1}
                //} else if(particle.position.x % collisionGridDivision < 2){
                //     if(newSquareGridIndexes[0] > 0){minx = -1}
                //}
                //if(particle.position.y % collisionGridDivision > collisionGridDivision-2)
                //{
                //    if(newSquareGridIndexes[1]<rowCount/collisionGridDivision-1){plusy = 1}
                //} else if(particle.position.y % collisionGridDivision < 2){
                //     if(newSquareGridIndexes[1] > 10){miny = -1}
                //}

                if(particle.position.x % collisionGridDivision > collisionGridDivision-particle.highestCollisionRadiusPossible)
                {
                    if(newSquareGridIndexes[0] < columnCount/collisionGridDivision-1){plusx = 1}
                } else if(particle.position.x % collisionGridDivision < particle.highestCollisionRadiusPossible){
                     if(newSquareGridIndexes[0] > 0){minx = -1}
                }
                if(particle.position.y % collisionGridDivision > collisionGridDivision-particle.highestCollisionRadiusPossible)
                {
                    if(newSquareGridIndexes[1]<rowCount/collisionGridDivision-1){plusy = 1}
                } else if(particle.position.y % collisionGridDivision < particle.highestCollisionRadiusPossible){
                     if(newSquareGridIndexes[1] > 10){miny = -1}
                }


            for (let x = minx ; x <= plusx ; x++)
            {
                for (let y = miny; y <= plusy ; y++)
                {
                    if(maxStepsLeft<0)
                    {
                        checkCollisionWithWall(particle)
                        return;
                    }

                    // if(newSquareGridIndexes[0] = 0 && newSquareGridIndexes[1] = 40)
                    // {
                    //     console.log("ne")
                    // }

                    //if(newSquareGridIndexes[0]+x > 0 && newSquareGridIndexes[1]+y > 0 && newSquareGridIndexes[0]+x < columnCount-1 && newSquareGridIndexes[1]+y < rowCount-1)
                    //{
                    //    toTestSquareGridIndexes = [newSquareGridIndexes[0]+x,newSquareGridIndexes[1]+y]
                    //    if(toTestSquareGridIndexes[0] != previousPosition.x || toTestSquareGridIndexes[1] != previousPosition.y)
                    //    {
                    //        toTestSquareGrid = grid[toTestSquareGridIndexes[0]][toTestSquareGridIndexes[1]]
                    //        if(toTestSquareGrid != 0)
                    //        {
                    //            if(toTestSquareGrid.material == 2)
                    //            {
                    //                if (particle.position.distance(toTestSquareGrid.position) < particle.collisionRadius + toTestSquareGrid.collisionRadius) {
                    //                    resolveParticleCollision(particle, toTestSquareGrid);
                    //                }
//  
                    //            }
                    //        }
                    //    }
                    //}
                    toTestSquareGridIndexes = [newSquareGridIndexes[0]+x,newSquareGridIndexes[1]+y]
                    //if(toTestSquareGridIndexes[0]+x >= 0 && toTestSquareGridIndexes[1]+y >= 0 && toTestSquareGridIndexes[0]+x <= columnCount-1 && toTestSquareGridIndexes[1]+y <= rowCount-1)
                    //{
                        //toTestSquareGrid = grid[toTestSquareGridIndexes[0]][toTestSquareGridIndexes[1]]
                        toTestSquareGrid = collisionGrid[toTestSquareGridIndexes[0]][toTestSquareGridIndexes[1]]
                        //toTestSquareGrid.forEach((e) =>{
                        //    if(e != particle)
                        //    {
                        //        if(e.material != 0)
                        //        {
                        //            if(e.material == 2)
                        //            {
                        //                if (particle.position.distance(e.position)-((particle.collisionRadius+e.collisionRadius)/2) < particle.collisionRadius + e.collisionRadius) {
                        //                    resolveParticleCollision(particle, e,maxStepsLeft);
                        //                }
                        //            }
                        //        }
                        //    }
                        //})
                        //
                        ///// for plus opti ?
                        //
                        if(toTestSquareGrid == undefined)
                        {
                            console.log(toTestSquareGridIndexes[0])
                            console.log(toTestSquareGridIndexes[1])
                            console.log(newSquareGridIndexes[0])
                            console.log(newSquareGridIndexes[1])
                            console.log(collisionGrid)
                            console.log(rowCount)
                            console.log(columnCount)
                            console.log(particle)
                            console.log(particle.velocity)
                        }
                        for(let v = 0; v<toTestSquareGrid.length ; v++)
                        {
                            if(toTestSquareGrid[v].particleId != particle.particleId)
                            {
                                const material = toTestSquareGrid[v].material


                                //if(particle.material == 4)
                                //{
                                //    if(material == 4)
                                //    {
                                //        if (particle.position.distance(toTestSquareGrid[v].position) < particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                                //        {
                                //            resolveParticleCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                //        }
                                //    }
                                //}
                                if(material != 0)
                                {
                                    if(material == 1 || material == 2 || material == 3 || material == 4 || material == 5 || material == 6)
                                    {
                                        if(particle.material == 1)
                                        {
                                            if(material == 1)
                                            {
                                                if(particle.position.distance(toTestSquareGrid[v].position) < particle.softCollisionRadius + toTestSquareGrid[v].softCollisionRadius)
                                                {
                                                   maxStepsLeft = resolveSoftCollision(particle,toTestSquareGrid[v],maxStepsLeft)
                                                }
                                            }
                                        }
                                        if(particle.material == 4)
                                        {
                                            if(material == 4)
                                            {
                                                if (particle.position.distance(toTestSquareGrid[v].position) < particle.softCollisionRadius + toTestSquareGrid[v].softCollisionRadius) 
                                                {
                                                    if (particle.position.distance(toTestSquareGrid[v].position) > particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                                                    {
                                                        magnetArray.push(toTestSquareGrid[v])
                                                    }
                                                    //maxStepsLeft = resolveMagnetCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                                }
                                            }
                                        }
                                        if(particle.material == 5)
                                        {
                                            if(material == 5)
                                            {
                                                if (particle.position.distance(toTestSquareGrid[v].position) < particle.softCollisionRadius + toTestSquareGrid[v].softCollisionRadius) 
                                                {
                                                    maxStepsLeft = resolveAntiMagnetCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                                }
                                            }
                                        }
                                        if(particle.material == 6)
                                        {
                                            if(material == 6)
                                            {
                                                if (particle.position.distance(toTestSquareGrid[v].position) < particle.softCollisionRadius + toTestSquareGrid[v].softCollisionRadius) 
                                                {
                                                    maxStepsLeft = resolvePlasmaCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                                }
                                            }
                                        }
                                        if(particle.material == 7)
                                        {
                                            if(material == 7)
                                            {
                                                if (particle.position.distance(toTestSquareGrid[v].position) < particle.softCollisionRadius + toTestSquareGrid[v].softCollisionRadius) 
                                                {
                                                    magnetArray.push(toTestSquareGrid[v])
                                                    //maxStepsLeft = resolveMagnetCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                                }
                                            }
                                        }
                                        //if (particle.position.distance(toTestSquareGrid[v].position)-((particle.collisionRadius+toTestSquareGrid[v].collisionRadius)/2) < particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                                        if (particle.position.distance(toTestSquareGrid[v].position) < particle.collisionRadius + toTestSquareGrid[v].collisionRadius) 
                                        {
                                            resolveParticleCollision(particle, toTestSquareGrid[v],maxStepsLeft);
                                        //    collisionsDetected.push(toTestSquareGrid[v])
                                        //    //console.log(toTestSquareGrid[v])
                                        //    particlesInRange.push(toTestSquareGrid[v])
                                        //} else {
                                        //    particlesInRange.push(toTestSquareGrid[v])
                                        }
                                    }
                                }
                            }
                        }
                    //}
                        

                }
            }
            if(particle.material == 7)
            {
                if(magnetArray.length > 0)
                {
                    let closestMagnet = [0,999999]
                    for (let a = 0 ; a< magnetArray.length ; a++)
                    {
                        if(particle.position.distance(magnetArray[a].position) < closestMagnet[1])
                        {
                            closestMagnet[0] = a
                        }
                    }
                    //console.log("mdrs ")
                    maxStepsLeft = resolveUnstableMagnetCollision(particle, magnetArray[closestMagnet[0]],maxStepsLeft);
                }
            }
            if(particle.material == 4)
            {
                if(magnetArray.length > 0)
                {
                    let closestMagnet = [-1,99999]
                    const minDistance = particle.collisionRadius*2
                    for (let a = 0 ; a< magnetArray.length ; a++)
                    {
                        //if(particle.position.distance(magnetArray[a].position) <= minDistance)
                        //{
                        //    checkCollisionWithWall(particle)
                        //    return;
                        //}
                        if(particle.position.distance(magnetArray[a].position) < closestMagnet[1])
                        {
                            //if(closestMagnet[0] == -1)
                            //{
                                closestMagnet[0] = a
                            //}
                        }
                    }
                    maxStepsLeft = resolveMagnetCollision(particle, magnetArray[closestMagnet[0]],maxStepsLeft);

                    //const sorted = magnetArray.sort((a,b) => {
                    //    return a.position.distance(particle.position) - b.position.distance(particle.position)
                    //})
                    //sorted.forEach((p2) => {
                    //    resolveMagnetCollision(particle, p2,maxStepsLeft)
                    //})

                }
            }
            //if(collisionsDetected.length > 0)
            //{
            //    console.log("lol")
            //    console.log(particle)
            //    console.log(collisionsDetected[0])
            //    console.log(collisionsDetected)
            //    console.log(particlesArray.length)
            //    if(collisionsDetected.length == 2)
            //    {
            //        console.log(collisionsDetected[0].position.x)
            //        console.log(collisionsDetected[0].position.y)
            //        console.log(collisionsDetected[1].position.x)
            //        console.log(collisionsDetected[1].position.y)
            //    //resolveParticleCollision(particle, collisionsDetected[1],maxStepsLeft,particlesInRange);
            //    }
            //    console.log(collisionsDetected)
            //    console.log(maxStepsLeft)
            //    resolveParticleCollision(particle, collisionsDetected[collisionsDetected.length-1],maxStepsLeft,particlesInRange);
            //}
        //}
        checkCollisionWithWall(particle)
        if(particle.velocity.length() < 0.001)
        {
            particle.velocity.x = 0
            particle.velocity.y = 0
        }
    //}
        //perfcounter += performance.now()-e

        //    let mdr = grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)]
        //    if(newSquareGrid != 0)
        //    {
        //        if(newSquareGrid.material == 2)
        //        {
        //            let l = new Victor(particle.position.x,particle.position.y)
        //            let o = new Victor(newSquareGrid.position.x,newSquareGrid.position.y)
        //            //resolveParticleCollision(particle,newSquareGrid)
        //            let lo = particle.position
        //            let ol = newSquareGrid.position
        //            console.log("lol")
        //            if (particle.position.distance(newSquareGrid.position) < particle.collisionRadius + newSquareGrid.collisionRadius) {
        //                resolveParticleCollision(particle, newSquareGrid);
        //                console.log("JUSTEENORME")
        //            }
        //            //if(particle.velocity.y> 0.2)
        //            //{
        //            //    particle.velocity.x = .15
        //            //}
        //            //particle.velocity.y = 0
        //            //particle.position = previousPosition
        //            //particle.frictionCoefficient = 1
        //        }
        //        let ds = particle.position.x
        //        let az = particle.position.y
        //    } else {
        //        //grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)] = particle
        //        //grid[previousPosition.x][previousPosition.y] = 0
        //    }



            //particlesArray.forEach((particle2,index2) => {
            //    if(index1 != index2)
            //    {
            //        if(Math.pow(particle2.position.x - particle.position.x,2) + Math.pow(particle2.position.y - particle.position.y,2) <= Math.pow(particle.size+particle2.size,2))
            //        {
            //            const particle1Velocity = new Victor(particle.velocity.x,particle.velocity.y)
            //            const particle2Velocity = new Victor(particle2.velocity.x,particle2.velocity.y)
            //            const particle1Force = new Victor(particle.force.x,particle.force.y)
            //            const particle2Force = new Victor(particle2.force.x,particle2.force.y)
            //            const particle1Position = particle.position
            //            const particle2Position = particle2.position
            //            const distance = particle.position.distance(particle2.position)
            //            const direction = new Victor(particle2.position.x - particle.position.x, particle2.position.y - particle.position.y).norm()
            //            console.log(direction)
            //            console.log("particlesforcebeforere")
            //            console.log(particle.force)
            //            console.log(particle2.force)
            //            console.log(particle)
            //            console.log(particle2)
            //            //const overlapForceToSeparate = direction.multiply(new Victor(distance*1,distance*1))
            //            //particle.force = new Victor(particle2.velocity.x,particle2.velocity.y)
            //            //particle2.force =  new Victor(particle.velocity.x,particle.velocity.y)
            //            //particle.force.add(new Victor(particle2.velocity.x,particle2.velocity.y).add(particle2.force))
            //            //particle.force.add(new Victor(particle2Velocity).add(particle2Force))
            //            //particle2.force.add(new Victor(particle1Velocity.x,particle1Velocity.y).add(particle1Force))
            //            //particle.force.add(new Victor(particle2Velocity.x,particle2Velocity.y).add(particle2Force))
            //            particle2.velocity.add(particle.velocity)
            //            particle.velocity = particle2Velocity
            //            console.log("cul")
            //            console.log(direction)
            //            particle.position.add(direction.multiply(new Victor(distance-(particle.size+particle2.size),distance-(particle.size+particle2.size))))
            //            console.log("particlesforce")
            //            console.log(particle.force)
            //            console.log(particle2.force)
            //            console.log(particle.velocity)
            //            console.log(particle2.velocity)
            //            const qsd = particle.position
            //            const aze = particle2.position
            //            const lol = particle.force
            //            const kik = particle2.force
            //            const mdr = particle.velocity
            //            const dez = particle2.velocity
            //            //console.log("collision !!!")
            //            console.log(particle1Velocity)
            //        }
            //    }
            //})
            //particle.force.subtract(forceToAbsorb)
    }

    export function updateParticles(){
        perfcounter = 0
        let e = performance.now()
        restingParticlesArray = []
        particlesArray.forEach((particle,index1,array) =>{
            if(particle.rest == false && particle.couldrest == true)
            {
                if(particle.lastPosition.distance(particle.position) < .01)
                {
                    let op = particle.velocity.length()
                    //particle.rest = true
                    //setRestingOn(particle)
                }
            }
            particle.lastPositionTimer += deltaTime
            if(particle.lastPositionTimer > 11)
            {
                particle.lastPosition = particle.position.clone()
                particle.lastPositionTimer = 0
            }
            particle.couldrest = false
            if(particle.rest == true)
            {
                restingParticlesArray.push(particle)
                checkRestingOn(particle)
            }
            //particle.lastPositionTimer += deltaTime
            //if(particle.lastPositionTimer < 4)
            //{
            //    particle.lastPosition = particle.position.clone()
            //} 
            //else if(particle.lastPositionTimer > 4)
            //{  
            //    particle.lastPositionTimer = 0
            //    if(particle.lastPosition.distance(particle.position) < 1)
            //    {
            //        //console.log("vrai")
            //        //let op = particle.velocity.length()
            //        particle.rest = true
            //        setRestingOn(particle)
            //    }
            //}
            if(particle.rest == false)
            {
                //debugParticleOutsideWalls(particle)
                //particle.velocity = particle.velocity.add(new Victor(0, 1 * deltaTime))
                const particleGridSquare = new Victor(Math.floor(particle.position.x),Math.floor(particle.position.y))
                //particle.velocity.y += gravityConstant * deltaTime*particle.drag
                //particle.velocity.x *= Math.pow(particle.drag, deltaTime / 1000)
                //particle.didCollide = -1
                //if(particle.didCollide < 0)
                //{
                    particle.velocity.y += gravityConstant * deltaTime;
                    //const dragFactor = Math.pow(particle.drag, deltaTime / 1000);
                    //particle.velocity.multiplyScalar(dragFactor);
                //}
                
                //particle.velocity.add(particle.force)
                //let dzdz = particle.velocity
                //particle.force = new Victor(0,0)
                //if(particle.velocity.y < 0){
                //    particle.frictionCoefficient = 0
                //}
                //if(particle.frictionCoefficient > 0)
                //{
                //    applyFriction(particle)
                //}
                //particle.didCollide -= deltaTime
                particle.position.add(particle.velocity)
    // Verlet (more stable for position-based sims)
    //particle.position.y += particle.velocity.y * deltaTime + 0.5 * gravityConstant * deltaTime * deltaTime;
    //particle.velocity.y += gravityConstant * deltaTime;
                //let l = particleGridSquare
                //let o = new Victor(Math.floor(particle.position.x),Math.floor(particle.position.y))
                //let f = deltaTime
                //debugParticleOutsideWalls(particle)
                //if(Math.floor(particle.position.x) != particleGridSquare.x || Math.floor(particle.position.y) != particleGridSquare.y)
                //{
                    //checkCollision(particle,particleGridSquare)
                //}
                //collisionResolutionsAdditionalSteps = Math.random()*4
                //checkCollisionWithWall(particle)
                checkCollision(particle,collisionResolutionsAdditionalSteps,[])
                //debugParticleOutsideWalls(particle)
                // console.log("restfalse")
                // console.log(particle.position.y)
                // console.log(particle.velocity.length())
                // if(particle.velocity.length() < 0.001)
                // {
                //     particle.rest = true
                // }
            }

        })
        //console.log(restingParticlesArray.length)
        //console.log("total")
        //console.log(performance.now()-e)
        //console.log("ocl")
        //console.log(perfcounter)
        //console.log("fin")
        //console.log(perfcalls)
        //console.log(perfcalls2)
        //console.log(perfcalls3)
        //console.log("finfinfin")
    }
    export function debugAllParticles(){
        particlesArray.forEach((particle,index1,array) =>{
            debugParticleOutsideWalls(particle)
        })
    }
    export function checkAllValuesBeforeUpdateGrid(){

    }
    export function updateGrid(deltaTime,time){
        elapsedTime = time
        //console.log(deltaTime)
        if(rowCount != nextRowCount || columnCount != nextColumnCount)
        {
            rowCount = nextRowCount
            columnCount = nextColumnCount
            for(let v= 0 ; v< Math.ceil(columnCount/collisionGridDivision);v++)
            {
                collisionGrid[v] = []
                  for (let b = 0; b< Math.ceil(rowCount/collisionGridDivision); b++)
                  {
                    collisionGrid[v][b] = [0];
                  }
            }
            debugAllParticles()
        }
            addPixelDelayTimer +=deltaTime;
        deltaTime = deltaTime*timeDilation
        //deltaTime = 5
        mapCollisionGrid.clear()
        particlesNextPosition = []
        //tempGrid = JSON.parse(JSON.stringify(grid));
        //tempGrid = [...grid]
        //grid = JSON.parse(JSON.stringify(emptyGrid));
        //console.log(nextParticleToAdd)
        if(nextParticleToAdd){
            if(addPixelDelayTimer >= addPixelDelay){
                addParticle(nextParticleToAdd)
                addPixelDelayTimer = 0
                nextParticleToAdd = null
            }
        }

        updateParticles()
        //console.log(particlesArray)
        let d = performance.now()
        //grid = JSON.parse(JSON.stringify(emptyGrid));
        //grid = clonegrid(emptyGrid)
        for(let v= 0 ; v< Math.ceil(columnCount/collisionGridDivision);v++)
        {
            collisionGrid[v] = []
              for (let b = 0; b< Math.ceil(rowCount/collisionGridDivision); b++)
              {
                collisionGrid[v][b] = [0];
              }
        }
        for(let v= 0 ; v< columnCount;v++)
        {
            grid[v] = []
              for (let b = 0; b< rowCount; b++)
              {
                grid[v][b] = [0];
              }
        }

        //console.log(performance.now()-d)
        //grid = [...emptyGrid]
        particlesArray.forEach((particle) => {
            //console.log(Math.round(particle.position.x))
            //console.log(Math.round(particle.position.y))
            //console.log(particle.velocity)
            //debugParticleOutsideWalls(particle)
            // console.log("pdtdr")
            // console.log(particle)
             //console.log(particle.position.x)
             //console.log(particle.position.y)

            if(grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)][0] == undefined){
                console.log("lol")
                console.log(grid)
            }
            if(grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)][0] == 0)
            {
                grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)][0] = particle
            } else {
                grid[Math.floor(particle.position.x)][Math.floor(particle.position.y)].push(particle)
            }
            if(collisionGrid[Math.floor(particle.position.x/collisionGridDivision)][Math.floor(particle.position.y/collisionGridDivision)][0] == 0)
            {
                collisionGrid[Math.floor(particle.position.x/collisionGridDivision)][Math.floor(particle.position.y/collisionGridDivision)][0] = particle
            } else {
                collisionGrid[Math.floor(particle.position.x/collisionGridDivision)][Math.floor(particle.position.y/collisionGridDivision)].push(particle)
            }
        })
        if(lastParticleAdded){
        //console.log(lastParticleAdded.velocity.x)
    }
    if(particlesArray.length>0)
    {  
        //console.log(particlesArray[0].position.y)
    if(particlesArray.length>1)
    {  
        //console.log(particlesArray[1].position.y)
    }}
    //console.log(particlesArray.length)

    let a = particlesArray.toSorted((a,b) =>{
        return b.velocity.length() - a.velocity.length()
    })
    if(a.length >0)
    {
    //console.log(a[0].velocity.length())
    }
    //grid = JSON.parse(JSON.stringify(emptyGrid));
    //grid[1][2] = new Particle(2,new Victor(1,1),new Victor(1,1))
    //grid[1][2] = [grid[1][2],new Particle(2,new Victor(2,1),new Victor(4,1))]
//
    //console.log(grid[1][2])
    //    let particle
    //   
//
    //    //let tempGrid = [...grid]
    //    //setCollisionGrid([...emptyGrid])
    //    collisionGrid = JSON.parse(JSON.stringify(emptyGrid));
    //    //console.log(emptyGrid)
    //    collisionsToSolve = []
    //    //for (let x = 0; x < columnCount; x++)
    //    //{
    //    //  collisionGrid[x] = [];
    //    //}
    //    //console.log(collisionGrid)
    //    //let tempGrid = grid
    //    //let particle = [0,1]
    //    //let particle
    //    for (let x = 0; x < columnCount; x++)
    //    {
    //      for (let y = rowCount-1; y >= 0; y--)
    //      {
    //        //particle = tempGrid[x][y]
    //        if(tempGrid[x][y] == 0 || !tempGrid[x][y])
    //        {
    //          particle = 0
    //        } else {
    //          particle = tempGrid[x][y]
    //          if(particle[0] == 1){
    //            //AddSlowParticleToCollisionGrid(x,y,x,y)
    //          }
    //          if(particle[0] > 1)
    //          {
    //            //FillCollisionGrid(tempGrid,x,y)
    //            if(particle[0] == 2)
    //            {
    //              FillCollisionGrid(tempGrid,x,y)
    //            }
//
    //          }
    //        }
    //      }
    //    }
    //    //checkCollisions(tempGrid)
    //    for (let x = 0; x < columnCount; x++)
    //    {
    //      for (let y = rowCount-1; y >= 0; y--)
    //      {
    //        if(tempGrid[x][y] == 0 || !tempGrid[x][y])
    //        {
    //          particle = 0
    //        } else {
    //          particle = tempGrid[x][y]
    //          moveParticles(tempGrid,x,y,deltaTime)
    //        }
    //      }
    //    }
    //    //mapCollisionGrid.clear()
    //    //mapCollisionGrid.set([12,24],[12,24])
    //    //mapCollisionGrid.set([15,24],[15,24])
    //    //mapCollisionGrid.set([12,24],[12,23])
    //    //mapCollisionGrid.set([15,24],[15,23])
    //    //console.log(mapCollisionGrid.keys())
    //    //const iterator = mapCollisionGrid.keys()
    //    //console.log(iterator.next().value)
    //    if(collisionsToSolve.length > 0)
    //    {
    //        //console.log(collisionsToSolve)
    //    }
    //    grid = JSON.parse(JSON.stringify(tempGrid));
    //    //console.log(grid[24][23])
    //    //console.log(grid[24][24])
    //        //console.log(collisionGrid)
    //        //setGrid(tempGrid);
    //    //setGrid(tempGrid);
    //  }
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