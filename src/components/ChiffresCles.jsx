import { activites } from '../data/activites'
import { calculerChiffres } from '../utils/statistiques'

function ChiffresCles() {
  const { nombre, totalPlaces, restantes, completes, taux } = calculerChiffres(activites)

  return (
    <section className="bloc">
      <h2>Chiffres clés</h2>
      <ul className="chiffres">
        <li><strong>{nombre}</strong> Activités</li>
        <li><strong>{totalPlaces}</strong> Places au total</li>
        <li><strong>{restantes}</strong> Places restantes</li>
        <li><strong>{completes}</strong> Activités complètes</li>
        <li><strong>{taux}</strong> Taux de remplissage</li>
      </ul>
    </section>
  )
}

export default ChiffresCles
