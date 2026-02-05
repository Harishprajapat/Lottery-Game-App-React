import "./App.css";
import Lottery from "./lottery";
import {sum} from "./helper"

function App() {
  let winCondition=(ticekt)=>{
return sum(ticekt)===15;
  }
  return (
    <>
      <Lottery n={3} winCondition={winCondition}/>
    </>
  );
}

export default App;
