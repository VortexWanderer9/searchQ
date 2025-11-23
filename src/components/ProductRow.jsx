import React from 'react'

function ProductRow({product}) {
    const name = product.stocked ? (product.name) : (<span style={{ color: "red" }}>{product.name}</span>)
  return (
    <div>
        <span>{name}</span>
        <span>{product.price}</span>

    </div>
  )
}

export default ProductRow