import React, { Component } from 'react'
import './css/Page6.css'


export default class Page6 extends Component {
  render() {
    return (
      <>
          <div id='header'>
               <div className='logo'>
                    My Project Logo
               </div>
          </div>
          <div id='section'>
                    <div className='card'>
                         <img src='images/IMAGE1.jpg' alt=''></img>
                         <label>NOODLES</label>
                    </div>
                    <div className='card'>
                         <img src='images/IMAGE2.jpg' alt=''></img>
                         <label>ALL TYPE OF DOSA'S</label>
                    </div>
                    <div className='card'>
                         <img src='images/image7.jpg' alt=''></img>
                         <label>DOSA</label>
                    </div>
                    <div className='card'>
                         <img src='images/image8.jpg' alt=''></img>
                         <label>NOODLES</label>
                    </div>
                    <div className='card'>
                         <img src='images/image9.jpg' alt=''></img>
                         <label>ALL TYPE OF DOSA'S</label>
                    </div>
                    <div className='card'>
                         <img src='images/image10.jpeg' alt=''></img>
                         <label>DOSA</label>

          </div>
          </div>
          <div id='footer'>Copyright @ 2025. All rights reserved.
          </div>
      </>
    )
  }
}
