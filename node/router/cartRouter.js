const express = require("express");
const auth = require("../midddleware/authMiddleware");

const cartRouter = express.Router();

const {
 addProduct, addCart, getCart, removeCart, checkout
} = require("../controller/cartController");


cartRouter
.post("/addproduct", addProduct)
.post("/addtocart",auth, addCart)
.get("/getcart",auth, getCart)
.delete('/removecart/:id', auth, removeCart)
.post('/checkout', auth, checkout);


module.exports = cartRouter;
