import { createContext, useContext, useState } from "react";


// Creo il contesto, sopra invece lo importo. Da slide Pricecontext è Countcontext
const PriceContext = createContext();

// Definisco il PriceProvider che sfrutta all'interno il provider del contesto. Priceprovider sarebbe   Counterprovider
function PriceProvider({ children }) {
  // Aggiungo gli state. lowprice e setlowprice sono count e setcount
  const [lowPrice, setLowPrice] = useState(false);

  return (
    <PriceContext.Provider value={{ lowPrice, setLowPrice }}>
      {children}
    </PriceContext.Provider>
  );
}

// Definisco un hook per usare il contesto
function useLowPrice() {
  return useContext(PriceContext);
  return context
}

export { PriceProvider, useLowPrice };
