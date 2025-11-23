import './App.css'
import FilterableProductTable from './components/FilterableProductTable'
import PRODUCTS from './Project'

function App() {


  return (
    <>
   <FilterableProductTable  products = {PRODUCTS}/>
    </>
  )
}

export default App
