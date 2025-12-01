const db = require('../db/db')
const {addToCart, removeFromCart, product} = require('../validation/cartValidation')



const addProduct = (req, res) => {
 const validate = product.validate(req.body)

  if(validate.error){
    return res.status(400).json({
      message : validate.error
    })
  }

    const { name, description, price } = validate.value;


  db.query(
    "insert into products (name, description, price) values (?, ?, ?)",
    [name, description, price],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "database error", err });
      }

      res.status(201).json({
        message: "product added",
        product: { id: result.insertId, name, description, price }
      });
    }
  );
};


const addCart = (req,res) => {
  const validate = addToCart.validate(req.body)

  if(validate.error){
    return res.status(400).json({
      message : validate.error
    })
  }

    const { productId, quantity } = validate.value;
  const userId = req.user.id;

  db.query('select * from products where id = ?', [productId], (err, result) => {

    if(err) return res.status(500).json({
      message : 'database error',
      err
    })

    if(result.length === 0){
      return res.status(404).json({
        message : 'product not found'
      })
    }

     const product = result[0]

    db.query('select * from cart_items where user_id = ? and product_id = ?', [userId, productId], (err, result) => {

      if(err){
        return res.status(500).json({
          message : 'database error',
          err
        })
      }

      if(result.length > 0){
        const quant = result[0].quantity + quantity

        db.query('update cart_items set quantity = ? where id = ?', [quant, result[0].id], () => {
          res.json('cart updated')
        })
      }

      else{
        db.query(
          "insert into cart_items (user_id, product_id, quantity) values (?,?,?)", [userId, productId, quantity], () => {
            res.json({
              message : "added to cart",
              product,
              quantity
            })
          }
        )
      }
    })
  })
}


const getCart = (req, res) => {

  const userId = req.user.id

  const command = `select c.id as cartItemId, p.id as productId, p.name, p.price, c.quantity, (p.price * c.quantity) as itemTotal
  from cart_items c
  join products p on c.product_id = p.id
  where c.user_id = ?`

  db.query(command, [userId], (err, result) => {

    if (err) return res.status(500).json({
      message : 'database error',
      err
    })

    const totalPrice = result.reduce((acc, currentItem) => {
  
      const itemTotal = Number(currentItem.itemTotal)
      return acc + itemTotal;
    }, 0)

    res.json({ result, totalPrice })
  })

}


const removeCart = (req, res) => {
  const validate = removeFromCart.validate(req.params)

  if (validate.error) {
    return res.status(400).json({ message: validate.error})
  }

  const id = validate.value.id;
  const userId = req.user.id;

  db.query(
    "select * from cart_items where id = ? and user_id = ?",
    [id, userId],
    function (err, result) {
      if (err)
        {
return res.status(500).json({ message: "database error", err })
        } 

      if (result.length === 0) {
        return res.status(404).json({ message: "item not found" })
      }

      db.query("delete from cart_items where id = ?", [id], () => {
        res.json({ message: "Item removed", result });
      })
    }
  )
}


const checkout = (req, res)  => {
  const userId = req.user.id;

  const command = `
    select c.id as cartItemId, p.id as productId, p.name, p.price, c.quantity,
    (p.price * c.quantity) as itemTotal
    from cart_items c
    join products p on c.product_id = p.id
    where c.user_id = ?
  `;

  db.query(command, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "database error", err })
    }

    if (result.length === 0) {
      return res.status(400).json({ message: "your cart is empty" })
    }

        let total = result.reduce((acc, item) => {
      return acc + Number(item.itemTotal)
    }, 0)

    db.query(
      "insert into orders (user_id, total, status) VALUES (?, ?, ?)",
      [userId, total, "completed"],
      (err, orderResult)  => {
        if (err){
return res.status(500).json({ message: "error in order", err })
        } 

        const orderId = orderResult.insertId;

        result.forEach((item) => {
          db.query(
            "insert into order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
            [orderId, item.productId, item.quantity, item.price]
          );
        });

        db.query("delete from cart_items where user_id = ?", [userId])

       res.json({
  message: "checkout successful",

  user: {
    id: req.user.id,
    name: req.user.name, 
    email: req.user.email
  },

  order: {
    orderId: orderId,
    totalAmount: total
  },

  products: result
})

      }
    )
  })
}




module.exports = {addProduct,addCart, getCart, removeCart, checkout}