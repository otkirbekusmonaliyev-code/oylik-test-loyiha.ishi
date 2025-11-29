const express = require('express')
const userRoute = require('./routes/users.route.js')
const productRoute = require('./routes/product.route.js')
const orderRoute = require('./routes/order.route.js')
const app = express()

app.use(express.json())
app.use(userRoute)
app.use(productRoute)
app.use(orderRoute)

app.listen(4000, () => console.log("*4000"))