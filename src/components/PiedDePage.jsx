function PiedDePage() {
  const annee = new Date().getFullYear()

  return (
    <footer className="pied">
      <div className="pied-contenu">
        <p><strong>JOURNÉES TECH ISTILE</strong></p>
        <address>
          Contact : <a href="mailto:contact@istile.com">contact@istile.com</a>
        </address>
        <p><small>{`© ${annee} Tous droits réservés`}</small></p>
      </div>
    </footer>
  )
}

export default PiedDePage
