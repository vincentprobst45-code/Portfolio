import { formatTimer } from "../../utils";

const useFrameTime = () => {
  const [frameTime, setFrameTime] = React.useState(performance.now());
  React.useEffect(() => {
    let frameId;
    const frame = (time) => {
      setFrameTime(time);
      frameId = requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }, []);
  return frameTime;
};
const Timer = () => {
  const [startTime, setStartTime] = React.useState(0);
  const [pauseTime, setPauseTime] = React.useState(0);
  const [lastFrameTime, setLastFrameTime] = React.useState(0);
  const paused = pauseTime !== undefined;
  const frameTime = useFrameTime();
  const displayTime = paused ? pauseTime : frameTime - startTime;
  const pause = () => {
    setPauseTime(displayTime);
  };
  const play = () => {
    setStartTime(performance.now() - pauseTime);
    setPauseTime(undefined);
    setLastFrameTime(startTime);
  };
  console.log(displayTime)
  console.log(lastFrameTime)
  if(displayTime>lastFrameTime+1000){
    setLastFrameTime(displayTime);
  }
  return (
    <div className="timer">
      <div>{formatTimer(displayTime)}</div>
      <button onClick={paused ? play : pause}>
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
};