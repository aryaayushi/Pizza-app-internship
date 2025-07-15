import React, { useState, useEffect, useRef } from 'react';
import { useDispatchCart, useCart } from './ContextReducer';

export default function Card1(props) {
  const dispatch = useDispatchCart();
  const data = useCart();
  const priceRef = useRef();

  const { item, options } = props;

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('half');

  const sizeOptions = item.CategoryName === 'Pizza'
    ? ['half', 'medium', 'full']
    : ['half', 'full'];

  useEffect(() => {
    if (priceRef.current) {
      setSize(priceRef.current.value || 'half');
    }
  }, []);

  // ✅ access from options[0] as per your data
  const unitPrice = options && options[0] && options[0][size]
    ? parseFloat(options[0][size])
    : 0;

  const finalPrice = unitPrice * qty;

  const handleAddToCart = async () => {
    await dispatch({
      type: 'ADD',
      id: item._id,
      name: item.name,
      price: finalPrice,
      qty: qty,
      size: size,
      img: item.img || ''
    });
    console.log(data);
  };

  return (
    <div className="card mt-3" style={{ width: '18rem', maxHeight: '360px' }}>
      <img
        src={item.img || 'https://via.placeholder.com/150'}
        className="card-img-top"
        alt={item.name}
        style={{ height: '150px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>

        <div className="container w-100">
          <select
            className="m-1 h-100 bg-success rounded"
            onChange={(e) => setQty(parseInt(e.target.value))}
            value={qty}
          >
            {Array.from(Array(6), (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <select
            className="m-2 h-100 bg-success rounded"
            ref={priceRef}
            onChange={(e) => setSize(e.target.value)}
            value={size}
          >
            {sizeOptions.map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>

          <div className="d-inline h-100">₹{finalPrice.toFixed(2)}/-</div>
        </div>
        <hr />
        <button className="btn btn-success ms-2" onClick={handleAddToCart}>
          Add To Cart
        </button>
      </div>
    </div>
  );
}
