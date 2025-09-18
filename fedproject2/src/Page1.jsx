import React, { Component } from 'react'
import {Link} from 'react-router-dom';

export default class Page1 extends Component {
  render() {
    return (
      <div>
        
      <h1>India is my country</h1>
      <br></br>
      <Link to="/Page2">GO To page2</Link>
      <br></br>
      <Link to="/">GO To Home page</Link>
    
      </div>
    )
  }
}
