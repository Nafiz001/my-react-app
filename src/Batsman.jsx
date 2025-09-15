import { useState } from "react"

export default function 
Batsman(){
    const [runs, setRuns]= useState(0);
    const [six,setSix] = useState(0);
    const handleSingle=()=>{
        const newRuns = runs+1;
        setRuns(newRuns);
    }
    const handleFour=()=>{
        const newRuns = runs+4;
        setRuns(newRuns);
    }
    const handleSix=()=>{
        const newSix = six+1
        const newRuns = runs+6;
        setRuns(newRuns);
        setSix(newSix);
    }
    return(
        <div>
            <h3>Player: Bangla bhatsman</h3>
            <p>{six}</p>
            <h1>Score: {runs}</h1>
            {
                runs>50 && <p>Half Century</p>
            }
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}