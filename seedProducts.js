
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const sampleProducts = [
  {
    name: "Samsung Galaxy M35",
    description: "5G smartphone with AMOLED display and 6000mAh battery",
    price: 15999,
    image: "https://placehold.co/400x400?text=Samsung+M35",
    stock: 25,
    isActive: true
  },
  {
    name: "Apple iPhone 15",
    description: "Apple smartphone with A16 Bionic chip",
    price: 54999,
    image: "https://placehold.co/400x400?text=iPhone+15",
    stock: 15,
    isActive: true
  },
  {
    name: "HP Pavilion Laptop",
    description: "Intel Core i5 laptop with 16GB RAM",
    price: 58999,
    image: "https://placehold.co/400x400?text=HP+Laptop",
    stock: 10,
    isActive: true
  },
  {
    name: "Dell Wireless Mouse",
    description: "Ergonomic wireless mouse",
    price: 799,
    image: "https://placehold.co/400x400?text=Dell+Mouse",
    stock: 50,
    isActive: true
  },
  {
    name: "Sony Wireless Headphones",
    description: "Bluetooth headphones with noise cancellation",
    price: 4999,
    image: "https://placehold.co/400x400?text=Sony+Headphones",
    stock: 30,
    isActive: true
  },
  {
    name: "boAt Smart Watch",
    description: "Smart watch with fitness tracking",
    price: 1999,
    image: "https://placehold.co/400x400?text=Boat+Watch",
    stock: 40,
    isActive: true
  },
  {
    name: "Adidas Running Shoes",
    description: "Lightweight sports shoes",
    price: 3499,
    image: "https://placehold.co/400x400?text=Adidas+Shoes",
    stock: 20,
    isActive: true
  },
  {
    name: "Puma Cotton T-Shirt",
    description: "Comfortable casual cotton T-shirt",
    price: 999,
    image: "https://placehold.co/400x400?text=Puma+TShirt",
    stock: 60,
    isActive: true
  },
  {
    name: "American Tourister Backpack",
    description: "Durable backpack for college and travel",
    price: 1499,
    image: "https://placehold.co/400x400?text=Backpack",
    stock: 35,
    isActive: true
  },
  {
    name: "Philips Mixer Grinder",
    description: "Kitchen mixer grinder with multiple speed settings",
    price: 3299,
    image: "https://placehold.co/400x400?text=Mixer+Grinder",
    stock: 18,
    isActive: true
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const seller = await User.findOne({ role: "seller" });

    if (!seller) {
      throw new Error("No seller found. Create a seller account first.");
    }

    const products = sampleProducts.map((product) => ({
      ...product,
      seller: seller._id
    }));

    await Product.insertMany(products);

    console.log("10 sample products added successfully!");

  } catch (error) {
    console.error("Error adding products:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
