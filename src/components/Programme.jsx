import { activites } from '../data/activites'

function Programme() {
  const jours = [1, 2]
  const creneaux = ['08h30', '10h30', '14h00']

  return (
    <section id="programme" className="bloc">
      <h2>Programme</h2>
      <div className="defilement">
        <table>
          <thead>
            <tr>
              <th>Créneau</th>
              <th>Jour 1 (18 mars)</th>
              <th>Jour 2 (19 mars)</th>
            </tr>
          </thead>
          <tbody>
            {creneaux.map((heure) => (
              <tr key={heure}>
                <th>{heure}</th>
                {jours.map((numero) => {
                  const activite = activites.find((a) => a.jour === numero && a.creneau === heure)
                  return (
                    <td key={numero}>
                      <strong>{activite.titre}</strong>
                      <br />
                      {`${activite.type}, ${activite.salle}`}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Programme
