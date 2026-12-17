import { activites } from '../data/activites'

function Inscription() {
  return (
    <section id="inscription" className="bloc">
      <h2>Inscription</h2>
      <form className="formulaire">
        <label htmlFor="nom">Nom</label>
        <input id="nom" name="nom" type="text" />

        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" />

        <label htmlFor="activite">Activité</label>
        <select id="activite" name="activite">
          {activites.map(({ id, titre }) => (
            <option key={id} value={id}>{titre}</option>
          ))}
        </select>

        <button type="button">S’inscrire</button>
      </form>
    </section>
  )
}

export default Inscription
