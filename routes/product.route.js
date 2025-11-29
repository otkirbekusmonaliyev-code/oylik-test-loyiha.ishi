const express = require('express')
const {getproduct, postproduct, getproductById, updateproduct, deleteProduct } = require('../controllers/product.controller.js')

const route = express.Router()

route.get('/product', getproduct)
route.get('/product/:id', getproductById)
route.post('/product', postproduct)
route.put('/product/:id', updateproduct)
route.delete('/product/:id', deleteProduct)

module.exports = route