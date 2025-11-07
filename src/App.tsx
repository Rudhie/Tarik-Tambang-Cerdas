import './App.css'
import PlayerBoard from './shared/player-board'

function App() {

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6">
      <div className='grid grid-cols-3 gap-8 items-start justify-between'>
        <PlayerBoard/>
        <div className='text-center'>
          <span className='text-xl font-semibold'>Tarik Tambang Cerdas</span>
        </div>
        <PlayerBoard/>
      </div>
    </div>
  )
}

export default App
