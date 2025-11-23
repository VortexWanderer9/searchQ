import React from 'react'
import ProductRow from './ProductRow'
import ProductCategoryRow from './ProductCategoryRow'

function ProductTable({product, filterText, isStock }) {
    const row = []
    let lastCategory = null
    product.forEach((item) => {
        if(!item.name.toLowerCase().includes(filterText.toLowerCase())) {
            return
        }
        if(isStock && !product.stocked){
            return
        }
        if(product.category !== lastCategory){
            row.push(
                <ProductCategoryRow 
                category ={item.category}
             key={item.category}
                />
            )
        }
        row.push(
            <ProductRow 
             product={product}
            key={product.name} />
        )
         lastCategory = product.category;
})
  return (
    <div>
       <div>
        <span>Name</span>
        <span>Price</span>
        <span>{row}</span>
       </div>
    </div>
  )
}

export default ProductTable