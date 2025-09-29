const app = require( "express" )();
const userRoute = require( "./user/user" );
const productRoute = require( "./product/product" );
const orderRoute = require( "./order/order" );
const { authMiddleware, checkRole } = require( "../auth/verifyToken" )

app.use( "/reg-user", userRoute );
app.use( "/get-user", authMiddleware, userRoute );
app.use( "/login-user", userRoute );


//========== product
app.use( "/add-product", authMiddleware, productRoute );
app.use( "/get-product", authMiddleware, productRoute );
app.use( "/get-specific-product", authMiddleware, productRoute );
app.use( "/edit-product", authMiddleware, productRoute );
app.use( "/delete-product", authMiddleware, productRoute );

//========== order
app.use( "/create-order", authMiddleware, orderRoute );
app.use( "/my-orders", authMiddleware, orderRoute );
app.use( "/get-my-orders", authMiddleware, orderRoute );


module.exports = app;