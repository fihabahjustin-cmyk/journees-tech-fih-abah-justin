import { joursAvant } from '../utils/statistiques'

function Accueil() {
  const reste = joursAvant(2027, 3, 18)

  return (
    <section id="accueil" className="bloc banniere">
      <h1>Journées Tech</h1>
      <p>Deux jours pour apprendre, pratiquer et échanger.</p>
      <p>18 et 19 mars 2027, Campus ISTILE</p>
      <p className="compte">
        {reste > 0 ? `Jours restants avant le 18 mars 2027 : ${reste}` : 'L’événement a commencé'}
      </p>
    </section>
  )
}

export default Accueil
