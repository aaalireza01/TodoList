import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { TopForm } from './topForm'
import { MainBody } from './mainBody'
import { context } from './createContext'
const root=createRoot(document.getElementById('root'))

export const App = function(){
    const [taskItems, setTaskItems] = useState([
        {
            id:1,
            title:"کار شماره 1"
            ,done: true
        },
        {
            id:2,
            title:"کار شماره 2"
            ,done: false
        },
        {
            id:3,
            title:"کار شماره 3"
            ,done: true
        }
    ])
    return (
        <div className="w-full min-h-screen p-3">
            <div className="min-h-screen flex justify-center items-start">
                <div className="w-full md:w-2/3 lg:w-1/2 bg-white shadow rounded-xl p-3 h-fit">
                    <context.Provider value={{
                        taskItems,
                        setTaskItems
                    }}>
                        <TopForm />
                        <MainBody />
                    </context.Provider>
                </div>
            </div>
        </div>

    ) 
}

root.render(<App/>);