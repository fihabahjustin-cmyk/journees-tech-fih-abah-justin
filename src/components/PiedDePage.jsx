function PiedDePage() {
  const annee = new Date().getFullYear()

  return (
    <footer className="pied">
      <p>{`© ${annee} Journées Tech`}</p>
      <p>Contact : <a href="mailto:contact@example.com">contact@example.com</a></p>
    </footer>
  )
}

export default PiedDePage
