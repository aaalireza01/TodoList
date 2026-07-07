import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { UserCard } from './userCard'
import { ActionButtons } from './actionButtons'
const root=createRoot(document.getElementById('root'))

export const App = function(){
    const [name, setName] = useState("alireza")
    const [age, setAge] = useState(20)
    const increaseAge = function(){
        setAge(age + 1);
    }
    const decreaseAge = function(){
        setAge(age - 1);
    }
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', direction: 'rtl' }}>
            <h1>hello world</h1>
            <UserCard name={name} age={age}/>
            <ActionButtons increaseAge={increaseAge} decreaseAge={decreaseAge}/>
        </div>
    )
}

root.render(<App/>);