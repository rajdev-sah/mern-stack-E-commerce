import { Loading } from "@/components";
import http from "@/http";
import { imgUrl } from "@/library/functions";
import type { CartItem, ProductData } from "@/library/interfaces";
import { clearCart, setCart } from "@/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { string } from "yup";

export const Checkout: React.FC = () => {
   const cart: CartItem = useSelector((state: any) => state.cart.value)
   const [totalQty, setTotalQty] = useState<number>(0)
     const [totalPrice, setTotalPrice] = useState<number>(0)
   const [loading, setLoading] = useState<boolean>(false)
    const dispatch = useDispatch()
     const navigate = useNavigate()
     useEffect(() => {
           if(Object.keys(cart).length > 0){
              let tq = 0, tp = 0
    
              for(let id in cart) {
                tq += cart[id].qty
                  
                const product = cart[id].product
                const price = product.discountedPrice > 0 ? product.discountedPrice : product.price
                
                tp += price * cart[id].qty
              }
    
               setTotalQty(tq)
               setTotalPrice(tp)
           } else {
            setTotalQty(0)
            setTotalPrice(0)
           }
       }, [cart])

       const updateQty = (product: ProductData, qty: number) => {
            
        const price = product.discountedPrice > 0 ? product.discountedPrice : product.price
        const total = price * qty

        dispatch(setCart({
            ...cart,
            [product._id] : {
                product,
                price,
                total,
                qty
            }
        }))
       }

       const removeItem = (id: string) => {
          let temp: CartItem = {}

          for(let k in cart) {
            if(k != id) {
                temp= {
                    ...temp,
                    [k]: cart[k]
                }
            }
          }
           if(Object.keys(temp).length > 0 ){
            dispatch(setCart(temp))
           } else {
               dispatch(clearCart())
           }
       }
       const handleCheckout = () => {
             setLoading(true)

             const cartList = Object.values(cart).map(item => {
                return {
                  productID : item.product._id,
                  qty : item.qty
                }
             })
             http.post('/checkout', {cart: cartList})
               .then(() => {
                   dispatch(clearCart())
                   navigate('/profile')
               })
               .catch(() => {})
               .finally(() => { setLoading(false)})
       }

  return loading ? <Loading/> : <>
      <div className="col-12">
        <div className="row">
          <div className="col-12 mt-3 text-center text-uppercase">
            <h2>Booking Cart</h2>
          </div>
        </div>

        <main className="row">
          <div className="col-12 bg-white py-3 mb-3">
            <div className="row">
              <div className="col-lg-6 col-md-8 col-sm-10 mx-auto table-responsive">
                {Object.keys(cart).length > 0 ?  <div className="row">
                  <div className="col-12">
                    <table className="table table-striped table-hover table-sm">
                      <thead>
                        <tr>
                          <th>product</th>
                          <th>Price</th>
                          <th>Qty</th>
                          <th>Amount</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                    
                       {Object.values(cart).map(item => <tr key={item.product._id}>
                          <td>
                            <img
                              src={imgUrl(item.product.images[0])}
                              className="img-fluid me-3" 
                            />
                            {item.product.name}
                          </td>
                          <td>Rs. {item.price}</td>
                          <td>
                            <input type="number" min="1" value={item.qty} onChange={({target})=>
                                 updateQty(item.product, parseInt(target.value))} />
                          </td>
                          <td>Rs. {item.total}</td>
                          <td>
                            <button className="btn btn-link text-danger" onClick={() => 
                                removeItem(item.product._id)
                            }>
                              <i className="fas fa-times"></i>
                            </button>
                          </td>
                        </tr>)}
                      </tbody>
                      <tfoot>
                        <tr>
                          <th colSpan={2} className="text-right">
                            Total
                          </th>
                          <th>{totalQty}</th>
                          <th>Rs. {totalPrice}</th>
                          
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <div className="col-12 text-right">
                    <button
                      className="btn btn-outline-secondary me-3"
                      type="submit" onClick={() => 
                        dispatch(clearCart())
                      }
                    >
                      Clear Cart
                    </button>
                    <button className="btn btn-outline-success" onClick={handleCheckout}>
                      Checkout
                    </button>
                  </div>
                </div>: <h4 className="text-center">Cart is empty</h4>}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  
};
