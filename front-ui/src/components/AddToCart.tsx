import type { CartItem, ProductData } from "@/library/interfaces";
import { Product } from "@/pages/front";
import { setCart } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export const AddToCart: React.FC<{Product: ProductData,qty?: number}> = ({Product, qty = 1}) => {
    const cart: CartItem = useSelector((state: any) => state.cart.value)

   const dispatch = useDispatch()

   const addCart = () => {
     const price = Product.discountedPrice > 0 ? Product.discountedPrice : Product.price
     let qt = qty

     if(Product._id in cart) {
      qt += cart[Product._id].qty
     }

     const total = price * qt

     dispatch(setCart({
       ...cart,
       [Product._id]: {
        Product,
        price,
        total,
        qty:qt
       }
     }))

     toast.success('Product added in cart')
   }

    return <>
    <button className="btn btn-outline-dark" type="button" onClick={addCart}>
              <i className="fas fa-cart-plus me-2"></i>Add to cart
            </button>
            </>
}