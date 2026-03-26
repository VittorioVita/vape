export const initialState = {
  isCartOpen: false,
  cart: [],
  total: 0,
  notification: null, // Per il toast message
  products: [
    // Estratto dal tuo HTML per simulare un database
    { id: 1, category: 'atomizzatori', name: 'Atomizzatori', count: '124 prodotti', price: 15.99, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/4735f26bcb-80594035ac94068beb6c.png', desc: 'Tank, RTA, RDA e dripper per ogni tipo di esperienza.', color: 'text-cyber-blue', bg: 'bg-cyber-blue', border: 'hover:border-cyber-blue', gradient: 'from-cyber-blue to-cyber-purple' },
    { id: 2, category: 'box-mod', name: 'Box Mod', count: '89 prodotti', price: 29.99, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/6cb7891f4d-58cc935ec4ab0bc957e2.png', desc: 'Batterie e mod di alta qualità per un controllo totale.', color: 'text-cyber-purple', bg: 'bg-cyber-purple', border: 'hover:border-cyber-purple', gradient: 'from-cyber-purple to-cyber-pink' },
    { id: 3, category: 'disposable', name: 'Usa e Getta', count: '156 prodotti', price: 4.99, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/dab52e4516-1a173935da00540a7879.png', desc: 'Dispositivi monouso pratici e convenienti.', color: 'text-cyber-pink', bg: 'bg-cyber-pink', border: 'hover:border-cyber-pink', gradient: 'from-cyber-pink to-neon-green' },
    { id: 4, category: 'liquids', name: 'Liquidi', count: '298 prodotti', price: 8.99, image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/f3c81a4ffd-495190cd5bf56c01dc42.png', desc: 'Aromi premium e liquidi di qualità superiore.', color: 'text-neon-green', bg: 'bg-neon-green', border: 'hover:border-neon-green', gradient: 'from-neon-green to-cyber-blue' },
    // ... puoi aggiungere gli altri qui
  ]
};

const ShopReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_CART':
      return {
        ...state,
        isCartOpen: !state.isCartOpen
      };
      
    case 'ADD_TO_CART':
      // Logica: Controlla se il prodotto è già nel carrello
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      let updatedCart;

      if (existingItem) {
        updatedCart = state.cart.map(item => 
          item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        updatedCart = [...state.cart, { ...action.payload, qty: 1 }];
      }

      // Calcolo nuovo totale
      const newTotal = updatedCart.reduce((acc, item) => acc + (item.price * item.qty), 0);

      return {
        ...state,
        cart: updatedCart,
        total: newTotal,
        isCartOpen: true, // Apre il carrello quando aggiungi
        notification: `Aggiunto: ${action.payload.name}`
      };

    case 'REMOVE_FROM_CART':
      const filteredCart = state.cart.filter(item => item.id !== action.payload);
      const reducedTotal = filteredCart.reduce((acc, item) => acc + (item.price * item.qty), 0);
      
      return {
        ...state,
        cart: filteredCart,
        total: reducedTotal
      };

    case 'CLEAR_NOTIFICATION':
      return {
        ...state,
        notification: null
      };

      case 'CHANGE_CART_QTY':
      // Payload atteso: { id: 123, qty: 5 }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: action.payload.qty }
            : item
        ),
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cart: [], // Svuota il carrello
        total: 0
      };

    default:
      return state;
  }
};

export default ShopReducer;