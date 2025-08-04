import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){
  super();
  this.state={index: 0, slideCount: 3}; /*slidecount =3 bcz of 3 img */
  this.autoSlide = this.autoSlide.bind(this); 
  } 
  componentDidMount(){
   /* alert("Testing"); */
   /*this.autoSlide(); */
   this.interval = setInterval(this.autoSlide, 3000); /* 3000 means 3 sec delay (countinues fun call)*/
  }
  /*we can give any name */autoSlide(){
    let nextIndex= (this.state.index + 1 ) % this.state.slideCount; /* to modify any fun we can add/binded  inside a  constructor compulsary in react application */
    /*for every 3sec value is increment by 1 (after refresh again it start from 1) but we want only 0,1,2 so we divide by this.state.slideCount (means for every 3sec it change 0,1,2 again 0,1,2) */
    document.getElementById("slideRef").style.transform = `translateX(-${nextIndex * 100}%)`; /* `` this is multiline string formator (symbol-below esc we find) we can some value or expression but in single code we cant do bcz it treat all as string* (- neg is added bcz it moves 100% width from right to left )*/
    this.setState({index: nextIndex}); /*setstae is key to change the value of a state */
    /*alert(nextIndex); */
  }
  render() {
    const{index, slideCount} = this.state;
    return (
      <>
        <header>
          <div className='logo'>Sliding Page - Slide {index}</div>
        </header>
        <section>
          <div className='slider'>
            <div className='slides' id='slideRef'>
              <div className='slide s1'></div>
              <div className='slide s2'></div>
              <div className='slide s3'></div>
            </div>
          </div>
        </section>
        <footer>Copyright @ 2025. All rights reserved.</footer>
      </>
    );
  }
}

export default App;