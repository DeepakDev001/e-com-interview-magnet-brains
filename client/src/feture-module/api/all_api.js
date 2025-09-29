export const all_api_endpoit = {
  //============ auth_api_path =====================//
  userReg: "/api/reg-user/userId",
  userList: "/api/get-user/getList",
  userLogin: "/api/login-user/byId",

  //==== order checkout
  createOrder: "/api/create-order/orderId",
  fetchOrders: "/api/get-my-orders/",

  //==== product
  createProduct: "/api/add-product/productId",
  listProduct: "/api/get-product/getList",
  listProductGetById: "/api/get-specific-product/",
  editProduct: "/api/edit-product/",
  deleteProduct: "/api/delete-product/",
};
