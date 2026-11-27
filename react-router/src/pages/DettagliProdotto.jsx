import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function DettagliProdotto() {
    const navigate = useNavigate()
    const { id } = useParams()
    const url = `https://fakestoreapi.com/products/${id}`
    const [product, setProduct] = useState({})

    useEffect(() => {
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Chiamata non riuscita')
                }
                return response.json()
            })
            .then(data => {
                setProduct(data)
            })
            .catch(error => {
                console.error('Errore nel recupero del prodotto:', error)
                navigate('/')
            })
    }, [url, navigate])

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









    // return (
    //     <div id="dettagliprodotto">

    //         <div className="detail-container">
    //             <img
    //                 src={product.image}
    //                 alt={product.title}
    //                 className="detail-img"
    //             />
    //             <div className="detail-info">
    //                 <h2>{product.title}</h2>
    //                 <p className="detail-category">{product.category}</p>
    //                 <p className="detail-description">{product.description}</p>
    //                 <h3 className="detail-price">€ {product.price}</h3>
    //             </div>
    //         </div>
    //     </div>
    // )
}

export default DettagliProdotto
