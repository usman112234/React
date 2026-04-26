const Product = ({name, price, inStock, image}) => {
    return (
        <div>
            <img src={image}/>
            <h1>{name}</h1>
            <p>{price}€</p>
            <p>{inStock}</p>

        </div>
    );
};