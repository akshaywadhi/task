const express = require('express')
const userRouter = require('./router/userRouter')
const cartRouter = require("./router/cartRouter")
const dotenv = require('dotenv')



dotenv.config()
const app = express()
const port = process.env.PORT || 5000
app.use(express.json())
app.use('/users', userRouter)
app.use('/cart', cartRouter)


app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})