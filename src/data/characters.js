import frieren from '../assets/frieren.jpg'
import fern from '../assets/fern.jpg'
import stark from '../assets/stark.jpg'
import himmel from '../assets/himmel.jpg'
import heiter from '../assets/heiter.jpg'
import eisen from '../assets/eisen.jpg'

export const CHARACTERS = [
  {
    id: 'frieren', nom: 'Frieren', img: frieren, race: 'Elfe', role: 'Magicienne', age: 'Plus de 1 000 ans',
    desc: 'Magicienne elfe millénaire. Après la mort de Himmel, elle repart en voyage pour comprendre les humains qu’elle a laissés passer.',
    bio: 'Membre du groupe qui a vaincu le Roi Démon, Frieren vit à une échelle de temps qui n’est pas celle des humains : dix ans lui semblent un instant. Quand Himmel disparaît, elle réalise qu’elle n’a jamais vraiment pris le temps de le connaître. Elle entreprend alors un nouveau voyage, plus lent, pour comprendre ceux qui l’entouraient.',
    traits: ['Calme et flegmatique', 'Dormeuse invétérée', 'Gourmande de sucreries', 'Collectionneuse de sorts, même les plus futiles'],
    pouvoirs: ['Maîtrise exceptionnelle de la magie offensive et défensive', 'Suppression de sa propre mana', 'Des siècles de grimoires et de pratique'],
    liens: ['fern', 'stark', 'himmel'], anecdote: 'Elle se fait régulièrement piéger par les coffres-mimiques.',
  },
  {
    id: 'fern', nom: 'Fern', img: fern, race: 'Humaine', role: 'Apprentie magicienne', age: 'Jeune adulte',
    desc: 'Apprentie de Frieren, élevée par Heiter. Calme et disciplinée, c’est une prodige de la magie de combat.',
    bio: 'Recueillie et élevée par Heiter, Fern devient l’élève de Frieren très jeune. Rigoureuse, elle gère l’organisation du groupe d’une main de fer et remet régulièrement sa maîtresse sur le droit chemin. Sa vitesse et sa précision en combat magique impressionnent même les plus expérimentés.',
    traits: ['Sérieuse et ponctuelle', 'Très organisée', 'Boude quand elle est contrariée', 'Loyale envers ses compagnons'],
    pouvoirs: ['Magie offensive rapide et précise', 'Excellent contrôle de la mana', 'Sang-froid en situation de danger'],
    liens: ['frieren', 'stark', 'heiter'], anecdote: 'C’est elle qui s’occupe de réveiller Frieren le matin.',
  },
  {
    id: 'stark', nom: 'Stark', img: stark, race: 'Humain', role: 'Guerrier', age: 'Jeune adulte',
    desc: 'Guerrier timide, disciple d’Eisen. Sous sa peur se cache un courage et une force immenses.',
    bio: 'Formé par le nain Eisen, Stark possède une force et une endurance remarquables, mais une confiance en lui très fragile. Il avoue volontiers avoir peur, et pourtant il reste debout quand ses amis sont en danger. Son parcours est celui d’un garçon qui apprend à croire en lui.',
    traits: ['Timide et facilement effrayé', 'Dévoué à ses amis', 'Endurant', 'Humble'],
    pouvoirs: ['Force physique hors norme', 'Maniement de la hache et de l’épée', 'Résistance exceptionnelle'],
    liens: ['eisen', 'fern', 'frieren'], anecdote: 'Il admire profondément son maître Eisen.',
  },
  {
    id: 'himmel', nom: 'Himmel', img: himmel, race: 'Humain', role: 'Héros', age: 'Décédé avant le début du récit',
    desc: 'Le héros qui a vaincu le Roi Démon. Son souvenir guide tout le voyage de Frieren.',
    bio: 'Chef du groupe de héros, Himmel est un épéiste au grand cœur, généreux et un brin vaniteux. Il ne s’intéresse pas aux honneurs pour eux-mêmes mais pour les souvenirs qu’ils laissent. Son influence sur Frieren se découvre peu à peu, à travers les souvenirs de ceux qui l’ont connu.',
    traits: ['Optimiste et chaleureux', 'Courageux', 'Aime laisser sa trace (ses statues !)', 'Attentif aux autres'],
    pouvoirs: ['Maître épéiste', 'Capacité à unir et inspirer son groupe'],
    liens: ['frieren', 'heiter', 'eisen'], anecdote: 'Il a fait ériger de nombreuses statues à son effigie.',
  },
  {
    id: 'heiter', nom: 'Heiter', img: heiter, race: 'Humain', role: 'Prêtre', age: 'Âgé',
    desc: 'Prêtre buveur et bon vivant du groupe des héros, qui a élevé Fern.',
    bio: 'Prêtre d’un genre peu orthodoxe, Heiter aime la boisson, la bonne chère et les plaisanteries. Derrière cette façade détendue se cache un homme attentif, qui a recueilli Fern et lui a permis de devenir ce qu’elle est aujourd’hui.',
    traits: ['Bon vivant', 'Pragmatique', 'Profondément bienveillant'],
    pouvoirs: ['Magie de soin', 'Connaissances sacrées'],
    liens: ['fern', 'himmel', 'frieren'], anecdote: 'Il est bien plus attentif qu’il n’en a l’air.',
  },
  {
    id: 'eisen', nom: 'Eisen', img: eisen, race: 'Nain', role: 'Guerrier', age: 'Âgé',
    desc: 'Guerrier nain d’une solidité à toute épreuve, maître de Stark.',
    bio: 'Eisen est le rempart du groupe des héros : un guerrier nain stoïque, sur lequel on peut compter quoi qu’il arrive. Il a transmis son art à Stark, en qui il voit un véritable potentiel.',
    traits: ['Stoïque', 'Fiable', 'Peu bavard'],
    pouvoirs: ['Résistance remarquable', 'Combat au corps à corps'],
    liens: ['stark', 'himmel', 'frieren'], anecdote: 'Sa longévité de nain lui permet de revoir Frieren des décennies plus tard.',
  },
]

export const getCharacter = (id) => CHARACTERS.find((c) => c.id === id)
