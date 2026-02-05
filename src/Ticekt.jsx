import TicektNum from "./TicektNum";
import "./Ticekt.css"
export default function Ticekt({ticekt}){
return(
    <div className="Ticekt">
       {ticekt.map((num, idx)=>(
        <TicektNum num={num} key={idx} />
       ))}
    </div>
)
}

