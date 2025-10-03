import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] =useState(0);
    const [singles,setSingles]=useState(0)
    const [doubles,setDoubles]=useState(0)
    const [fours,setFours]=useState(0)
    const [sixes,setSixes]=useState(0)
    
    
    
    
    
    
    const handleSingle=()=>{
        const updatedRuns = runs+1;
        const countSingle = singles+1;
        setSingles(countSingle);
        setRuns(updatedRuns)
    }
    const handleDouble=()=>{
        const updatedRuns = runs+2;
        const countDoubles = doubles+1;
        setDoubles(countDoubles);
        setRuns(updatedRuns)
    }
    const handleFour=()=>{
        const updatedRuns = runs+4;
        const countFours = fours+1;
        setFours(countFours);
        setRuns(updatedRuns)
    }
    const handleSix=()=>{
        const updatedRuns = runs+6;
        const countSix = sixes+1;
        setSixes(countSix);
        setRuns(updatedRuns)
    }


    return(
        <div>
            <h3>Player : Ashraful </h3>
            <p>Singles : {singles} </p>
            <p>Double :{doubles} </p>
            <p>Fours :{fours} </p>
            <p>Sixes :{sixes} </p>
            {
                runs >50 && <p>Yout Score :50</p>
            }
            <h1>Score : {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleDouble}>double</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}