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