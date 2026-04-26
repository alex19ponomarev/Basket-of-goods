import { ProductItem } from "./ProductItem"
export const ProductList = ({ products, onAddToCart })=>{
    return(
        <div className="product-list">
{products.map(product=> (  
    <ProductItem
    key={product.id}
    product={product}
    onAddToCart={onAddToCart}
    />
 ))}
        </div>
    )
}