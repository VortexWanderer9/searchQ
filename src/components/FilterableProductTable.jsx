import React, { useState } from 'react'
import Search from './Search';
import ProductTable from './ProductTable';

function FilterableProductTable({products}) {
    const [filterText, setFilterText ] = useState('')
    const [isStock, setStock] = useState(false)
    console.log(products);
    
  return (
    <>
    <Search
     filterText ={filterText} 
     isStock ={isStock} 
     onFilterChange = {setFilterText}
      onStockOnly = {setStock}
      />

      <ProductTable 
       product = {products}
       filterText = {filterText}
       isStock = {isStock}
       />

    </>
  )
}

export default FilterableProductTable