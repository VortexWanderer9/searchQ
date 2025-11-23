import React from 'react'

const Search = ({
     filterText,
     isStock ,
     onFilterChange ,
     onStockOnly ,
}) =>{


    return (
        <form className='p-4'>
        <div className='w-full
         mt-5'>
            <div className='bg-emerald-500 rounded w-full'>
                <input type="text"
                 placeholder='Enter item........' 
                 value={filterText}
                 onChange={(e) => onFilterChange(e.target.value)} 
                 className='outline-none w-full py-1 px-2'/>
            </div>
                <div>
                     <label htmlFor="check">
                    <input
                     type="checkbox" 
                     checked = {isStock}
                     onChange={(e) => onStockOnly(e.target.checked)}
                     />
                        {" "}
           Only show products in stock
                 </label>
                </div>
        </div>
        
        </form>
    )
}

export default Search