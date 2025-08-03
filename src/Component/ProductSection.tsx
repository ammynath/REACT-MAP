import Shop from "../pages/Shop";
import { useReducer } from "react";


interface Product {
  Id: number;
  text: string;
  price: string;
  brand: string;
  image: string;
  quantity?: number;
}

interface CartState {
  items: Product[];
}

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: { Id: number } }
  | { type: "CLEAR_CART" };

const ProductsSection = () => {
  
  const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
      case "ADD_TO_CART":
        return {
          items: [...state.items, { ...action.payload, quantity: 1 }]
        };
      case "REMOVE_FROM_CART":
        return {
          items: state.items.filter(item => item.Id !== action.payload.Id)
        };
      case "CLEAR_CART":
        return { items: [] };
      default:
        return state;
    }
  };

  const [cart, dispatch] = useReducer(cartReducer, { items: [] });

  const Data: Product[] = [
    {
      Id: 1,
      text: "Phones & Tablets.",
      price: "₦ 107,550",
      brand: "Hp Laptop",
      image: "/public/laptop4.webp",
    },
    {
      Id: 2,
      text: "Phones & Tablets.",
      price: "₦ 120,577",
      brand: "Samsung Galaxy A05",
      image: "/public/laptop5.webp",
    },
    {
      Id: 3,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "Redmi Products",
      image: "/public/redmi.jpg",
    },
    {
      Id: 4,
      text: "Phones & Tablets.",
      price: "₦ 320,000",
      brand: "Redmi Products",
      image: "/public/redmi2.webp"
    },
    {
      Id: 5,
      text: "Phone & Taplets",
      price: "₦ 350,000",
      brand: "Redmi Products",
      image:  "/public/redmi3.webp",
    },
   
    {
      Id: 7,
      text: "Phones & Tablets.",
      price: "₦ 40000",
      brand: "Nike Sneaker",
      image: "/public/shoe.jpg"
  },
  {
      Id: 7,
      text: "Sneaker.",
      price: "₦ 35,0000",
      brand: "Nike Sneaker",
      image: "/public/shoe3.jpg",
  },
  {
      Id: 8,
      text: "shoes.",
      price: "₦ 50,0000",
      brand: "Nike Sneaker",
      image: "/public/shoe6.jpg",
  },
  
  ];

  const handleAddToCart = (product: Product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div className="flex ">
      <div className="flex gap-4 justify-center items-center">
        {Data.map((item) => (
          <div key={item.Id}>
            <Shop
              image={item.image}
              text={item.text}
              price={item.price}
              brand={item.brand}
              onAddToCart={() => handleAddToCart(item)}
            />
          </div>
        ))}
      </div>

   
      <div className="mt-8 p-4 border-t">
        <h2 className="text-xl font-bold mb-4">Your Cart ({cart.items.length} items)</h2>
        {cart.items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <ul>
            {cart.items.map(item => (
              <li key={item.Id} className="mb-2">
                {item.brand} - {item.price} (Qty: {item.quantity || 1})
                <button 
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: { Id: item.Id } })}
                  className="ml-2 text-red-500"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        {cart.items.length > 0 && (
          <button 
            onClick={() => dispatch({ type: "CLEAR_CART" })}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductsSection;