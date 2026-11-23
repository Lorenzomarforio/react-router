import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function DettagliProdotto() {

    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)


    const url = `https://fakestoreapi.com/products/${id}`

    useEffect(() => {
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("chiamata non ok")
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                setProduct(data)
            })
            .catch(error => {
                console.error('Errore nel recupero del prodotto:', error)
                navigate('/')
            })
    }, [id])


    if (!product) {
        return <p>Caricamento in corso...</p>
    }

    return (
        <div id="dettagliprodotto">
            <div className="detail-container">
                <img
                    src={product.image}
                    alt={product.title}
                    className="detail-img"
                />
                <div className="detail-info">
                    <h2>{product.title}</h2>
                    <p className="detail-category">{product.category}</p>
                    <p className="detail-description">{product.description}</p>
                    <h3 className="detail-price">€ {product.price}</h3>
                </div>
            </div>
        </div>
    )
}

export default DettagliProdotto