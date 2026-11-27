import { PriceProvider } from "../context/PriceContext"
import { DettagliProdotto } from '../pages/DettagliProdotto'
function PriceProvider({ children }) {
    const [lowPrice, setLowPrice] = useState(false)
    return (
        <PriceContext.Provider
            value={{
                lowPrice,
                setLowPrice,
            }}
        >
            {children}
        </PriceContext.Provider>
    )
}


export default PriceProvider