import React, { useState } from 'react';


const App = () => {
  const [number] = useState(10);
  const [numberResult, setNumberResult] = useState("");

  const [value] = useState(23);
  const [valueResult, setValueResult] = useState("");
   const [age]=useState(20)
   const [ageresult,setAgeresult]=useState("")
   const [square,setSquare]=useState(10)
   const [sqrresult,setSqrresult]=useState()
  const [cuberesult,setCuberesult]=useState()
  const [str,setStr]=useState("Hello")
  const marks=50
  const [mark,setMark]=useState("")
  const [color,setColor]=useState(true)
  const changecolor=()=>{
    setColor(!color)
  }
  const handleClick = () => {
    if (number % 2 === 0) {
      setNumberResult("The number is Even");
    } else {
      setNumberResult("The number is Odd");
    }
  };
const checkresult=()=>{
  if(marks>40)
  {
    setMark("You get Pass Mark")
  }
  else

    {
      setMark("You get Fail Mark")
    }

}
  const checkValue = () => {
    if (value > 0) {
      setValueResult("The value is Positive");
    } else if (value < 0) {
      setValueResult("The value is Negative");
    } else {
      setValueResult("The value is Zero");
    }
  };
  const checkAge=()=>{
    if(age>18)
    {
      setAgeresult("The Person is Eligible for voting")
    }
    else 
    {
            setAgeresult("The Person Not eligible for voting")

    }
  }
  const findsquare=()=>{
    setSqrresult(square*square)
  }
  const findcube=()=>{
    setCuberesult(square*square*square)
  }
  const findlength=()=>{
    setStr("Hello Welcome")
  }

  return (
    <>
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-350px space-y-6">

        <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            Number: <span className="text-blue-600">{number}</span>
          </h1>

          <button
            onClick={handleClick}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Check Even / Odd
          </button>

          
            <p className="mt-3 text-green-600 font-medium">{numberResult}</p>
          
        </div>

      
        <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            Value: <span className="text-purple-600">{value}</span>
          </h1>

          <button
            onClick={checkValue}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Check Value
          </button>

      
            <p className="mt-3 text-green-600 font-medium">{valueResult}</p>
        
        </div>
         <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            Age: <span className="text-blue-600">{age}</span>
          </h1>

          <button
            onClick={checkAge}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Check Adult/Not
          </button>

          
            <p className="mt-3 text-green-600 font-medium">{ageresult}</p>
          
        </div>
          <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            Number: <span className="text-blue-600">{square}</span>
          </h1>

          <button
            onClick={findsquare}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Find Square
          </button>

          <button
            onClick={findcube}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Find Cube
          </button>

            <p className="mt-3 text-green-600 font-medium">Square:{sqrresult}</p>
            <p className="mt-3 text-green-600 font-medium">Cube:{cuberesult}</p>

        </div>
        <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            String: <span className="text-blue-600">{str}</span>
          </h1>

          <button
            onClick={findlength}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Find Length
          </button>
                      <p className="mt-3 text-green-600 font-medium">Length:{str.length}</p>

</div>
 <div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">
            Mark: <span className="text-blue-600">{marks}</span>
          </h1>

          <button
            onClick={checkresult}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Find Pass/Fail
          </button>
                      <p className="mt-3 text-green-600 font-medium">{mark}</p>

</div>
<div className="border p-4 rounded-lg">
          <h1 className="text-xl font-semibold mb-2">Hai
          </h1>

  <button onClick={changecolor} className={color?"bg-amber-400 w-30 text-fuchsia-700 rounded":"bg-blue-700 text-white w-30 rounded"} >
  Click Me</button>
</div>

      </div>
    </div>
    
    </>
  );
};

export default App;
