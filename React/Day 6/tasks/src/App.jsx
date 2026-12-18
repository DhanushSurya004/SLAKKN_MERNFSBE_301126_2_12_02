import { useState } from "react"

const App = () => {

  const [count,setCount] = useState(0)

  const handleIncrement = () =>{

    setCount(count+1)

  }

  const handleDecrement = () =>{

    setCount(count-1)

  }

  const handleReset = () =>{
    setCount(0)
  }

  const handleShow =() =>{
    
  }
  return (
    <>

    <div>
      <div className="p-2">

    <h1>TASK -1</h1>
        <div className="flex gap-10 p-10">
          

        <h1>{count}</h1>

        <button className="bg-blue-500 rounded-2xl p-2" onClick={handleIncrement}>Increase</button>
        <button className="bg-red-600 rounded-2xl p-2" onClick={handleDecrement}>Decrease</button>
        <button className="bg-black rounded-2xl p-2 text-white" onClick={handleReset}>Reset</button>
      </div>
    </div>

    <div>
      <div>
        <h1>TASK -2</h1>
        <div>
          <button onClick={handleShow}>Show</button>
        </div>
      </div>
    </div>
  </div>
      
      
    </>
  )
}

export default App