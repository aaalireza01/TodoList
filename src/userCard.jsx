import { App } from "./index.jsx";

export const UserCard = function(props){
    return(
        <div style={{ marginTop: '10px', color: 'gray' }}>{props.name} & {props.age}</div>
    )
}