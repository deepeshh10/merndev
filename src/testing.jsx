import React, { Component } from 'react';
import coffee from './assets/image.png';

export default class Testing extends Component {
  render() {
    return (
      <div>
        <h1 style={{color: 'blue',border: '2px solid red'}}>COFFEE</h1>
        <img src={coffee} alt="coffee mug" height={400} width={400} />
        {/* <Button variant="contained">Contained</Button> */}
      </div>
    );
  }
}
