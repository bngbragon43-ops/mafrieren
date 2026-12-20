export const STORY = [
  { titre: 'La victoire', texte: 'Après dix ans de voyage, le groupe du héros Himmel — avec la magicienne elfe Frieren, le prêtre Heiter et le guerrier nain Eisen — vainc le Roi Démon et ramène la paix dans le monde.' },
  { titre: 'Le temps qui passe', texte: 'Frieren, elfe vivant plus d’un millénaire, reprend sa vie. Cinquante ans plus tard, elle retrouve Himmel âgé. À sa mort, elle réalise qu’elle n’a jamais vraiment cherché à le connaître.' },
  { titre: 'Un nouveau départ', texte: 'Décidée à comprendre les humains, Frieren reprend la route vers l’endroit où reposent les âmes, pour pouvoir parler une dernière fois à Himmel. Elle est bientôt rejointe par Fern, puis par Stark.' },
  { titre: 'Un voyage tranquille', texte: 'Loin des grandes batailles, l’histoire s’attarde sur les petits moments : une rencontre, un repas, un sort sans importance. Autant de souvenirs qui prennent un sens nouveau avec le temps.' },
]

export const SPELLS = [
  { nom: 'Zoltraak', type: 'Attaque', texte: 'Le sort offensif de base de ce monde : un trait de mana concentrée. D’origine démoniaque, il a été standardisé et enseigné aux humains.' },
  { nom: 'Suppression de mana', type: 'Discrétion', texte: 'L’art de dissimuler sa propre puissance magique. Frieren le pratique depuis des décennies, au point de tromper même les magiciens aguerris.' },
  { nom: 'Barrières défensives', type: 'Défense', texte: 'Des murs de mana qui bloquent attaques et sorts. La défense est l’un des points forts de Frieren.' },
  { nom: 'Magie de soin', type: 'Soutien', texte: 'Elle referme les blessures et soulage la fatigue. C’est le domaine de prédilection d’un prêtre comme Heiter.' },
  { nom: 'Vol', type: 'Déplacement', texte: 'Une magie pratique pour parcourir de longues distances sans épuiser son groupe.' },
  { nom: 'Magie du quotidien', type: 'Fantaisie', texte: 'Faire pousser un champ de fleurs, par exemple : des sorts anodins, que Frieren collectionne avec un plaisir évident.' },
]

export const FACTS = [
  ['Titre original', 'Sōsō no Frieren'],
  ['Studio', 'Madhouse'],
  ['Manga', 'Kanehito Yamada & Tsukasa Abe'],
  ['Saison 1', '28 épisodes · septembre 2023 – mars 2024'],
  ['Saison 2', '10 épisodes · depuis le 16 janvier 2026'],
  ['Musique', 'Evan Call'],
]

export const ARCS = [
  { saison: 'Saison 1', titre: 'Le voyage commence', texte: 'Frieren part en voyage, accueille Fern, puis Stark. Le groupe se met en route vers le nord.' },
  { saison: 'Saison 1', titre: 'L’examen de mage de premier rang', texte: 'Fern et Frieren se rendent à un examen exigeant, où elles croisent de nombreux magiciens aux styles très différents.' },
  { saison: 'Saison 2', titre: 'La suite du voyage dans le Nord', texte: 'Le groupe poursuit sa route à travers les régions du nord, de plus en plus dangereuses.' },
  { saison: 'Saison 3', titre: 'À venir', texte: 'Une troisième saison est annoncée. Selon certaines sources, elle adapterait l’arc de la Terre dorée, mais les détails restent à confirmer.' },
]

