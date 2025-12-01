const joi = require('joi')


const addToCart = joi.object({
  productId : joi.number().integer().required(),
  quantity : joi.number().integer().min(1).required()
})


const removeFromCart = joi.object({
  id : joi.number().integer().required()
})



const product = joi.object({
  name: joi.string().min(2).max(255).required(),
    description: joi.string().min(2).max(255).required(),
  price: joi.number().positive().required(),
  
});


module.exports = {addToCart, removeFromCart, product}