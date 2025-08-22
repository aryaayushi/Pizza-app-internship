// 
// Routes/DisplayData.js
const express = require('express');
const router = express.Router();

router.post('/foodData', (req, res) => {
  try {
    res.json([global.food_items, global.food_categories]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
