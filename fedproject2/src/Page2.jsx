import React, { Component } from 'react'
import {Link} from 'react-router-dom';
import './css/Page2.css'

export default class Page2 extends Component {
  render() {
    return (
      <div className='main1'>
        <h1> mounika reddy </h1>
        <br></br>
        <div id='text1'>
          <h3>todays topic is HTML & CSS</h3>
        </div>
      <Link to="/page1">GO To Page1</Link>
      <br></br>
     <div className='link2'> 
      <Link to="/">GO To Home page</Link>
     </div>
    
      </div>
  
    )
  }
}

