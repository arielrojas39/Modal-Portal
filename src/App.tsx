import Modal from './components/Modal'
import { useModalContext } from './context/useModalContext'
import './index.css'

function App() {
  const { setState } = useModalContext()
  const handleCick = () =>{
    setState(true)
    console.log('click')
  }
  return (
    <>
        <Modal>
          <h1 className="title">Portals</h1>
          <h2 className='text'>El modal se encuentra abierto. Lo particular sobre este portal es que trabaja por fuera de la App.tsx, literalmente se encuentra en el index.html y compartimos la informacion del modal a traves de un context, por lo tanto en el main.tsx envolvemos la App mediante un Provider para compartir el contexto.</h2>
        </Modal>
        <button className="button-open" onClick={handleCick}>Abrete sesamo</button>
    </>
  )
}

export default App
