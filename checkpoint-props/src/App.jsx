
import './App.css'
import Player from './components/Player'
import players from './data/players'

function App() {
  

  return (
    <>
    {
      players.map((p,i)=>(
        <Player player={p} key={i} />
      ))
    }
    
    </>
  )
}

export default App
