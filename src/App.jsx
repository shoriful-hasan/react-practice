import './App.css'
import Counter from './Counter'
import Friends from './Friends'
import User from './User'

function App() {
  const handleclick = () =>{
alert('hello Bangladesh')
  }

const handleclicl2 = (num)=>{
alert(3 + num)

}

  return (
    <>
<User></User>

    <h1>The new Counter here</h1>

    <Counter></Counter>
      <h2>React </h2>
      <button onClick={handleclick}>First</button>
      <button onClick={()=>alert('hi guys')}>second</button>
      <button onClick={() => handleclicl2(5)}>Third</button>


<h1>Finish the simple code </h1>

<Friends></Friends>

    </>
  )
}

export default App
