const {Schema, model} = require('mongoose')
const { StringRequired, modelConfig, booleanTrue, numberRequired, relation } = require('../library/constants')

/* const productSchema = new Schema({
    name: StringRequired,
    price: IntegerValue,
    discountedPrice: IntegerValue,
    description: StringRequired,
    summery: StringRequired,
    categoryId: IntegerValue,
    brandId: StringRequired,
    //Image:
    featured: StringRequired 
},modelConfig) */

const Product = model('Product', new Schema({
    name: StringRequired,
    price: numberRequired,
    discountedPrice: {type: Number, default: 0},
    description: StringRequired,
    summary: StringRequired,
    categoryId: {...relation, ref: 'Category'},
    brandId: {...relation, ref: 'Brand'},
    images: [StringRequired],
    status: booleanTrue,
    featured: {type: Boolean, default: false},
}, modelConfig))

module.exports = Product