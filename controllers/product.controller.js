
const {readFile, writeFile} = require('../utils/fs.js')

function getproduct(req, res) {
    const product = readFile("./product.json")
    const users = readFile('./users.json')
    
    let productResult = []
    let products = {}
    for (let i of product) {
        products['id'] = i.id,
        products['name'] = i.name
        products['price'] = product.find(el => el.id == i.price)
        products['stock'] = i.stock,

        productResult.push(products)
    }
    return res.json({
        message: "Success",
        productResult
    })
}

function postproduct(req, res){
    const product = readFile("./product.json")
    const users = readFile('./users.json')
    const {price, stock} = req.body
    if(!(price && stock)) return res.json({
        message: "price and stock required"
    })
    
    const products = product.find(el => el.id == product.id)
    if(!products) res.json({
        status: 404,
        message: "product not found in this id"
    })
    let newProduct = {
        id: product[product.length - 1] ? product[product.length - 1].id + 1 : 1,
        name,
        price: price = price > 0 ? product.price : res.json({message: "Xatoluu"}),
        stock: stock = stock > 0 ? product.stock : res.json({message: "Xatoluu"})
        
    }
    product.push(newProduct)
    writeFile('./product.json', product)

    return res.json({
        status: 200,
        message: "Success",
        newProduct
    })


}

function getproductById(req, res){
    let product = readFile('./product.json')
    const id = +req.params.id
    let products = product.find(el => el.id == id)
    if (!products) return res.json({
        message: "product not found"
    })

    res.json({
        message: "Success",
        user
    })
}

function updateproduct(req, res){
    let product = readFile('./product.json')
    let body = req.body
    let products = product.find(el => el.id == req.params.id)
	if (!products)
    return res.json({ 
		message: "EROR"
	})

    products.name = body.name ? body.name : products.name
    products.stock = body.stock ? body.stock : products.stock
    writeFile('./product.json', product)

    res.json({
        message: "Succsess",
        products
    })
    }

function deleteProduct(req, res){
    let product = readFile('./product.json')
	let products = product.filter(el => el.id != req.params.id)
	writeFile('./product.json', products)

    products = !products.length ? res.json({message: "success delete of products"}) : res.json({message: "error delete of products"})
}

module.exports = {
    getproduct,
    postproduct,
    getproductById,
    updateproduct,
    deleteProduct
}