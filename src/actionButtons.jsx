import { App } from "./index";

export const ActionButtons = function(props){
    return(
        <div>
            <button onClick={props.increaseAge}>+1</button>
            <button onClick={props.decreaseAge}>-1</button>
        </div>
    )
}