import { BrowserRouter, Route, Routes } from 'react-router-dom'
//import './App.css'
import Dashboard from './components/Dashboard'
import Add from './components/Add'
import Edit from './components/Edit'
import Delete from './components/Delete'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/add" element={<Add/>} />
        <Route path="/edit/:id" element={<Edit/>} />
        <Route path="/delete/:id" element={<Delete/>} />
      </Routes>
    
    </BrowserRouter>
    
    </>
  )
}

export default App