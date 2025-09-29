const mongoose = require( "mongoose" );

//=== user
const userSchema = require( "./user/user.schema" );
exports.userModel = mongoose.model( "user", userSchema );

//===== Product
const productSchema = require( "./product/product.schema" );
exports.productModel = mongoose.model( "product", productSchema );

const orderSchema = require( "./order/order.schema" );
exports.orderModel = mongoose.model( "order", orderSchema );