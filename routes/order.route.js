const express = require('express')
const { getOrders, getOrderById, createOrder } = require('../controllers/order.controller.js')

const route = express.Router()

route.get('/order', getOrders)
route.get('/order/:id', getOrderById)
route.post('/order', createOrder)

module.exports = route