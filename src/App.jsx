import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Histoire from './pages/Histoire.jsx'
import Personnages from './pages/Personnages.jsx'
import Personnage from './pages/Personnage.jsx'
import Magie from './pages/Magie.jsx'
import Episodes from './pages/Episodes.jsx'
import Musique from './pages/Musique.jsx'
import Galerie from './pages/Galerie.jsx'
import FondsEcran from './pages/FondsEcran.jsx'
import Citations from './pages/Citations.jsx'
import Quiz from './pages/Quiz.jsx'
import LivreDor from './pages/LivreDor.jsx'
import APropos from './pages/APropos.jsx'
import NotFound from './pages/NotFound.jsx'

// HashRouter : fonctionne partout (hébergement statique, ouverture locale) sans configuration serveur
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="histoire" element={<Histoire />} />
          <Route path="personnages" element={<Personnages />} />
          <Route path="personnages/:id" element={<Personnage />} />
          <Route path="magie" element={<Magie />} />
          <Route path="episodes" element={<Episodes />} />
          <Route path="musique" element={<Musique />} />
          <Route path="galerie" element={<Galerie />} />
          <Route path="fonds-ecran" element={<FondsEcran />} />
          <Route path="citations" element={<Citations />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="livre-dor" element={<LivreDor />} />
          <Route path="a-propos" element={<APropos />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
