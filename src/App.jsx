import React, {useState} from 'react'
import Counter from './components/Counter'
import ShowMessage from './components/showmessage'
import HidePassword from './components/HidePassword'

function App() {

  return (
    <div>
  
      <Counter/>

      <b></b>
      <ShowMessage/>

      <b></b>
      <HidePassword/>
      
    </div>
  )
}

export default App
