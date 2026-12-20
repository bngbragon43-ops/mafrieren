import PageHeader from '../components/PageHeader.jsx'
import CharCard from '../components/CharCard.jsx'
import { CHARACTERS } from '../data/characters.js'
import { ui } from '../ui.js'

export default function Personnages() {
  return (
    <main className={ui.page}>
      <PageHeader title="Personnages" sub="Clique sur une carte pour ouvrir sa fiche" />
      <div className={ui.cardsWide}>{CHARACTERS.map((p) => <CharCard key={p.id} p={p} />)}</div>
    </main>
  )
}
