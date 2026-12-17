export function calculerChiffres(liste) {
  const totalPlaces = liste.reduce((somme, { places }) => somme + places, 0)
  const totalInscrits = liste.reduce((somme, { inscrits }) => somme + inscrits, 0)
  const completes = liste.filter(({ places, inscrits }) => inscrits >= places).length
  const taux = totalPlaces > 0 ? Math.round((totalInscrits / totalPlaces) * 100) : 0

  return {
    nombre: liste.length,
    totalPlaces,
    restantes: totalPlaces - totalInscrits,
    completes,
    taux: `${taux} %`,
  }
}

export function trouverALaUne(liste) {
  return liste.reduce((max, activite) => (activite.inscrits > max.inscrits ? activite : max))
}

export function mentionPlaces({ places, inscrits }) {
  return inscrits >= places ? 'Complet' : `Places disponibles : ${places - inscrits}`
}

export function joursAvant(annee, mois, jour) {
  const date = new Date()
  const aujourdhui = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const cible = Date.UTC(annee, mois - 1, jour)
  return Math.round((cible - aujourdhui) / 86400000)
}
