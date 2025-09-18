import './App.css'
import Parent from './components/Parent'
import Child from './components/Child'

function App() {
  return (
    <div>
      <h1 className='text-pink-600'>Peekaboo👹</h1>
      <Parent>
        <Child color='rgb(133, 148, 300)'/> 
        Simple commit -m baddie
      </Parent>
    </div>
  )
}

export default App
