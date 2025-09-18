import { useState } from 'react'
import './App.css'
import {Link} from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
  
    <div style={{backgroundColor:'lightblue'}}>
      <h1>Welcome to Frontend Class in KLU</h1>
      <h2>today's topic is introduction to react</h2>
      <h3>today's date is 23.07.25</h3>
      <h4>mounika reddy</h4>
      <div id='section'>
                    <div className='card'>
                         <img src='images/IMAGE1.jpg' alt=''></img>
                         <label><Link to="/Page1">Go To page1</Link></label>
                    </div>
                    <div className='card'>
                         <img src='images/IMAGE2.jpg' alt=''></img>
                         <label><Link to="/Page2">GO To page2</Link></label>
                    </div>
                    <div className='card'>
                         <img src='images/image7.jpg' alt=''></img>
                         <label><Link to="/Page3">GO To page3</Link></label>
                    </div>
                    <div className='card'>
                         <img src='images/image8.jpg' alt=''></img>
                         <label><Link to="/Page4">GO To page4</Link></label>
                    </div>
                    <div className='card'>
                         <img src='images/image9.jpg' alt=''></img>
                         <label><Link to="/Page5">GO To page5</Link></label>
                    </div>
                    <div className='card'>
                         <img src='images/image10.jpeg' alt=''></img>
                         <label><Link to="/Page6">GO To page6</Link></label>

          </div>

          </div>
    </div>
  )
}
export default App

