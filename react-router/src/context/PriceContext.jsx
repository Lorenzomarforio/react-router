import { createContext, useContext, useState } from "react";

// Creo il contesto, sopra invece lo importo
const PriceContext = createContext();

// Definisco il PriceProvider che sfrutta all'interno il provider del contesto
function PriceProvider({ children }) {
  // Aggiungo gli state
  const [lowPrice, setLowPrice] = useState(false);

  return (
    <PriceContext.Provider value={{ lowPrice, setLowPrice }}>
      {children}
    </PriceContext.Provider>
  );
}

// Definisco un hook per usare il contesto
function usePrice() {
  return useContext(PriceContext);
}

export { PriceProvider, usePrice };
