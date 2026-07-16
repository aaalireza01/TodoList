import { Fragment, useState,useContext } from "react"
import { context } from "./createContext"

export const TopForm=function(){
    const { taskItems, setTaskItems } = useContext(context);
    const [task,setTask]= useState("")
    const handleTaskInInput = function(e){
      setTask(e.target.value)
    }
    const handleAddTask = function(e){
      e.preventDefault()
      setTaskItems([...taskItems,{
        id : Math.random(),
        title: task,
        done: false
      }])
    }
    return (
        <>
          <h4 className="text-center text-info drop-shadow-md">
            به کدیاد خوش اومدید
          </h4>
          <form>
            <div className="flex gap-1">
              <input
                value={task}
                onChange={handleTaskInInput}
                type="text"
                className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={handleAddTask}
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                ثبت
              </button>
            </div>
          </form>
        </>
    )
}