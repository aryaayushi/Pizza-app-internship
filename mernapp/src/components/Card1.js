import React, { useState } from 'react';
import { useDispatchCart, useCart } from './ContextReducer';

export default function Card1(props) {
  const dispatch = useDispatchCart();
  const data = useCart();

  const { item } = props;

  // ✅ default size based on category
  const [size, setSize] = useState(
    item.CategoryName === 'Pizza' ? 'regular' : 'half'
  );

  const [base, setBase] = useState('');
  const [sauce, setSauce] = useState('');
  const [cheese, setCheese] = useState('');
  const [veggies, setVeggies] = useState([]);
  const [qty, setQty] = useState(1);

  // Pizza customization
  const pizzaBases = ['Thin Crust', 'Thick Crust', 'Cheese Burst', 'Whole Wheat', 'Gluten Free'];
  const sauces = ['Tomato Basil', 'Pesto', 'Barbecue', 'Alfredo', 'Chipotle'];
  const cheeses = ['Mozzarella', 'Cheddar', 'Parmesan', 'Vegan Cheese'];
  const veggieOptions = ['Onion', 'Capsicum', 'Mushroom', 'Olives', 'Corn', 'Paneer', 'Jalapeno'];

  // 🍕 Get price directly from database
  const getBasePriceFromDB = () => {
    if (!size || !item.options || !item.options[0]) return item?.price || 0;

    return parseInt(item.options[0][size.toLowerCase()]) || 0;
  };

  const basePrice = getBasePriceFromDB();

  // 🧀 Extra toppings
  const extraCheesePrice = cheese ? (cheese === 'Vegan Cheese' ? 50 : 30) : 0;
  const veggiePrice = veggies.length * 20;

  // ✅ Final price
  const finalPrice = (basePrice + extraCheesePrice + veggiePrice) * qty;

  // Toggle Veggie
  const toggleVeggie = (veg) => {
    if (veggies.includes(veg)) {
      setVeggies(veggies.filter((v) => v !== veg));
    } else {
      setVeggies([...veggies, veg]);
    }
  };

  // Add to Cart
  const handleAddToCart = async () => {
    if (item.CategoryName === 'Pizza' && (!base || !sauce || !cheese)) {
      alert('Please select Base, Sauce, and Cheese before adding!');
      return;
    }

    await dispatch({
      type: 'ADD',
      id: item._id,
      name: `${item.name}`,
      price: finalPrice,
      qty: qty,
      customization:
        item.CategoryName === 'Pizza'
          ? { size, base, sauce, cheese, veggies }
          : { size },
      img: item.img || ''
    });

    console.log('Cart:', data);
  };

  return (
    <div className="card mt-2 m-2 shadow-sm rounded-3" style={{ width: '22rem', maxHeight: '720px' }}>
      <img
        src={item.img || 'https://via.placeholder.com/150'}
        className="card-img-top"
        alt={item.name}
        style={{ height: '150px', objectFit: 'cover' }}
      />

      <div className="card-body p-2">
        <h5 className="card-title mb-1">{item.name}</h5>

        {/* SIZE selection */}
        <div className="mb-2">
          <label className="fw-semibold fs-6 d-block mb-1">
            {item.CategoryName === 'Pizza' ? 'Choose Size:' : 'Choose Portion:'}
          </label>
          <select
            className="form-select form-select-sm"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            {item.CategoryName === 'Pizza' ? (
              <>
                <option value="regular">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </>
            ) : (
              <>
                <option value="half">Half</option>
                <option value="full">Full</option>
              </>
            )}
          </select>
        </div>

        {/* Pizza Customization */}
        {item.CategoryName === 'Pizza' && (
          <>
            <div className="row mb-1">
              <div className="col-4">
                <label className="fw-semibold fs-6 d-block mb-1">Base</label>
                <select
                  className="form-select form-select-sm"
                  value={base}
                  onChange={(e) => setBase(e.target.value)}
                >
                  <option value="">Select</option>
                  {pizzaBases.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-4">
                <label className="fw-semibold fs-6 d-block mb-1">Sauce</label>
                <select
                  className="form-select form-select-sm"
                  value={sauce}
                  onChange={(e) => setSauce(e.target.value)}
                >
                  <option value="">Select</option>
                  {sauces.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-4">
                <label className="fw-semibold fs-6 d-block mb-1">Cheese</label>
                <select
                  className="form-select form-select-sm"
                  value={cheese}
                  onChange={(e) => setCheese(e.target.value)}
                >
                  <option value="">Select</option>
                  {cheeses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Veggies */}
            <label className="fw-bold">Choose Veggies:</label>
            <div className="d-flex flex-wrap mb-1">
              {veggieOptions.map((veg) => (
                <div key={veg} className="form-check me-2">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={veg}
                    checked={veggies.includes(veg)}
                    onChange={() => toggleVeggie(veg)}
                  />
                  <label className="form-check-label" htmlFor={veg}>
                    {veg}
                  </label>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Qty + Price + Add to Cart */}
        <div className="row mt-2 align-items-center">
          <div className="col-4 d-flex align-items-center">
            <label className="me-2 fw-semibold fs-6">Qty:</label>
            <select
              className="form-select form-select-sm w-auto"
              value={qty}
              onChange={(e) => setQty(parseInt(e.target.value))}
            >
              {Array.from(Array(6), (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="col-4 fw-bold text-center">₹{finalPrice}/-</div>

          <div className="col-4 text-end">
            <button className="btn btn-success btn-sm" onClick={handleAddToCart}>
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
