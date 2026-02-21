import  { useState } from 'react';
function App() {
const[count,setCount]=useState<number>(0);
const incremen=():void=>{
  setCount(count+1);
}
    return (
      <div>
        <h1>React+TypeScript Example-2500030961- Manya Singh</h1>
        <h2>Count: {count}</h2>
        <button onClick={incremen}>Increment</button>
        </div>
    )
  }
export default App;