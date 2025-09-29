import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductList,
  deleteProduct,
  saveProduct,
} from "../../core/data/redux/action/product/productActions";
import "../../style/Product.css";
import { addToCart } from "../../core/data/redux/slices/product/cart/cartSlice";
import { getUserInfo } from "../../core/util/getAuthHeader";

const ProductList = () => {
  const dispatch = useDispatch();
  const { productList, loading } = useSelector((state) => state.product);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    _id: null,
  });

  const [viewMode, setViewMode] = useState("list");

  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    dispatch(fetchProductList());

    // Get role from token
    const userInfo = getUserInfo();
    if (userInfo && userInfo.role) {
      setUserRole(userInfo.role);
    }
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(saveProduct(form)).then(() => {
      setForm({ name: "", price: "", description: "", image: "", _id: null });
    });
  };

  const handleEdit = (product) => setForm(product);

  return (
    <div className="product-container">
      <h2>Products</h2>

      {/* ===== Show form only for admin ===== */}
      {(userRole === "Admin") && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h3>{form._id ? "Edit Product" : "Add Product"}</h3>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setForm({ ...form, image: reader.result });
                };
                reader.readAsDataURL(file);
              }
            }}
          />
          {form.image && (
            <img
              src={form.image}
              alt="preview"
              style={{ width: "80px", height: "80px", objectFit: "cover", marginTop: "5px" }}
            />
          )}

          <button type="submit" className="btn-submit">
            {form._id ? "Update" : "Create"} Product
          </button>
        </form>
      )}

      {/* ===== Toggle Buttons ===== */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
        <button
          className={`btn-toggle ${viewMode === "list" ? "active" : ""}`}
          onClick={() => setViewMode("list")}
          style={{ marginRight: "8px" }}
        >
          List View
        </button>
        <button
          className={`btn-toggle ${viewMode === "grid" ? "active" : ""}`}
          onClick={() => setViewMode("grid")}
        >
          Grid View
        </button>
      </div>

      {/* ===== Product List ===== */}
      <h3>Product List</h3>
      {loading ? (
        <p>Loading...</p>
      ) : viewMode === "list" ? (
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {productList.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.description}</td>
                <td>
                  {product.image && <img src={product.image} alt="" className="product-img" />}
                </td>
                <td>
                  {(userRole === "Admin" || userRole === "SuperAdmin") && (
                    <>
                      <button onClick={() => handleEdit(product)} className="btn-edit">
                        Edit
                      </button>
                      <button
                        onClick={() => dispatch(deleteProduct(product._id))}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </>
                  )}
                  <button onClick={() => dispatch(addToCart(product))} className="btn-cart">
                    Add to Cart
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="product-grid">
          {productList.map((product) => (
            <div key={product._id} className="product-card">
              {product.image && <img src={product.image} alt={product.name} className="product-card-img" />}
              <h4>{product.name}</h4>
              <p className="price">₹{product.price}</p>
              <p className="desc">{product.description}</p>
              <div className="card-actions">
                {(userRole === "Admin" || userRole === "SuperAdmin") && (
                  <>
                    <button onClick={() => handleEdit(product)} className="btn-edit">
                      Edit
                    </button>
                    <button
                      onClick={() => dispatch(deleteProduct(product._id))}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </>
                )}
                <button onClick={() => dispatch(addToCart(product))} className="btn-cart">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
