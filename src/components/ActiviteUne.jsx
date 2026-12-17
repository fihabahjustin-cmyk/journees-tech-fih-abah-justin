import { activites } from '../data/activites'
import { trouverALaUne, mentionPlaces } from '../utils/statistiques'

function ActiviteUne() {
  const une = trouverALaUne(activites)
  const { titre, type, salle, places, inscrits } = une

  return (
    <section id="une" className="bloc">
      <h2>Activité à la une</h2>
      <div className="carte">
        <h3>{titre}</h3>
        <p>{`${type}, ${salle}`}</p>
        <p>{`${inscrits} inscrits sur ${places} places`}</p>
        <p className="mention">{mentionPlaces(une)}</p>
      </div>
    </section>
  )
}

export default ActiviteUne
