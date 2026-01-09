import './App.css'
import EmployeeComponent from './components/EmployeeComponent.jsx'
import ListEmployeeComponent from './components/ListEmployeeComponent.jsx'
import HeaderComponent from './components/HeaderComponent.jsx'
import FooterComponent from './components/FooterComponent.jsx'
import { BrowserRouter, Routes , Route} from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
          <Routes>
            {/* // http://localhost:5173  */}
            <Route path="/" element={<ListEmployeeComponent />} />
            {/* // http://localhost:5173/employees */}
            <Route path='/employees' element={<ListEmployeeComponent />} />
            {/* // Http://localhost:5173/add-employee */}
            <Route path='/add-employee' element={<EmployeeComponent />} />  

            {/* //http://localhost:5173/update-employee/:id */}
            <Route path='/edit-employee/:id' element={<EmployeeComponent />} />  
          </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
