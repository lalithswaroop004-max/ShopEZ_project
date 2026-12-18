
import {
  createContext,
  useContext,
  useMemo,
  useState
} from "react";

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = (product) => {
    setItems(current => {
      const existing = current.find(
        item => item._id === product._id
      );

      if (existing) {
        return current.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setItems(current =>
      current.filter(item => item._id !== id)
    );
  };

  const changeQuantity = (id, quantity) => {
    setItems(current =>
      current.map(item =>
        item._id === id
          ? { ...item, quantity: Math.max(1, Number(quantity)) }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const total = useMemo(
    () => items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ),
    [items]
  );

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      total
    }}>
      {children}
    </CartContext.Provider>
  );
}
