# JOURNÉES TECH ISTILE

Auteur : Fih Abah Justin

## Lancer le projet

```bash
npm install
npm run dev
npm run build
```

## Arbre des composants

```
App
├── Header
│   └── Menu
├── main
│   ├── Accueil
│   ├── ChiffresCles
│   ├── Programme
│   ├── ActiviteUne
│   ├── Inscription
│   └── InfosPratiques
└── PiedDePage
```

## Partie D : erreurs corrigées

| Erreur | Correction |
|---|---|
| Nom `infos _pratique` : espace et minuscule | `InfosPratiques` (PascalCase) |
| Plusieurs éléments retournés sans parent | Une balise `section` les englobe |
| Attribut `class` | `className` |
| Guillemet non fermé dans `class="lieu>` | `className="lieu"` |
| Balise `img` non fermée | `<img />` |
| Image sans attribut `alt` | Ajout de `alt` |
| Chemin relatif `favicon.svg` | `/favicon.svg` (dossier `public`) |
| Attribut `for` | `htmlFor` |
| Balise `input` non fermée | `<input />` |
| Attribut `type` placé hors de la balise | Déplacé dans `input` |
| Valeur `type="texte"` | `type="text"` |
| Composant non exporté | `export default InfosPratiques` |
