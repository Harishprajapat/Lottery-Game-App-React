import { useState } from "react"
import './Lottery.css'
import {genTicekt, sum }from "./helper"
import TicektNum from "./TicektNum"
import Ticekt from "./Ticekt";

export default function Lottery({n , winCondition}){
  let[ticekt, setTicekt] = useState(genTicekt(n));
  let isWinning = winCondition(ticekt);

  let BuyTicekt= ()=>{
    setTicekt(genTicekt(n));
  }
  return(
    <div className="lottery-container">
      <h1>Lottery Game!</h1>
      <div className="ticekt">
        <Ticekt ticekt={ticekt}/>
      </div>
     <br />
      <button onClick={BuyTicekt}>Buy New Ticekt</button>
      {isWinning && <h2 className="win-text"> "Congratulations, you won!"</h2>}
    </div>
  )
};
