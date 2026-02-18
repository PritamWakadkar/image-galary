  import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Postcreate from './pages/Postcreate'
import Postshow from './pages/Postshow'
 
  const App = () => {
    return (
       
       <div>
           
          <Routes>
            <Route path='/create-post' element={<Postcreate/>} />
            <Route path='/post' element={ <Postshow />} />
          </Routes>
        
       </div>
    )
  }
  
  export default App