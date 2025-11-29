const { readFile, writeFile } = require('../utils/fs.js')
const users = readFile('./users.json')

const getOrders = (req, res) => {
    const orders = readFile('./order.json')
    return res.json({
        message: "Success",
        orders
    })
}

const getOrderById = (req, res) => {
    const orders = readFile('./order.json')
    const id = +req.params.id
    const order = orders.find(el => el.id == id)
    
    if (!order) {
        return res.json({
            message: "Order not found"
        })
    }

    return res.json({
        message: "Success",
        order
    })
}

const createOrder = (req, res) => {
    const orders = readFile('./order.json')
    const users = readFile('./users.json')
    const products = readFile('./product.json')
    
    const { userId, productId, quantity } = req.body


    if (!(userId && productId && quantity)) {
        return res.json({
            message: "userId, productId and quantity required"
        })
    }

    if (quantity <= 0) {
        return res.json({
            message: "Quantity must be greater than 0"
        })
    }

    const user = users.find(el => el.id == userId)
    if (!user) {
        return res.json({
            message: "User not found"
        })
    }

    const product = products.find(el => el.id == productId)
    if (!product) {
        return res.json({
            message: "Product not found"
        })
    }

    if (product.stock < quantity) {
        return res.json({
            message: `Not enough stock. Available: ${product.stock}`
        })
    }

    const totalPrice = product.price * quantity

    const newOrder = {
        id: orders[orders.length > 0] ? orders[orders.length - 1].id + 1 : 1,
        userId,
        productId,
        quantity,
        totalPrice,
        createdAt: new Date().toISOString()
    }

    const updatedProducts = products.map(p => 
        p.id == productId ? { ...p, stock: p.stock - quantity } : p
    )

    orders.push(newOrder)
    writeFile('./order.json', orders)
    writeFile('./product.json', updatedProducts)

    return res.json({
        message: "Order created successfully",
        newOrder
    })
}

module.exports = {
    getOrders,
    getOrderById,
    createOrder
}