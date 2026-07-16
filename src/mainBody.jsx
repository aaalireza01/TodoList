import { useContext } from "react"
import { context } from "./createContext"

export const MainBody=function(){
    const {taskItems, setTaskItems} = useContext(context)
    const handleClick = function(i) {
    setTaskItems(
        taskItems.map((task, index) =>
            index === i
                ? { ...task, done: !task.done }
                : task
        )
    )}
    const handleDelete = function(i){
        setTaskItems(
            taskItems.filter(function(task,index){
                return index!=i;
            })
        )
    }
    return (
        <ul className="mt-2 m-0 p-0 list-none">
            {taskItems.map(function myFunc(t,i){
                return(
                    <li className={`flex items-center justify-between border border-gray-300 bg-white px-4 py-3 ${t.done ? "bg-green-100 border border-green-300 text-green-800":""}`}>
                        <span>{t.title}</span>
                        <span className="flex items-center">
                            <button onClick={()=>handleClick(i)} className={t.done? "inline" : "hidden" }><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" /></svg></button>
                            <button onClick={()=>handleClick(i)} className={t.done? "hidden" : "inline"}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg></button>
                            <button onClick={()=>handleDelete(i)}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 9.75V10.5" /></svg></button>
                        </span>
                    </li>
                )
            })}
        </ul>
    )
}