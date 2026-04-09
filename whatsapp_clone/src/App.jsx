import Home from './components/home'
import Chat from './components/Chat'
import Login from './components/Login'
import NotFoundPage from './components/NotFoundPage'
import {Routes,Route} from 'react-router-dom'


function App() {
  

  return (
    <>
      <h1>Whatsapp-clone</h1>
      <Routes>
        {/*all routes should be listed here */}

        <Route path="/" element={<Home/>} ></Route>
        <Route path="/login" element={<Login/>} ></Route>
        <Route path="/chat/:chatId" element={<Chat/>} ></Route>
        <Route path="*" element={<NotFoundPage/>} ></Route>
        
      </Routes>
    </>
  )
}

export default App
