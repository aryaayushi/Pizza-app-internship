const mongoose = require('mongoose');
// const { Await } = require('react-router-dom');

// const mongoURI = "mongodb://localhost:27017/PizzaApp";
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/PizzaApp';

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
   console.log("✅ MongoDB connected successfully");

    const food_items_collection = mongoose.connection.db.collection("food_items");
    const food_categories_collection = mongoose.connection.db.collection("food_categories");

    const foodItemsData = await food_items_collection.find({}).toArray();
    const foodCategoriesData = await food_categories_collection.find({}).toArray();

    global.food_items = foodItemsData;
    global.food_categories = foodCategoriesData;

    console.log("✅ Data loaded into globals");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
module.exports = mongoDB;




