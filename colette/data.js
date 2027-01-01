// Every dish, drink and price comes from the three menu PDFs on coletteotr.com, read 31 Dec 2026:
// dinner 11.12.26, dessert 10.27.26, drinks 8.6.26. Format: name | description | price
const MENUS = {
  diner: { label: 'dinner', art: 'diner', note: 'dinner menu dated 11.12.26', groups: [
    ['Tableaux', `*Tartare de Boeuf|chopped creekstone farms beef, seasoned egg yolk, breadcrumb|22
Brandade de Morue|smoked fish, whipped potatoes, brown butter, trout roe, grilled semolina|17
Escargots à la Bourguignone|garlic parsley butter, toasted Blue Oven bread|six 16, twelve 32`],
    ['Bread and butter', `Pain Maison|fresh milk brioche, seasonal butter|11
Animal Farm Creamery Butter Service|cultured butter, radish, Blue Oven Epi bread|15|butter`, 'box'],
    ['Salades', `Simple Greens|local greens, fennel, fines herbes, shallot vinaigrette|14
Roasted Acorn Squash|radicchio, mustard greens, pepitas, crème fraîche|17|squash
Parisian Carrot|toasted hazelnut, parsley, cider vinaigrette|12
Roasted Beets|crème fraîche, goat cheese, citrus, pistachio, horseradish|15`],
    ['Plats', `Raviole du Dauphiné|comté, ricotta, brown butter|25
Coquillettes à la truffe|macaroni, jambon, mornay, sauce périgueux|27|coquillettes
French Lentils|lentil and mushroom ragoût, pistachio-miso aioli|24
*Colette Burger|brisket blend, dijonnaise, fromage américain, frites|25
Duck Confit|cassoulet beans, leeks, kale, jus|38|duck
*Icelandic Cod|toasted brioche, caviar beurre blanc, wilted spinach|36|cod
*Steak Frites|8oz creekstone beef, sauce au poivre, frites|46`],
    ['Grands Plats, for 2 to 4', `*Côte de Boeuf|36oz creekstone ribeye, bordelaise, mustard butter, pomme purée|125
*Sole Meunière|brown butter, lemons, capers, pomme purée|110`],
    ['Après le Plat, for 2', `Fromage|traditional tableside cheese service|22`, 'box']
  ] },
  vin: { label: 'wine', art: 'vin', note: 'wine list dated 8.6.26. two prices means glass / bottle. vintages subject to change based on availability.', groups: [
    ['Bulles', `Crémant d’Alsace|Dom. Boehler Extra Brut NV|15/70
Méthode Traditionnelle|Thierry Germain ‘Bulles de Roche’ Brut Nature Loire NV|95
Champagne|Laherte Frères Blanc de Blanc ‘Ultratradition’ Extra Brut NV|24/120
Champagne|Pierre Péters Grand Cru ‘Cuvée de Réserve’ Brut NV|125
Crémant de Loire Rosé|Arnaud Lambert Brut NV|80`],
    ['Blanc', `Melon Blanc|Jérémie Huchet Muscadet Sèvre et Maine ‘Les Montys Le Parc’ Loire ‘23|12/55
Melon Blanc|Domaine Bretaudeau Muscadet ‘Clos Des Bouquinardières Gabbro’ Loire ‘22|100
Riesling+|Dom. Léon Boesch Edelzwicker ‘Les Collines’ Alsace ‘23 1L|50
Picpoul|Moulin de Gassac Picpoul de Pinet Languedoc ‘24|45
Sauvignon Blanc|Dom. Vincent Ricard Touraine ‘Pierre à Feu’ Loire ‘25|14/65
Sauvignon Blanc|Gerard Boulay Sancerre Loire ‘24|95
Vermentinu|Clos Venturi ‘1769’ Corsica ‘24|70
Chasselas|Albert Boxler Alsace ‘23|90
Chenin Blanc|Pascal Janvier Jasnières Loire ‘25|15/70
Chenin Blanc|Lise & Bertrand Jousset Montlouis-sur-Loire ‘Premier Rendez-vous’ Loire ‘23|95
Macabeu|Dom. Danjou-Banessy Côtes Catalanes ‘Coste’ Roussillon ‘23|95
Chardonnay|Dom. Bernard Defaix Chablis 1er Cru ‘Côte de Lechet’ Burgundy ‘22|95
Chardonnay|Rijckaert Viré-Clessé ‘Rendez-Vous de Septembre’ Burgundy ‘23|17/80
Chardonnay|Dom. Robert-Denogent Pouilly-Fuissé ‘La Croix Vieilles Vignes’ Burgundy ‘22|130`],
    ['Rosé + Orange', `Muscat|Clos de Gravillas ‘A Fleur de Peau’ Languedoc ‘23|15/70
Pinot Gris|Dom. Geschickt ‘Phénix’ Alsace ‘23|80
Grenache+|Dom. Le Grand Cros ‘L’Esprit’ Provence ‘25|12/55
Tannat+|Dom. Ilarria Irouléguy Rosé Sud Ouest ‘24|80`],
    ['Rouge', `Gamay|M.& C. Lapierre ‘Raisins Gaulois’ Beaujolais ‘24|14/65
Gamay|Anne-Sophie Dubois Fleurie ‘L’Alchimiste’ Beaujolais ‘23|85
Gamay|Tricot Auvergne ‘Le Petit Rouge de La Cote Ouest’ Loire ‘23|95
Pinot Noir+|Benoît Daridan Cheverny ‘L’Intemporel’ Loire ‘23|45
Pinot Noir|La Porte d’Or Bourgogne Rouge Burgundy ‘22|17/80
Pinot Noir|Ch. de Masse Beaune 1er Cru ‘Les Epenottes’ Burgundy ‘23|125
Cabernet Franc|Dom. Le Petit Saint Vincent Saumur Champigny Loire ‘22|70
Cabernet Franc|Catherine & Pierre Breton Bourgueil ‘Les Perrières’ Loire ‘20|115
Cabernet Franc|Timothée Delalle ‘Le Four Blanc’ Loire ‘22|13/60
Carignan+|Maxime Magnon Corbières ‘La Démarrante’ Languedoc ‘24|95
Grenache+|Vignerons d’Estezargues ‘Cuvée Kermit Lynch’ Rhône ‘24|12/55
Grenache+|Dom. 3 Celliers Châteauneuf-du-Pape ‘Alchimie’ Rhône ‘22|90
Syrah|Dom. Romaneaux-Destezet Hervé Souhaut Rhône ‘22|90
Syrah|Dom. Clusel-Roch VdF ‘Serine’ Rhône ‘23|85
Syrah|Alain Graillot Saint Joseph Rhône ‘23|110
Bordeaux|Ch. Peybonhomme-Les-Tours Côtes de Blaye ‘22|14/65
Bordeaux|Ch. Prieuré de Beyzac Haut-Médoc ‘18|75
Bordeaux|Ch. Fonbadet Pauillac ‘18|110`]
  ] },
  drinks: { label: 'drinks', note: 'drinks list dated 8.6.26', groups: [
    ['Cocktails', `Envie Vert|serrano mezcal, suze, génépy, lime, agave|15
Gigi|cucumber vodka, lillet blanc, grand marnier, thyme, lemon|14
Le Connecteur|cognac, bourbon, amaro di angostura, orange bitters|16
Missy|rosemary, elderflower, sparkling wine|14
Sorcière d’été|scotch, genepy, bénédictine, ginger infused vermouth, raspberry|14
Coup de Grâce|cognac, absinthe, grand marnier, crémant, lemon|15
Spaghett|pilsner, cassis, lemon|6`],
    ['No alcohol', `NAviation|hibiscus, juniper, butterfly pea flower, lavender, lemon|9
La Piquante|strawberry, jalapeno, lime|9
La Chouffe N/A|golden ale|6`, 'box'],
    ['Bière', `Miller High Life|pilsner|5
Kronenbourg 1664|pale lager|6
Aval Cider|gold|6
3 Floyds Zombie Dust|pale ale|7
Weihenstephaner Hefeweissbier|hefeweizen|6
Wandering Monsters Snail’s Pace 500ml|saison|9`]
  ] },
  dessert: { label: 'dessert', art: 'dessert', note: 'dessert menu dated 10.27.26', groups: [
    ['Dessert', `Choux au Craquelin|profiteroles, vanilla ice cream, cocoa|12
Gâteau Invisible aux Pommes|warm apple cake, crème fraîche ice cream|12
Mousse au Chocolat|meringue, feuilleté crunch|13
Mille-Feuille|caramelized puff pastry, crème légère, cherry|12
Fromage du Jour|traditional tableside cheese service|22`],
    ['Service d’absinthe', `Absinthe|sucre, eau, tableside|14`, 'box'],
    ['Vins Desserts', `Dom. Bordenave|Jurançon ‘Cuvée des Dames’ Sud Ouest ‘23|9
Dom. des Baumard|Coteaux du Layon ‘Quarts de Chaume’ Loire ‘18|18
Ch. Coutet|Premier Cru Classé Sauternes-Barsac ‘09|20
Didier Meuzard|Ratafia de Bourgogne NV|16`],
    ['Après', `Espresso Martini||14
Cello||8
Trou Normand||7
Amaro nonino||15
Benedictine||13
Braulio||12
Byrrh Quinquina||9
Calvados||18
Cynar||10
Fernet Branca||14
Génépy||11
Grand Marnier||13`]
  ] }
};

// Names, sizes and words from the private dining page.
const ROOMS = [
  { id: 'cavalier', name: 'le cavalier chambre', max: 16, img: 'mural', cap: 'semi-private, up to 16', text: 'with just the right amount of privacy, le cavalier chambre is a great space for gathering friends or a business meeting.' },
  { id: 'jardin', name: 'jardin bleu chambre', max: 25, img: 'room', cap: 'semi-private, up to 25', text: 'a bit more space and privacy, and equipped for audio-visual needs.' },
  { id: 'deux', name: 'les deux', max: 40, img: 'both', cap: 'semi-private, up to 40', text: 'le cavalier and the jardin bleu together. more room, and many ways to set it up.' },
  { id: 'tout', name: 'privatisation du colette', max: 100, img: 'dining', cap: 'fully private, up to 100', text: 'take the cake! have the restaurant all to yourself. perfect for a rehearsal dinner, company holiday party and more.' }
];
