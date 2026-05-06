// import React, {useRef, useEffect} from 'react'

// export const useFrameLoop = (callback) => {
//     const requestID = useRef();
//     const previousTime = useRef()

//     const loop = (time) => {
//         if(previousTime.current !== undefined){
//             const deltaTime = time - previousTime.current;
//             callback(time,deltaTime)
//         }
//         previousTime.current = time;
//         requestID.current = requestAnimationFrame(loop);
//     }

//     useEffect(() => {
//         requestID.current = requestAnimationFrame(loop)

//         return () => cancelAnimationFrame(requestID.current);
//     },[])
// }



import React, { useRef, useEffect } from 'react'

export const useFrameLoop = (callback) => {
  const requestID = useRef()
  const previousTime = useRef()
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    const loop = (time) => {
      if (previousTime.current !== undefined) {
        const deltaTime = time - previousTime.current
        callbackRef.current(time, deltaTime)
      }
      previousTime.current = time
      requestID.current = requestAnimationFrame(loop)
    }

    requestID.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(requestID.current)
  }, [])
}