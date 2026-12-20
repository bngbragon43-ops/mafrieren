const thumbs = import.meta.glob('../assets/pictures/thumbs/*.jpg', { eager: true, import: 'default' })
const fulls = import.meta.glob('../assets/pictures/full/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const galleryAssets = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

// [id, titre, catégorie, largeur d'origine, hauteur d'origine]
const META = [
  ['01', 'Frieren et Fern sur la colline', 'Duo', 2576, 1449],
  ['02', 'Frieren — portrait officiel', 'Frieren', 2576, 1449],
  ['03', 'Frieren et son bâton', 'Frieren', 2576, 1449],
  ['04', 'La grotte de cristaux', 'Groupe', 2576, 1449],
  ['05', 'Regard vert', 'Frieren', 735, 689],
  ['06', 'Frieren emmitouflée', 'Fun', 736, 736],
  ['07', 'Regard néon', 'Frieren', 736, 1308],
  ['08', 'Éclats de cristal', 'Frieren', 736, 1308],
  ['09', 'Duel d’ombres', 'Combat', 2576, 1923],
  ['10', 'Fern et Frieren dans la neige', 'Duo', 2142, 1870],
  ['11', 'Frieren et la glace', 'Fun', 1920, 1080],
  ['12', 'Magie violette', 'Combat', 2576, 2323],
  ['13', 'Veillée à la lanterne', 'Frieren', 2576, 1449],
  ['14', 'Festin à la taverne', 'Groupe', 2576, 1449],
  ['15', 'Frieren et le feu de camp', 'Frieren', 2576, 1449],
  ['16', 'La bataille des éléments', 'Combat', 2576, 1449],
]

const originalPictures = META.map(([id, titre, cat, w, h]) => ({
  id, titre, cat, w, h,
  thumb: thumbs[`../assets/pictures/thumbs/${id}.jpg`] ?? fulls[`../assets/pictures/full/${id}.jpg`],
  full: fulls[`../assets/pictures/full/${id}.jpg`],
})).filter((picture) => picture.thumb && picture.full)

const basename = (path) => path.split('/').pop()
const galleryNames = new Set(Object.keys(galleryAssets).map(basename))
const addedGalleryPictures = Object.entries(galleryAssets).map(([path, thumb]) => {
  const filename = basename(path)
  const full = fulls[`../assets/pictures/full/${filename}`] ?? thumb
  return {
    id: `gallery-${filename}`,
    titre: `Illustration ${filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')}`,
    cat: 'Groupe',
    thumb,
    full,
  }
})
const addedFullPictures = Object.entries(fulls)
  .filter(([path]) => !galleryNames.has(basename(path)) && !META.some(([id]) => basename(path).replace(/\.[^.]+$/, '') === id))
  .map(([path, full]) => {
    const filename = basename(path)
    return {
      id: `full-${filename}`,
      titre: `Illustration ${filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')}`,
      cat: 'Groupe',
      thumb: full,
      full,
    }
  })

export const CATEGORIES = ['Tous', 'Frieren', 'Duo', 'Groupe', 'Combat', 'Fun']
export const PICTURES = [...originalPictures, ...addedGalleryPictures, ...addedFullPictures]