// Reformulations (pas de citations littérales) de moments marquants de l'anime
export const QUOTES = [
  { perso: 'Frieren', texte: 'Elle regrette de ne pas avoir pris le temps de connaître Himmel quand il était encore là.' },
  { perso: 'Himmel', texte: 'Il pense qu’un héros doit être un modèle, et que ce qu’on laisse derrière soi compte autant que ce qu’on accomplit.' },
  { perso: 'Fern', texte: 'Elle rappelle à Frieren, avec fermeté, que les journées commencent le matin, pas à midi.' },
  { perso: 'Stark', texte: 'Il reconnaît qu’il a peur, mais explique qu’il ne laissera pas ses amis affronter le danger sans lui.' },
  { perso: 'Heiter', texte: 'Il affirme que le temps passé en compagnie des autres est ce qui donne un sens aux longues années.' },
  { perso: 'Eisen', texte: 'Il rappelle que la vraie force se construit lentement, jour après jour, sans raccourci.' },
  { perso: 'Frieren', texte: 'Elle apprend que les petits souvenirs sans importance sont ceux qui restent le plus longtemps.' },
  { perso: 'Fern', texte: 'Elle explique qu’on peut être très douée en magie et rester gênée par un simple compliment.' },
]

export const MUSIC = [
  { titre: 'Yusha', artiste: 'YOASOBI', type: 'Opening · saison 1' },
  { titre: 'Anytime Anywhere', artiste: 'milet', type: 'Ending · saison 1' },
  { titre: 'lulu.', artiste: 'Mrs. GREEN APPLE', type: 'Opening · saison 2' },
  { titre: 'The Story of Us', artiste: 'milet', type: 'Ending · saison 2' },
]

export const PERSO_QUIZ = [
  { q: 'Ton rythme idéal ?', r: [['Dormir tard, sans rien planifier', 'frieren'], ['Un planning précis et respecté', 'fern'], ['Y aller doucement, sans pression', 'stark'], ['Debout tôt pour l’aventure !', 'himmel']] },
  { q: 'Face à un danger, tu…', r: [['Observes calmement avant d’agir', 'frieren'], ['Réagis vite et avec précision', 'fern'], ['Serres les dents pour protéger les autres', 'stark'], ['Souris et fonces', 'himmel']] },
  { q: 'Ton talent caché ?', r: [['Collectionner des choses inutiles', 'frieren'], ['Être toujours à l’heure et efficace', 'fern'], ['Une endurance incroyable', 'stark'], ['Le charisme', 'himmel']] },
  { q: 'Ton repas rêvé ?', r: [['Un dessert bien sucré', 'frieren'], ['Un repas équilibré et copieux', 'fern'], ['Le plat que cuisine ton maître', 'stark'], ['Un festin avec tous tes amis', 'himmel']] },
  { q: 'Ta plus grande crainte ?', r: [['Voir le temps passer sans comprendre les autres', 'frieren'], ['Décevoir ceux qui comptent', 'fern'], ['Abandonner mes amis', 'stark'], ['Être oublié', 'himmel']] },
]

export const KNOW_QUIZ = [
  { q: 'Quelle est la race de Frieren ?', r: ['Elfe', 'Humaine', 'Naine', 'Démone'], a: 0 },
  { q: 'Qui est le héros du groupe qui a vaincu le Roi Démon ?', r: ['Eisen', 'Himmel', 'Stark', 'Heiter'], a: 1 },
  { q: 'Qui a élevé Fern ?', r: ['Eisen', 'Himmel', 'Heiter', 'Frieren'], a: 2 },
  { q: 'Qui est le maître de Stark ?', r: ['Eisen', 'Heiter', 'Himmel', 'Frieren'], a: 0 },
  { q: 'Quel est le rôle de Heiter dans le groupe ?', r: ['Voleur', 'Prêtre', 'Archer', 'Roi'], a: 1 },
  { q: 'Quel studio a produit l’anime ?', r: ['MAPPA', 'Bones', 'Madhouse', 'Ghibli'], a: 2 },
  { q: 'Qui a composé la musique ?', r: ['Joe Hisaishi', 'Evan Call', 'Yoko Kanno', 'Hiroyuki Sawano'], a: 1 },
  { q: 'Combien d’épisodes compte la saison 1 ?', r: ['12', '24', '28', '38'], a: 2 },
]
