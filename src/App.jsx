import Header from './components/Header'
import Accueil from './components/Accueil'
import ChiffresCles from './components/ChiffresCles'
import Programme from './components/Programme'
import ActiviteUne from './components/ActiviteUne'
import Inscription from './components/Inscription'
import InfosPratiques from './components/InfosPratiques'
import PiedDePage from './components/PiedDePage'

function App() {
  return (
    <>
      <Header />
      <main>
        <Accueil />
        <ChiffresCles />
        <ActiviteUne />
        <Programme />
        <Inscription />
        <InfosPratiques />
      </main>
      <PiedDePage />
    </>
  )
}

export default App
