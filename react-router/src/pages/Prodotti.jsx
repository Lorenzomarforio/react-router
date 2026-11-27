import { useEffect, useState } from 'react'

function Prodotti() {
    const [products, setProducts] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Chiamata non riuscita')
                }
                return response.json()
            })
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('La risposta non contiene una lista di prodotti')
                }
                setProducts(data)
            })
            .catch(error => {
                console.error('Errore nel recupero dei prodotti:', error)
                setError('Impossibile caricare i prodotti.')
            })
    }, [])

    const prodottiSotto30 = products.filter(
        prodotto => Number(prodotto.price) <= 30
    )

    return (
        <div>
            <h1>Prodotti sotto i 30 €</h1>
            {error && <p>{error}</p>}
            {prodottiSotto30.map(prodotto => (
                <div key={prodotto.id}>
                    <h2>{prodotto.title}</h2>
                    <p>€ {prodotto.price}</p>
                </div>
            ))}
        </div>
    )
}

export default Prodotti
