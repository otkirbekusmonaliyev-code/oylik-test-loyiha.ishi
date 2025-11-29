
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
    const {name, price, stock} = req.body
    if(!(name && price && stock)) return res.json({
        message: "price and stock required"
    })
    
    const products = product.find(el => el.price == price)
    if(!products) res.json({
        status: 404,
        message: "product not found in this id"
    })

    if (price <= 0) {
        return res.json({
            status: 400,
            message: "Price must be greater than 0"
        });
    }
    
    if (stock <= 0) {
        return res.json({
            status: 400,
            message: "Stock must be greater than 0"
        });
    }

    let newProduct = {
        id: product[product.length - 1] ? product[product.length - 1].id + 1 : 1,
        name: name,
        price: price,
        stock: stock
        
    }
    product.push(newProduct)
    writeFile('./product.json', product)

    res.json({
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
        products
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

    res.json({
		message: "success delete of product"
	})
}

module.exports = {
    getproduct,
    postproduct,
    getproductById,
    updateproduct,
    deleteProduct
}