import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card1 from '../components/Card1';


export default function Home1() {
  const [foodCat, setFoodCat] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [search,setSearch]=useState('');

  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/foodData", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      response = await response.json();
     setFoodItems(response[0]);
     setFoodCat(response[1]);
    } catch (error) {
      console.error("❌ Error fetching food data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

   return (
    <div>
      <Navbar />
      <div id="carouselExampleControls" className="carousel slide" data-ride="carousel" style={{objectFit:"contain !important"}}>
  <div className="carousel-inner" id='carousel'>
    <div className="carousel-caption" style={{zIndex:"10"}}>
        <div className='d-flex justify-content-center'>
            <input className='form-control me-2'type='search' placeholder='Search' aria-label='Search' value={search} onChange={(e)=>{setSearch(e.target.value)}} />
            {/* <button className='btn-btn-outline-success text-white bg-success' type='Submit'>Search</button> */}
        </div>
        </div>
        <div className="carousel-item active">
      <img src="https://img.freepik.com/free-photo/mixed-pizza-sausages-chicken-arugula-olives-cheese-pepper-top-view_141793-2398.jpg?semt=ais_hybrid&w=740" className="d-block w-100"  style ={{ filter:"brightness(30%)"}} alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://thumbs.dreamstime.com/b/delicious-pepperoni-pizza-melted-cheese-herbs-steam-delicious-pepperoni-pizza-melted-cheese-herbs-steam-ai-355674648.jpg" className="d-block w-100" style ={{ filter:"brightness(30%)"}} alt="..."/>
    </div>
    
    </div>
    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>

  </div>
      <div className="container">
        {foodCat.length > 0 ? (
          foodCat.map((category) => {
            const filteredItems = foodItems.filter(
              (item) => item.CategoryName === category.CategoryName  && (item.name.toLowerCase().includes(search.toLocaleLowerCase()))
            );

            return (
              <div key={category._id}>
                <div className="fs-3 m-3">{category.CategoryName}</div>
                <hr />
                {filteredItems.length > 0 ? (
                  <div className="row">
                    {filteredItems.map((item) => (
                      <div key={item._id} className="col-12 col-md-6 col-lg-4">
                        <Card1 item={item} options={item.options}
                         />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-muted">No items found in this category.</div>
                )}
              </div>
            );
          })
        ) : (
          <div>Loading...</div>
        )}
      </div>
      <Footer />
    </div>
  );
}