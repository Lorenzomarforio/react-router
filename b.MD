 useEffect(() => {
        if (product.price != null && Number(product.price) <= 30) {
            console.log('prodotto sotto i 30 euro:', product)
        }
    }, [product])