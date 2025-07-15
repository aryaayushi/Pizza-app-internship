import React from 'react'

export default function Carousal() {
  return (
    <div>
        <div id="carouselExampleControls" className="carousel slide" data-ride="carousel" style={{objectFit:"contain !important"}}>
  <div className="carousel-inner" id='carousel'>
    <div className="carousel-caption" style={{zIndex:"10"}}>
        <form className='d-flex'>
            <input className='form-control me-2'type='search' placeholder='Search' aria-label='Search' />
            <button className='btn-btn-outline-success text-white bg-success' type='Submit'>Search</button>
        </form>
        </div>
        <div class="carousel-item active">
      <img src="https://img.freepik.com/free-photo/mixed-pizza-sausages-chicken-arugula-olives-cheese-pepper-top-view_141793-2398.jpg?semt=ais_hybrid&w=740" className="d-block w-100"  style ={{ filter:"brightness(30%)"}} alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://thumbs.dreamstime.com/b/delicious-pepperoni-pizza-melted-cheese-herbs-steam-delicious-pepperoni-pizza-melted-cheese-herbs-steam-ai-355674648.jpg" className="d-block w-100" style ={{ filter:"brightness(30%)"}} alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://img.freepik.com/premium-photo/pizza-is-tray-with-fire-it_960117-533.jpg?semt=ais_hybrid&w=740" classNzme="d-block w-100" style ={{ filter:"brightness(30%)"}} alt="..."/>
    </div>
    </div>
  </div>
    </div>
  )
}
