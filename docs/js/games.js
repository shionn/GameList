'use strict';

class Game {

	constructor(json) {
		this.json = json;
	}

	get name() {
		return this.json.name;
	}

	get fullname() {
		return this.json.fullname;
	}

	get simplifiedname() {
		return this.name.replace(/the /i,"");
	}

	get collection() {
		return this.json.collection;
	}

	get onDisk() {
		return this.json.onDisk || false;
	}

	get size() {
		return this.json.size || 0;
	}

	get formatedSize() {
		return (this.json.size || "-") + " Go";
	}

	get genres() {
		return [];
	}

	get tags() {
		var tags = this.json.gog?.tags || [];
		return tags.concat(this.json.gog?.genres || []);
	}

	isTag(tag) {
		return this.tags.includes(tag);
	}

	isGenre(genre) {
		return this.genres.includes(genre);
	}

	get letter() {
		return this.simplifiedname.charAt(0).replace(/\d/,"#");
	}

	get isNew() {
		// deux semaines
		return Date.now()-Date.parse(this.json.date) <= 14*24*60*60*1000;
	}

	get img() {
		let img = this.name.toLowerCase();
		img = img.replaceAll(":", "");
		img = img.replaceAll("/", "-");
		img = img.replaceAll(",", "");
		img = img.replaceAll("&", "");
		img = img.replaceAll("!", "");
		img = img.replaceAll("  ", " ");
		return "img/" + img.charAt(0) + "/" + img + ".jpg";
	}

	get gogUrl() {
		let url = this.json.gog?.name || this.displayName;
		url = url.toLowerCase();
		url = url.replaceAll(" - ", " ");
		url = url.replaceAll(":", "");
		url = url.replaceAll("-", "");
		url = url.replaceAll("'", "");
		url = url.replaceAll("!", "");
		url = url.replaceAll(",", "");
		url = url.replaceAll("&", "and");
		url = url.replaceAll(" ", "_");
		return "https://www.gog.com/fr/game/" + url;
	}

	get displayName() {
		return this.fullname || this.name;
	}

}

var skel = {
	name: "Brutal Legend",
	onDisk: true, size: 17.7,
	date : "2026-04-16",
	gog: {
		genres: ["Action", "Fantasy", "Stratégie"],
		tags: ["Action", "Fantasy", "Stratégie", "Atmosphère", "Classique", "Superbe bande-son", "Amusant", "Monde Ouvert", "Troisième personne", "Multijoueur", "Hack and Slash", "Stratégie en temps réél", "Beat 'em up"]
	}
};

/* TODO /  TOTEST
Poly Vita (legacygames)
Royal Romances: Forbidden Magic. (legacygames)
Spray Paint Simulator (Luna)
Havendock sera (Luna)
*/

var GAMES = [
{
	name: "112 Operator",
	onDisk: true, size: 1.707,
	date : "2026-08-14",
	sources: ["LK", "EGS"],
	gog: {
		genres: ["Stratégie", "Indie", "Puzzle","Simulation"],
		tags: []
	}
}, {
	name: "9 Years of Shadows",
	onDisk: true, size: 1.447,
	sources: ["GP", "GOG"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Metroidvania"],
		tags: ["Aventure", "Action", "Indé", "Fantasy", "Histoire Riche", "Atmosphère", "2D", "Exploration", "Protagoniste féminine", "Graphismes Pixel", "Plateforme", "Magie", "Metroidvania"]
	}
}, {
	name: "A Game of Thrones: The Board Game",
	onDisk: true, size: 0.154,
	sources: ["LK", "EGS"],
	date : "2026-08-14",
	gog: {
		genres: ["Stratégie", "Fantasy", "Jeu de cartes"],
		tags: ["Fantasy", "Stratégie", "Jeu de cartes"]
	}
}, {
	name: "A Plague Tale: Innocence",
	onDisk: true, size: 38.03,
	sources: ["GP", "GOG"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Infiltration"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Protagoniste féminine", "Sombre", "Superbe bande-son", "Horreur", "Troisième personne", "Historique", "Violent", "Gore", "Médieval", "Émotionnel", "Infiltration"]
	}
}, {
	name: "Adios",
	onDisk: true, size: 2.40,
	sources: ["LK", "EGS"],
	date : "2026-08-14",
	gog: {
		genres: ["Simulation", "FPP", "Narratif"],
		tags: ["Indé", "Histoire Riche", "Simulation", "Première personne", "Sombre", "Mystère", "FPS", "Narratif", "Émotionnel", "Simulation de marche", "Thriller", "Crime", "Philosophique"]
	}
}, {
	name: "Alan Wake", collection: "Remedy",
	onDisk: true, size: 8.36,
	sources: ["LK", "GOG"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Horreur"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Classique", "Sombre", "Superbe bande-son", "Horreur", "Troisième personne", "Mystère", "Survie", "Horreur psychologique", "Horreur et Survie", "Surnaturel", "Thriller"]
	}
}, {
	name: "Alan Wake 2", collection: "Remedy",
	onDisk: true, size: 106.46,
	sources: ["LK", "EGS"],
	date: "2026-08-20",
	gog: {
		genres: ["Aventure", "Shooter"],
		tags: ["Action", "Horreur", "Thriller", "Survie", "Mystère"]
	}
}, {
	name: "Alba: A Wildlife Adventure",
	onDisk: true, size: 0.318,
	sources: ["LK", "EGS"],
	date : "2026-08-13",
	gog: {
		genres: ["Aventure", "Exploration"],
		tags: ["Aventure", "Indé", "Exploration", "Protagoniste féminine", "Familial", "Relaxant", "Cartoonesque", "Nature", "Cozy"]
	}
}, {
	name: "Alone With You",
	onDisk: true, size: 0.306,
	sources: ["LK", "EGS"],
	date : "2026-11-10"
}, {
	name: "Amnesia: Rebirth",
	onDisk: true, size: 19.65,
	sources: ["LK", "EGS"],
	date: "2026-08-14",
	gog: {
		genres: ["FPP", "Horreur", "Aventure"],
		tags: ["Aventure", "Indé", "Première personne", "Sombre", "Horreur", "FPS"]
	}
}, {
	name: "Ancient Enemy",
	onDisk: true, size: 0.132,
	sources: ["LK", "EGS"],
	date: "2026-08-14",
	gog: {
		genres: ["Jeu de rôle", "Fantasy", "Jeu de cartes"],
		tags: ["Indé", "Fantasy", "Jeu de rôle", "Classique", "Tour par tour", "Sombre", "Historique", "Magie", "Relaxant", "Post-apocalyptique", "cRPG", "Jeu de cartes"]
	}
}, {
	name: "Anno 1404", fullname: "Anno 1404: Gold Edition",
	onDisk: true, size: 3.41,
	sources: ["ELECTRE", "GOG"],
	gog: {
		genres: ["Simulation", "Historique", "Stratégie"],
		tags: ["Stratégie", "Classique", "Simulation", "Superbe bande-son", "Gestion", "Bac-à-sable", "Historique", "Temps réel", "Gestion des resources", "Relaxant", "Médieval", "Construction de villes", "Commerce", "Transport"]
	}
}, {
	name: "Aven Colony",
	onDisk: true, size: 13.13,
	date: "2026-08-20",
	sources: ["LK", "EGS"],
	gog: {
		genres: ["Stratégie","Simulation","Science fiction"],
		tags: ["Indie", "Stratégie", "Science fiction", "Simulation", "Science", "Management", "Sandbox", "Survie", "Resource Management", "Espace", "Base Building", "City builder"]
	}
}, {
	name: "Axiom Verge",
	onDisk: true, size: 0.103,
	date: "2026-08-14",
	sources: ["LK", "EGS"],
}, {
	name: "Baldur's Gate", fullname: "Baldur's Gate: Enhanced Edition",
	onDisk: true, size: 5.83,
	sources: ["Redloved", "Faran", "GOG"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle","Temps réel", "Fantasy"],
		tags: ["Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Classique", "Multijoueur", "Temps réel", "Isométrique", "Magie", "cRPG", "Remake"]
	}
}, {
	name: "Batman: Arkham Knight",
	onDisk: true, size: 57.24,
	date : "2026-08-09",
	gog: {
		genres: ["Action","TPP","Monde Ouvert"],
		tags: ["Action", "Troisième personne", "Monde Ouvert", "Mature"]
	}
}, {
	name: "Beacon Pines",
	onDisk: true, size: 1.02,
	date : "2026-08-14",
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Narratif"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Exploration", "Casual", "Horreur", "Choix multiples", "Amusant", "Mystère", "Fins multiples", "Relaxant", "Cartoonesque", "Narratif", "Émotionnel", "Cozy"]
	}
}, {
	name: "Bear and Breakfast",
	onDisk: true, size: 0.948,
	date : "2026-08-14",
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Simulation", "Casual", "Amusant", "Gestion", "Gestion des resources", "Familial", "Relaxant", "Construction", "Cartoonesque", "Crafting", "Gestion", "Nature", "Simulation de vie"]
	}
}, {
	name: "Behind the Frame: The Finest Scenery",
	onDisk: true, size: 0.729,
	date : "2026-08-09",
	gog: {
		genres: ["Aventure","Narratif","Roman visuel"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Casse-tête", "Protagoniste féminine", "Roman graphique", "Point & Click", "Familial", "Relaxant", "Logique", "Narratif", "Émotionnel", "Cozy", "Objets cachés", "Chats"]
	}
}, {
	name: "Beneath a Steel Sky", fullname: "Beneath a Steel Sky (1994)",
	onDisk: true, size: 0.222,
	gog: {
		name: "Beneath a Steel Sky",
		genres: ["Science fiction", "Aventure", "Point & Click"],
		tags: ["Aventure", "Science fiction", "Classique", "Casse-tête", "Science", "Choix multiples", "Point & Click", "Post-apocalyptique", "Cyberpunk", "Dystopique", "Robots"]
	}
}, {
	name: "Beyond Blue",
	onDisk: true, size: 7.53,
	date : "2026-08-14"
}, {
	name: "Beyond Good & Evil",
	onDisk: true, size: 1.67,
	gog: {
		genres: ["Action", "TPP", "Science fiction"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Science fiction", "Classique", "Exploration", "Science", "Protagoniste féminine", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Plateforme", "Émotionnel", "Infiltration", "Dystopique"]
	}
}, {
	name: "BioShock", fullname: "BioShock & BioShock Remastered",
	onDisk: true, size: 20.25,
	gog: {
		name: "BioShock Remastered",
		genres: ["Shooter", "FPP", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Horreur", "FPS", "Tir", "Dystopique", "Steampunk", "Sous l'eau"]
	}
}, {
	name: "BioShock 2",
	onDisk: true, size: 14.12,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		name: "BioShock 2 Remastered",
		genres: ["Tir", "FPP", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Horreur", "FPS", "Tir", "Dystopique", "Steampunk", "Sous l'eau"]
	}
}, {
	name: "BioShock Infinite", fullname: "BioShock Infinite Complete Edition",
	onDisk: true, size: 41.26,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		name: "BioShock Infinite",
		genres: ["Tir", "FPP", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "FPS", "Tir", "Steampunk"]
	}
}, {
	name: "Blade of Darkness", fullname: "Severance: Blade of Darkness",
	onDisk: true, size: 1.42,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Action", "Fantasy"],
		tags: ["Action", "Fantasy", "Jeu de rôle", "Sombre", "Troisième personne", "Violent", "Gore", "Hack and Slash", "Souls-like"]
	}
}, {
	name: "Blades of Time",
	onDisk: true, size: 2.99,
	gog: {
		genres: ["Action", "Fantasy", "Jeu de rôle"],
		tags: ["Action", "Fantasy", "Jeu de rôle", "Classique", "Nudité"]
	}
}, {
	name: "Bleed 2",
	onDisk: true, size: 0.211,
	gog: {}
}, {
	name: "Bloodstained: Ritual of the Night",
	onDisk: true, size: 10.05,
	date : "2026-08-09",
	gog: {
		genres: ["Action", "Jeu de rôle", "Metroidvania"],
		tags: ["Action", "Jeu de rôle", "2D", "Exploration", "Protagoniste féminine", "Superbe bande-son", "Multijoueur", "Plateforme", "Contenu à caractère sexuel", "Nudité", "Difficile", "Crafting", "Metroidvania", "Vampire"]
	}
}, {
	name: "Botany Manor",
	onDisk: true, size: 0.978,
	sources: ["LK", "EGS"],
	date : "2026-09-12",
	gog: {}
}, {
	name: "Breathedge",
	onDisk: true, size: 0.148,
	date : "2026-09-12",
	sources: ["LK", "EGS"],
	gog: {
		genres: ["FPP","Aventure","Survie"],
		tags: ["Aventure", "Indé", "Atmosphère", "Exploration", "Science", "Première personne", "Monde Ouvert", "Bac-à-sable", "Survie", "FPS", "Espace", "Crafting", "Construction de base"]
	}
}, {
	name: "Bridge Constructor: The Walking Dead",
	onDisk: true, size: 0.148,
	date : "2026-08-14",
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Indé", "Casse-tête", "Simulation", "Casual", "Bac-à-sable", "Construction", "Crafting", "Gestion", "Post-apocalyptique", "Physique", "Zombies"]
	}
}, {
	name: "Brigador", fullname: "Brigador: Up-Armored Edition",
	onDisk: true, size: 0.670,
	gog: {
		name: "Brigador",
		genres: ["Action", "Combat", "Tactique"],
		tags: ["Action", "Indé", "Science", "Tactique", "Difficile", "Isométrique", "Vue du dessus", "Roguelite", "Combat", "Cyberpunk", "Dystopique", "Tir à deux joysticks", "Chars d'assaut"]
	}
}, {
	name: "Brotato",
	onDisk: true, size: 0.155,
	date : "2026-08-14",
	gog: {
		genres: ["Action", "Roguelike", "Survie"],
		tags: ["2D", "Science fiction", "Casual", "Multijoueur", "Survie", "Roguelike", "Roguelite", "Coop locale", "Arcade", "Bullet Hell"]
	}
}, {
	name: "Brothers: A Tale of Two Sons",
	onDisk: true, size: 1.29,
	date : "2026-08-14",
	gog: {
		genres: ["Action", "Aventure", "Fantasy"],
		tags: ["Aventure", "Action", "Indé", "Fantasy", "Histoire Riche", "Atmosphère", "Classique", "Casse-tête", "Casual", "Superbe bande-son", "Troisième personne", "Plateforme", "Multijoueur", "Émotionnel", "Coop locale", "Simulation de marche", "Cozy", "Court"]
	}
}, {
	name: "Brutal Legend",
	onDisk: true, size: 17.67,
	date : "2026-04-16",
	gog: {
		genres: ["Action", "Fantasy", "Stratégie"],
		tags: ["Action", "Fantasy", "Stratégie", "Atmosphère", "Classique", "Superbe bande-son", "Amusant", "Monde Ouvert", "Troisième personne", "Multijoueur", "Hack and Slash", "Stratégie en temps réél", "Beat 'em up"]
	}
}, {
	name: "Bus Simulator 21", fullname: "Bus Simulator 21 Next Stop",
	onDisk: true, size: 10.34,
	date : "2026-08-21",
	gog: {
		genres: ["Simulation", "Temps réel", "Exploration"],
		tags: ["Exploration", "Simulation", "Première personne", "Gestion", "Troisième personne", "Monde Ouvert", "Multijoueur", "Temps réel", "Familial", "Relaxant", "Réaliste", "Moderne"]
	}
}, {
	name: "Call of the Sea",
	onDisk: true, size: 12.44,
	date: "2026-08-16",
	gog: {
		genres: ["Aventure", "Réflexion", "Mystère"],
		tags: ["Aventure", "Indé", "Casse-tête", "Première personne", "Protagoniste féminine", "Mystère", "Historique", "Logique", "Émotionnel", "Enquête", "Surréaliste", "Simulation de marche", "Lovecraft"]
	}
}, {
	name: "Car Mechanic Simulator 2018",
	onDisk: true, size: 6.39,
	date: "2026-08-20",
}, {
	name: "Cardpocalypse",
	onDisk: true, size: 1.109,
	date: "2026-09-12",
	gog: {
		genres: ["Jeu de rôle","Narratif","Jeu de cartes"],
		tags: ["Indé", "Histoire Riche", "Jeu de rôle", "Protagoniste féminine", "Familial", "Cartoonesque", "Narratif", "Jeu de cartes", "Deckbuilding", "Jeu de table"]
	}
}, {
	name: "Cave Story+",
	onDisk: true, size: 0.089,
	date : "2026-08-18",
	gog: {
		genres: ["Action", "Aventure", "Plateforme"],
		tags: ["Aventure", "Action", "Classique", "Science", "Plateforme", "Metroidvania", "Remake"]
	}
}, {
	name: "Chasm: The Rift",
	onDisk: true, size: 0.801,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Tir", "FPP", "Fantasy"],
		tags: ["Fantasy", "Atmosphère", "Science fiction", "Classique", "Première personne", "Sombre", "Violent", "Gore", "FPS", "Rétro", "Tir"]
	}
}, {
	name: "Cities: Skylines",
	onDisk: true, size: 10.69,
	date : "2026-08-21",
	gog: {
		genres: ["Tir", "FPP", "Fantasy"],
		tags: ["Fantasy", "Atmosphère", "Science fiction", "Classique", "Première personne", "Sombre", "Violent", "Gore", "FPS", "Rétro", "Tir"]
	}
}, {
	name: "City of Brass",
	onDisk: true, size: 2.69,
	date : "2026-08-17",
}, {
	name: "City of Gangsters",
	onDisk: true, size: 0.356,
	date : "2026-08-17",
	gog: {
		genres: ["Simulation", "Stratégie", "Gestion"],
		tags: ["Stratégie", "Tour par tour", "Simulation", "Gestion", "Bac-à-sable", "Historique", "Gestion des resources", "Vue du dessus", "Gestion", "Génération procédurale", "Stratégie complexe", "Politique", "Crime", "Noir"]
	}
}, {
	name: "Close To The Sun",
	onDisk: true, size: 21.56,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["FPP", "Science fiction", "Aventure"],
		tags: ["Aventure", "Science fiction", "Science", "Première personne", "Protagoniste féminine", "Horreur", "Violent", "Gore", "FPS", "Simulation de marche", "Steampunk"]
	}
}, {
	name: "Colt Canyon",
	onDisk: true, size: 0.545,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Roguelike"],
		tags: ["Aventure", "Action", "Atmosphère", "Casual", "Superbe bande-son", "Graphismes Pixel", "Violent", "Gore", "Roguelike", "Roguelite", "Génération procédurale", "Coop locale"]
	}
}, {
	name: "Conarium",
	onDisk: true, size: 3.123,
	date : "2026-10-2026",
	gog: {
		genres: ["Horreur","Aventure","Réflexion"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Casse-tête", "Première personne", "Science", "Sombre", "Superbe bande-son", "Horreur", "Logique", "Horreur psychologique", "Simulation de marche", "Lovecraft"]
	}
},{
	name: "Control", fullname: "Control Ultimate Edition", collection: "Remedy",
	onDisk: true, size: 28.45,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Science fiction"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Science fiction", "Science", "Protagoniste féminine", "Horreur", "Troisième personne", "Horreur psychologique", "Surréaliste", "Surnaturel"]
	}
}, {
	name: "Coromon",
	onDisk: true, size: 0.934,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Aventure", "Jeu de rôle", "Exploration"],
		tags: ["Aventure", "Histoire Riche", "Jeu de rôle", "2D", "Exploration", "Tour par tour", "Graphismes Pixel", "Difficile", "JRPG", "Rétro"]
	}
}, {
	name: "Cursed to Golf",
	onDisk: true, size: 0.710,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Aventure", "Sport", "Roguelike"],
		tags: ["Aventure", "2D", "Graphismes Pixel", "Amusant", "Plateforme", "Difficile", "Roguelike", "Rétro", "Roguelite", "Dungeon Crawler", "Physique", "Sport"]
	}
}, {
	name: "Cyberpunk 2077",
	onDisk: true, size: 113.1,
	gog: {
		genres: ["Jeu de rôle", "Action", "Science fiction"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Science", "Première personne", "Superbe bande-son", "Choix multiples", "Monde Ouvert", "Mature", "Nudité", "Violent", "Fins multiples", "FPS", "Cyberpunk"]
	}
}, {
	name: "D", fullname: "D: Résoudre le Mystére... Explorer le Côté Noir de Votre âme",
	onDisk: true, size: 1.29,
	gog: {
		name: "D the Game",
		genres: ["Horreur", "Aventure", "Réflexion"],
		tags: ["Aventure", "Atmosphère", "Classique", "Casse-tête", "Première personne", "Protagoniste féminine", "Sombre", "Horreur", "Fins multiples", "Logique", "Horreur psychologique", "FMV"]
	}
}, {
	name: "Daemon x Machina",
	onDisk: true, size: 12.30,
	date: "2026-08-23"
}, {
	name: "Dark Deity",
	onDisk: true, size: 0.866,
	date: "2026-08-16",
	gog: {
		name: "Dark Deity: Complete Edition",
		genres: ["Stratégie", "Aventure", "JRPG"],
		tags: ["Aventure", "Fantasy", "Histoire Riche", "Stratégie", "2D", "Tour par tour", "Graphismes Pixel", "JRPG"]
	}
}, {
	name: "Dark Devotion",
	onDisk: true, size: 1.52,
	date : "2026-08-05",
	gog: {
		genres: ["Action", "Aventure","Metroidvania"],
		tags: ["Aventure", "Action", "Indé", "2D", "Protagoniste féminine", "Graphismes Pixel", "Violent", "Difficile", "Gore", "Roguelike", "Metroidvania", "Souls-like"]
	}
}, {
	name: "Dark Sky",
	onDisk: true, size: 2.02,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Science fiction", "Stratégie", "Aventure"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Stratégie", "2D", "Science fiction", "Exploration", "Tour par tour", "JRPG", "Isométrique", "Post-apocalyptique", "RPG tactique", "Jeu de cartes", "Deckbuilding", "Party Game"]
	}
}, {
	name: "Darksiders", fullname: "Darksiders Warmastered Edition",
	collection: "Darksiders",
	onDisk: true, size: 40.49,
	gog: {
		genres: ["Action", "Fantasy", "Jeu de rôle"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Jeu de rôle", "Classique", "Casse-tête", "Monde Ouvert", "Troisième personne", "Multijoueur", "Violent", "Difficile", "Gore", "Hack and Slash", "Post-apocalyptique", "Metroidvania", "Remake"]
	}
}, {
	name: "Darksiders II", fullname: "Darksiders II: Deathinitive Edition", collection: "Darksiders",
	onDisk: true, size: 15.49,
	gog: {
		genres: ["Action", "Fantasy", "Jeu de rôle"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Jeu de rôle", "Casse-tête", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Multijoueur", "Gore", "Hack and Slash", "Metroidvania"]
	}
}, {
	name: "Darksiders III", collection: "Darksiders",
	onDisk: true, size: 23.89,
	gog: {
		genres: ["Action", "Aventure", "Fantasy"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "Casse-tête", "Protagoniste féminine", "Sombre", "Troisième personne", "Violent", "Gore", "Hack and Slash", "Post-apocalyptique", "Souls-like"]
	}
}, {
	name: "Darkwood",
	onDisk: true, size: 2.37,
	date : "2026-08-16",
	gog: {
		genres: ["Action", "Horreur", "Survie"],
		tags: ["Action", "Atmosphère", "Exploration", "Sombre", "Horreur", "Monde Ouvert", "Gestion des resources", "Gore", "Roguelike", "Vue du dessus", "Crafting", "Horreur et Survie", "Horreur psychologique", "Lovecraft"]
	}
}, {
	name: "DARQ",
	onDisk: true, size: 1.49,
	date : "2026-08-16",
	gog: {
		genres: ["Action","Aventure","Horreur"],
		tags: ["Aventure", "Action", "Atmosphère", "Casse-tête", "Sombre", "Horreur", "Troisième personne", "Mystère", "Infiltration", "Horreur et Survie", "Horreur psychologique", "Surréaliste", "Casse-tête et Plateforme", "Physique", "Thriller", "Steampunk"]
	}
}, {
	name: "Day of the Tentacle", fullname: "Day of the Tentacle Remastered",
	onDisk: true, size: 4.74,
	date : "2026-04-14",
	gog: {
		genres: ["Science fiction", "Aventure", "Point & Click"],
		tags: ["Aventure", "Histoire Riche", "2D", "Science fiction", "Classique", "Casse-tête", "Science", "Superbe bande-son", "Graphismes Pixel", "Amusant", "Point & Click", "Familial", "Cartoonesque", "Remake"]
	}
}, {
	name: "Death's Gambit: Afterlife",
	onDisk: true, size: 0.598,
	date : "2026-08-17",
	gog: {
		genres: ["Action", "Aventure", "Fantasy"],
		tags: ["Aventure", "Action", "Indé", "Fantasy", "Histoire Riche", "Atmosphère", "2D", "Graphismes Pixel", "Superbe bande-son", "Plateforme", "Difficile", "Metroidvania", "Souls-like"]
	}
}, {
	name: "Deponia: The Complete Journey",
	onDisk: true, size: 9.55,
	date : "2026-08-23",
}, {
	name: "Deus Ex: Human Revolution", fullname: "Deus Ex: Human Revolution - Director's Cut",
	onDisk: true, size: 16.53,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Science fiction", "Jeu de rôle"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Science", "Première personne", "Superbe bande-son", "FPS", "Infiltration", "Cyberpunk", "Dystopique"]
	}
}, {
	name: "Dishonored", fullname: "Dishonored - Definitive Edition",
	onDisk: true, size: 15.44,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "FPP", "Infiltration"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Classique", "Première personne", "Sombre", "Superbe bande-son", "Choix multiples", "Violent", "Gore", "Magie", "FPS", "Infiltration", "Surnaturel", "Steampunk"]
	}
}, {
	name: "DOOM I + DOOM II", collection: "Doom",
	onDisk: true, size: 1.031,
	date : "2026-09-12",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM I Enhanced", collection: "Doom",
	onDisk: true, size: 0.332,
	date : "2026-09-12",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM (The Ultimate)", fullname: "The Ultimate Doom", collection: "Doom",
	onDisk: true, size: 0.021,
	date : "2026-10-24",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM (Final)", fullname: "Final Doom", collection: "Doom",
	onDisk: true, size: 0.030,
	date : "2026-10-24",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM II + Master Levels", collection: "Doom",
	onDisk: true, size: 0.022,
	date : "2026-09-12",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM II Enhanced", collection: "Doom",
	onDisk: true, size: 0.331,
	date : "2026-09-12",
	sources: ["LK", "GOG"],
	gog: {
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Classique", "Science", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Violent", "Difficile", "Gore", "FPS", "Espace", "Tir", "Horreur et survie", "Zombies"]
	}
}, {
	name: "DOOM (2016)", collection: "Doom",
	onDisk: true, size: 66.531,
	date : "2026-10-24",
	gog: {
		name: "doom_2016_ost_bundle",
		genres: ["Tir","FPP","SF"],
		tags: ["Atmosphère", "Science fiction", "Première personne", "Science", "Horreur", "Superbe bande-son", "OST", "Multijoueur", "Violent", "Difficile", "Gore", "FPS", "Tir", "Remake"]
	}
}, {
	name: "Dragon Age: Origins", fullname: "Dragon Age: Origins - Ultimate Edition",
	onDisk: true, size: 25.23,
	date : "2026-08-14",
	gog: {
		genres: ["Jeu de rôle","Aventure","Fantasy"],
		tags: ["Aventure", "Fantasy", "Histoire Riche", "Jeu de rôle", "Classique", "Protagoniste féminine", "Choix multiples", "Tactique", "Monde Ouvert", "Mature", "Fins multiples", "LGBTQ+", "Caresse de chien"]
	}
}, {
	name: "Dragonsphere",
	onDisk: true, size: 0.172,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Fantasy", "Aventure", "Point & Click"],
		tags: ["Aventure", "Fantasy", "Classique", "Graphismes Pixel", "Point & Click"]
	}
}, {
	name: "Duck Paradox",
	onDisk: true, size: 0.225,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Roguelike"],
		tags: ["Aventure", "Action", "Indé", "2D", "Science fiction", "Casse-tête", "Science", "Protagoniste féminine", "Graphismes Pixel", "Plateforme", "Difficile", "Roguelike", "Rétro", "Surréaliste", "Bullet Hell", "Manipulation temporelle"]
	}
}, {
	name: "Duskers",
	onDisk: true,size: 0.096,
	date : "2026-08-16",
	gog: {
		genres: ["Stratégie","Science fiction","Survie"],
		tags: ["Indé", "Atmosphère", "Stratégie", "2D", "Science fiction", "Exploration", "Classique", "Casse-tête", "Science", "Horreur", "Tactique", "Survie", "Difficile", "Roguelike", "Espace", "Roguelite", "Génération procédurale", "Taper du texte"]
	}
}, {
	name: "Encased", fullname: "Encased: A Science fiction Post-Apocalyptic RPG",
	onDisk: true, size: 14.47,
	date : "2026-08-23",
	gog: {
		genres: ["Jeu de rôle","Tour par tour","Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Exploration", "Tour par tour", "Science", "Choix multiples", "Tactique", "Monde Ouvert", "Survie", "Fins multiples", "Isométrique", "Post-apocalyptique", "cRPG"]
	}
}, {
	name: "Enter the Gungeon",
	onDisk: true, size: 0.238,
	date : "2026-08-16",
	gog: {
		genres: ["Tir","Action","Science fiction"],
		tags: ["Action", "Indé", "2D", "Science fiction", "Classique", "Graphismes Pixel", "Amusant", "Difficile", "Roguelike", "Vue du dessus", "Tir", "Roguelite", "Coop locale", "Dungeon Crawler", "Bullet Hell", "Tir à deux joysticks"]
	}
}, {
	name: "Epistory - Typing Chronicles",
	onDisk: true, size: 0.715,
	date : "2026-08-16",
	gog: {
		genres: ["Action","Aventure","Fantasy"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "Exploration", "Classique", "Protagoniste féminine", "Superbe bande-son", "Monde Ouvert", "Magie", "Isométrique", "Vue du dessus", "Éducation", "Taper du texte"]
	}
}, {
	name: "Escape Academy",
	onDisk: true, size: 4.71,
	date : "2026-08-23",
},{
	name: "Everspace",
	onDisk: true, size: 3.70,
	gog: {
		genres: ["Action", "Simulation", "Science fiction"],
		tags: ["Action", "Science fiction", "Classique", "Exploration", "Simulation", "Science", "Première personne", "Superbe bande-son", "Survie", "Difficile", "Roguelike", "Espace", "Roguelite", "Vol", "Réalité virtuelle"]
	}
}, {
	name: "Evoland", fullname: "Evoland Legendary Edition",
	onDisk: true, size: 0.547,
	date : "2026-08-16",
	gog: {
		genres: ["Fantasy","Aventure","Jeu de rôle"],
		tags: ["Aventure", "Indé", "Fantasy", "Jeu de rôle", "2D", "Exploration", "Casual", "Graphismes Pixel", "Rétro", "cRPG"]
	}
}, {
	name: "Eximius: Seize the Frontline",
	onDisk: true, size: 19.73,
},{
	name: "Fallout", collection: "Fallout",
	onDisk: true, size: 1.03,
	sources: ["GP", "Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Exploration", "Tour par tour", "Science", "Tactique", "Monde Ouvert", "Fins multiples", "Isométrique", "Post-apocalyptique", "RPG tactique", "cRPG"]
	}
}, {
	name: "Fallout 2", collection: "Fallout",
	onDisk: true, size: 1.48,
	sources: ["GP", "Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Exploration", "Tour par tour", "Science", "Tactique", "Monde Ouvert", "Isométrique", "Post-apocalyptique", "RPG tactique", "cRPG"]
	}
}, {
	name: "Fallout 3", collection: "Fallout", fullname:"Fallout 3: Game of the Year Edition",
	onDisk: true, size: 14.95,
	date : "2026-08-26",
	gog: {
		genres: ["Jeu de rôle","FPP","Monde Ouvert"],
		tags: ["Histoire Riche", "Jeu de rôle", "Science fiction", "Classique", "Science", "Première personne", "Troisième personne", "Monde Ouvert", "Bac-à-sable", "FPS", "Post-apocalyptique"]
	}
}, {
	name: "Fallout Tactics", collection: "Fallout",
	onDisk: true, size: 3.53,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Exploration", "Tour par tour", "Science", "Tactique", "Monde Ouvert", "Isométrique", "Post-apocalyptique", "RPG tactique", "cRPG"]
	}
}, {
	name: "Fantasy General",
	onDisk: true, size: 0.412,
	gog: {
		genres: ["Stratégie", "Tour par tour", "Fantasy"],
		tags: ["Fantasy", "Stratégie", "2D", "Classique", "Tour par tour", "Magie", "Guerre"]
	}
}, {
	name: "F.I.S.T.: Forged in Shadow Torch",
	onDisk: true, size: 22.88,
	date : "2026-08-26",
}, {
	name: "First Racer",
	onDisk: true, size: 0.484,
	date : "2026-08-26",
	gog: {
		genres: ["Course", "Arcade", "Touring"],
		tags: ["Indé", "Atmosphère", "Casual", "Troisième personne", "Familial", "Relaxant", "Rétro", "Arcade", "Multijoueur local", "Course", "Touring"]
	}
}, {
	name: "Flashback",
	onDisk: true, size: 0.176,
	date : "2026-08-05",
	gog: {
		genres: ["Action", "Science fiction", "Aventure"],
		tags: ["Aventure", "Action", "Atmosphère", "2D", "Science fiction", "Science", "Plateforme", "Cyberpunk"]
	}
}, {
	name: "FRAMED Collection",
	onDisk: true, size: 0.861,
	date : "2026-08-27",
	gog: {
		genres: ["Aventure", "Point & Click", "Réflexion"],
		tags: ["Aventure", "Indé", "2D", "Casse-tête", "Casual", "Superbe bande-son", "Plateforme", "Point & Click", "Familial", "Noir"]
	}
}, {
	name: "Frostpunk",
	onDisk: true, size: 9.54,
	date : "2026-08-27",
	gog: {
		genres: ["Stratégie","Simulation","Survie"],
		tags: ["Indé", "Atmosphère", "Stratégie", "Simulation", "Sombre", "Superbe bande-son", "Choix multiples", "Gestion", "Survie", "Gestion des resources", "Difficile", "Construction de base", "Post-apocalyptique", "Construction de villes", "Horreur et Survie", "Steampunk"]
	}
}, {
	name: "FTL: Faster than Light",
	onDisk: true, size: 0.459,
	gog: {}
}, {
	name: "Full Throttle", fullname: "Full Throttle Remastered",
	onDisk: true, size: 4.73,
	gog: {
		genres: ["Aventure", "Point & Click", "Enquête-mystère"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Classique", "Superbe bande-son", "Graphismes Pixel", "Amusant", "Point & Click", "Enquête", "Enquête-mystère", "Court", "Remake"]
	}
}, {
	name: "Gamedec",  fullname: "Gamedec - Definitive Edition",
	onDisk: true, size: 9.350,
	date : "2026-08-27",
	gog: {
		genres: ["Jeu de rôle","Aventure","Science fiction"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Exploration", "Science", "Choix multiples", "Mystère", "Fins multiples", "Isométrique", "Enquête", "Vous êtes le héro", "Cyberpunk", "cRPG", "Noir", "Basé sur du texte"]
	}
}, {
	name: "Geneforge 1 - Mutagen",
	onDisk: true, size: 0.158,
	date : "2026-08-16",
	gog: {
		genres: ["Jeu de rôle","Tour par tour","Fantasy"],
		tags: ["Fantasy", "Histoire Riche", "Jeu de rôle", "Exploration", "Tour par tour", "Choix multiples", "Fins multiples", "Isométrique", "Dungeon Crawler", "cRPG", "Remake"]
	}
}, {
	name: "Ghost of a Tale",
	onDisk: true, size: 2.949,
	sources: ["Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Fantasy", "Jeu de rôle"],
		tags: ["Action", "Indé", "Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Exploration", "Superbe bande-son", "Horreur", "Amusant", "Monde Ouvert", "Troisième personne", "Médieval", "Infiltration"]
	}
}, {
	name: "Ghost Song",
	onDisk: true, size: 1.468,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Exploration", "Tour par tour", "Science", "Tactique", "Monde Ouvert", "Isométrique", "Post-apocalyptique", "RPG tactique", "cRPG"]
	}
}, {
	name: "Ghostrunner",
	onDisk: true, size: 20.471,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "FPP", "Science fiction"],
		tags: ["Action", "Science fiction", "Science", "Première personne", "Superbe bande-son", "Violent", "Difficile", "Gore", "FPS", "Hack and Slash", "Post-apocalyptique", "Cyberpunk", "Combat"]
	}
}, {
	name: "Giants: Citizen Kabuto",
	onDisk: true, size: 1.148,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "TPP", "Science fiction"],
		tags: ["Action", "Fantasy", "Science fiction", "Classique", "Science", "Amusant", "Monde Ouvert", "Troisième personne", "Multijoueur", "Nudité", "Violent", "Gestion des resources", "FPS", "Construction de base", "Réaliste", "Stratégie en temps réél"]
	}
}, {
	name: "GigaBash",
	onDisk: true, size: 12.269,
	date : "2026-08-28",

},{
	name: "Golden Light",
	onDisk: true, size: 3.530,
	date : "2026-08-28",
}, {
	name: "Grandia 2", fullname: "Grandia II Anniversary Edition",
	onDisk: true, size: 1.974,
	gog: {
		genre: ["Aventure", "RPG"]
	}
}, {
	name: "GRIP",
	onDisk: true, size: 5.187,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Course", "Action", "Science fiction"],
		tags: ["Action", "Science fiction", "Science", "Multijoueur", "Multijoueur local", "Course", "Écran partagé", "Réalité virtuelle"]
	}
}, {
	name: "GRIS",
	onDisk: true, size: 1.195,
	date : "2026-08-09",
	gog: {
		genres: ["Plateforme", "Aventure", "Réflexion"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "2D", "Exploration", "Casse-tête", "Casual", "Protagoniste féminine", "Superbe bande-son", "Plateforme", "Relaxant", "Logique", "Surréaliste", "Casse-tête et Plateforme", "Simulation de marche", "Cozy"]
	}
}, {
	name: "Guild of Dungeoneering",
	onDisk: true, size: 0.532,
	date : "2026-08-16",
	gog: {
		genres: ["Jeu de rôle","Tour par tour","Fantasy"],
		tags: ["Fantasy", "Jeu de rôle", "2D", "Tour par tour", "Superbe bande-son", "Amusant", "Difficile", "Familial", "Roguelike", "Roguelite", "Dungeon Crawler", "Jeu de cartes", "Deckbuilding"]
	}
}, {
	name: "Hell is Other Demons",
	onDisk: true, size: 0.156,
	date : "2026-08-16",
}, {
	name: "Hell Pie",
	onDisk: true, size: 4.285,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Comédie"],
		tags: ["Aventure", "Action", "Amusant", "Monde Ouvert", "Troisième personne", "Plateforme", "Mature", "Contenu à caractère sexuel", "Nudité", "Violent", "Gore", "Adulte", "Comédie", "Humour noir"]
	}
}, {
	name: "Hero's Hour",
	onDisk: true, size: 0.322,
	sources: ["Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour"],
		tags: ["Indé", "Fantasy", "Atmosphère", "Jeu de rôle", "2D", "Tour par tour", "Graphismes Pixel", "Tactique", "Gestion", "Gestion des resources", "Génération procédurale", "Coop locale", "Stratégie complexe", "4X", "Auto Battler"]
	}
}, {
	name: "High on Life",
	onDisk: true, size: 60.864,
	date : "2026-10-24",
	gog: {
		genres: ["Action","Aventure","SF"],
		tags: ["Aventure", "Action", "Histoire Riche", "Science fiction", "Première personne", "Amusant", "Monde Ouvert", "Violent", "Gore", "FPS", "Tir", "Combat", "Comédie", "Humour noir"]
	}
	
}, {
	name: "Hive Jump 2: Survivors",
	onDisk: true, size: 0.167,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Roguelike", "Survie"],
		tags: ["Action", "Indé", "2D", "Science fiction", "Casual", "Graphismes Pixel", "Survie", "Roguelike", "Vue du dessus", "Espace", "Tir", "Roguelite", "Combat", "Bullet Hell", "Tir à deux joysticks"]
	}
}, {
	name: "Hiveswap Friendsim",
	onDisk: true, size: 1.184,
	gog: {
		genres: ["Aventure","Comédie","Roman visuel"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Casual", "Première personne", "Amusant", "Roman graphique", "Violent", "Horreur psychologique", "LGBTQ+", "Dating Sim", "Comédie"]
	}
}, {
	name: "Horizon Chase Turbo",
	onDisk: true, size: 0.578,
	date : "2026-08-16",
}, {
	name: "Hue",
	onDisk: true, size: 0.153,
	date : "2026-10-24"
}, {
	name: "In Sound Mind",
	onDisk: true, size: 9.695,
	date : "2026-08-28",
	gog: {
		genres: ["Horreur", "Aventure" ,"Survie"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "Exploration", "Casse-tête", "Première personne", "Sombre", "Horreur", "Plateforme", "Survie", "FPS", "Horreur psychologique", "Casse-tête et Plateforme", "Objets cachés", "Chats"]
	}
}, {
	name: "Iratus: Lord of the Dead",
	onDisk: true, size: 1.861,
	date: "2026-08-17",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Fantasy"],
		tags: ["Indé", "Fantasy", "Jeu de rôle", "2D", "Tour par tour", "Sombre", "Violent", "Difficile", "Gore", "Roguelike", "Roguelite", "Dungeon Crawler", "Lovecraft"]
	}
}, {
	name: "Ironcast",
	onDisk: true, size: 0.291,
	date: "2026-08-16",
}, {
	name: "Jotun", fullname: "Jotun: Valhalla Edition",
	onDisk: true, size: 1.483,
	date: "2026-08-27",
	gog: {
		genres: ["Jeu de rôle","Action","Fantasy"],
		tags: ["Action", "Indé", "Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "2D", "Exploration", "Protagoniste féminine", "Superbe bande-son", "Difficile", "Isométrique", "Souls-like", "Mythologie", "Vikings"]
	}
}, {
	name: "Kardboard Kings: Card Shop Simulator",
	onDisk: true, size: 0.915,
	date : "2026-08-28",
	gog: {
		genres: ["Simulation", "Stratégie", "Gestion"],
		tags: ["Indé", "Stratégie", "Simulation", "Gestion", "Roman graphique", "Gestion des resources", "Gestion", "LGBTQ+", "Commerce"]
	}
}, {
	name: "Kerbal Space Program",
	onDisk: true, size: 4.294,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Simulation", "Science fiction", "Construction"],
		tags: ["Indé", "Science fiction", "Exploration", "Simulation", "Science", "Amusant", "Monde Ouvert", "Bac-à-sable", "Difficile", "Espace", "Construction", "Physique", "Éducation"]
	}
}, {
	name: "Kid A Mnesia Exhibition",
	onDisk: true, size: 9.853,
	date: "2026-08-29",
}, {
	name: "Kingdom: New Lands",
	onDisk: true, size: 0.312,
	date: "2026-08-16",
	gog: {
		genres: ["Stratégie","Simulation","Fantasy"],
		tags: ["Indé", "Fantasy", "Atmosphère", "Stratégie", "2D", "Exploration", "Classique", "Simulation", "Graphismes Pixel", "Superbe bande-son", "Monde Ouvert", "Survie", "Roguelike", "Construction", "Médieval", "Construction de base", "Tower Defense"]
	}
}, {
	name: "L'amazone Queen",
	onDisk: true, size: 0.093,
	date : "2026-08-02",
	gog: {
		genres: ["Aventure", "Point & Click", "Réflexion"],
		tags: ["Aventure", "Histoire Riche", "2D", "Classique", "Casse-tête", "Choix multiples", "Point & Click", "Logique", "Casse-tête et Plateforme"]
	}
}, {
	name: "Lacuna", fullname : "Lacuna A Science fiction Noir Aventure",
	onDisk: true, size: 0.603,
	date : "2026-08-09",
	gog: {
		genres: ["Aventure", "Aventure","Enquête-mystère"],
		tags: ["Aventure", "Indé", "Histoire Riche", "2D", "Science fiction", "Science", "Graphismes Pixel", "Choix multiples", "Fins multiples", "Enquête", "Cyberpunk", "Enquête-mystère", "Thriller", "Crime", "Basé sur du texte", "Noir"]
	}
}, {
	name: "Les Chevaliers de Baphomet", fullname: "Les Chevaliers de Baphomet : The Director's Cut", collection: "Broken Sword",
	onDisk: true, size: 3.094,
	gog: {
		name: "Broken Sword: Director's Cut!",
		genres: ["Aventure", "Point & Click", "Enquête-mystère"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "2D", "Classique", "Casse-tête", "Casual", "Amusant", "Troisième personne", "Point & Click", "Mystère", "Enquête", "Enquête-mystère", "Objets cachés", "Remake"]
	}
}, {
	name: "Les Chevaliers de Baphomet 2", fullname: " Les Chevaliers de Baphomet II : Les Boucliers de Quetzalcoatl", collection: "Broken Sword",
	onDisk: true, size: 2.469,
	gog: {
		name: "broken_sword_2__the_smoking_mirror!",
		genres: ["Aventure", "Point & Click", "Enquête-mystère"],
		tags: ["Aventure", "Atmosphère", "2D", "Classique", "Casse-tête", "Amusant", "Point & Click", "Mystère", "Cartoonesque", "Enquête", "Enquête-mystère", "Objets cachés", "Remake"]
	}
}, {
	name: "Leisure Suit Larry 7", fullname: "Leisure Suit Larry : Drague en Haute Mer !", collection: "Leisure Suit Larry",
	onDisk: true, size: 0.926,
	gog: {
		name: "Leisure Suit Larry: Love for Sail!",
		genres: ["Aventure", "Point & Click", "Réflexion"],
		tags: ["Aventure", "Classique", "Casse-tête", "Point & Click", "Mature", "Contenu à caractère sexuel", "Nudité", "Logique", "Adulte"]
	}
}, {
	name: "Leisure Suit Larry 8", fullname: "Leisure Suit Larry - Wet Dreams Don't Dry", collection: "Leisure Suit Larry",
	onDisk: true, size: 1.223,
	date : "2026-08-05",
	gog: {
		genres: ["Moderne", "Point & Click", "Aventure"],
		tags: ["Aventure", "Histoire Riche", "2D", "Casse-tête", "Casual", "Superbe bande-son", "Amusant", "Point & Click", "Mature", "Contenu à caractère sexuel", "Nudité", "Adulte", "Cartoonesque", "LGBTQ+", "Moderne"]
	}
}, {
	name: "Leisure Suit Larry 9", fullname: "Leisure Suit Larry - Wet Dreams Dry Twice", collection: "Leisure Suit Larry",
	onDisk: true, size: 1.340,
	date : "2026-08-05",
	gog: {
		genres: ["Moderne", "Point & Click", "Aventure"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "2D", "Casse-tête", "Casual", "Amusant", "Point & Click", "Mature", "Contenu à caractère sexuel", "Nudité", "Adulte", "Rétro", "Cartoonesque", "Romance", "LGBTQ+", "Moderne"]
	}
}, {
	name: "Limbo",
	onDisk: true, size: 0.169,
	date : "2026-08-18",
}, {
	name: "Luftrausers",
	onDisk: true, size: 0.109,
	date : "2026-09-12",
	gog: {
		genres: ["Action","Arcade","Historique"],
		tags: ["Action", "Indé", "2D", "Classique", "Graphismes Pixel", "Superbe bande-son", "Historique", "Difficile", "Roguelike", "Arcade", "Shoot'EmUp", "Bullet Hell", "Seconde guerre mondiale", "Vol"]
	}
}, {
	name: "Lure of the Tempress",
	onDisk: true, size: 0.073,
	date : "2026-08-02",
	gog: {
		genres: ["Fantasy","Aventure","Point & Click"],
		tags: ["Aventure", "Fantasy", "2D", "Classique", "Sombre", "Point & Click", "Médieval"]
	}
}, {
	name: "Mafia 2", fullname: "Mafia II: Definitive Edition",
	onDisk: true, size: 46.610,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Monde Ouvert"],
		tags: ["Aventure", "Action", "Histoire Riche", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Mature", "Contenu à caractère sexuel", "Nudité", "Violent", "Gore", "Crime", "Noir"]
	}
}, {
	name: "Mark of the Deep",
	onDisk: true, size: 3.193,
	sources: ["EGS", "LK"],
	date:  "2026-12-19",
	gog: {
		genres: ["Action","Aventure","Metroidvania"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "Exploration", "Fins multiples", "Isométrique", "Metroidvania", "Souls-like", "Pirates"]
	}	
}, {
	name: "Maytroid", fullname: "Maytroid. I swear it's a nice game too",
	onDisk: true, size: 0.336,
	date : "2026-08-09",
	gog: {
		genres: ["Aventure", "Indie", "Plateforme"],
		tags: []
	}
}, {
	name: "Might and Magic 7", fullname: "Might and Magic 7: For Blood and Honor",
	onDisk: true, size: 1.078,
	gog: {
		genres: ["Jeu de rôle", "FPP", "Fantasy"],
		tags: ["Fantasy", "Jeu de rôle", "Classique", "Exploration", "Tour par tour", "Première personne", "Gestion", "Monde Ouvert", "Magie", "FPS", "cRPG"]
	}
}, {
	name: "Minit",
	onDisk: true, size: 0.105,
	date : "2026-08-16",
	gog: {
		genres: ["Action","Aventure","Mystère"],
		tags: ["Aventure", "Action", "2D", "Exploration", "Casse-tête", "Graphismes Pixel", "Superbe bande-son", "Amusant", "Mystère", "Vue du dessus", "Metroidvania", "Court"]
	}
}, {
	name: "MKD",
	onDisk: true, size: 0.090,
	sources: ["DK"],
	gog: { genres: [], tags: [] }
}, {
	name: "Model Builder",
	onDisk: true, size: 16.228,
	date : "2026-08-29",
}, {
	name: "Monster Train",
	onDisk: true, size: 0.684,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Stratégie", "Roguelike", "Jeu de cartes"],
		tags: ["Fantasy", "Stratégie", "Choix multiples", "Difficile", "Roguelike", "Magie", "Roguelite", "Génération procédurale", "Jeu de cartes", "Deckbuilding"]
	}
}, {
	name: "Moonscars",
	onDisk: true, size: 0.273,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Plateforme", "Metroidvania"],
		tags: ["Action", "Indé", "2D", "Protagoniste féminine", "Graphismes Pixel", "Plateforme", "Hack and Slash", "Combat", "Metroidvania", "Souls-like"]
	}
}, {
	name: "Mothergunship",
	onDisk: true, size: 5.531,
	date : "2026-08-30",
	gog: {
		genres: ["Action","FPP","Roguelike"],
		tags: ["Action", "Science", "Première personne", "Difficile", "Roguelike", "FPS", "Roguelite", "Crafting", "Génération procédurale", "Bullet Hell", "Perma Death"]
	}
}, {
	name: "Mud Runner",
	onDisk: true, size: 1.448,
	date : "2026-08-09",
}, {
	name: "Murder by Numbers",
	onDisk: true, size: 0.535,
	date : "2026-08-16",
	gog: {
		genres: ["Aventure","Mystère","Roman visuel"],
		tags: ["Aventure", "Indé", "Histoire Riche", "2D", "Casse-tête", "Protagoniste féminine", "Mystère", "Roman graphique", "Logique", "Cartoonesque", "Enquête", "LGBTQ+", "Crime"]
	}
}, {
	name: "Mystic Academy: Escape Room",
	onDisk: true, size: 4.762,
	date : "2026-09-06",
	gog: {
		genres: ["Aventure","Point & Click","Réflexion"],
		tags: ["Fantasy", "Exploration", "Casse-tête", "Casual", "Première personne", "Mystère", "Familial", "Magie", "Médieval", "Réaliste", "Simulation de marche", "Objets cachés"]
	}
}, {
	name: "Never Alone",
	onDisk: true, size: 1.165,
	date : "2026-08-17",
	gog: {
		name: "Never Alone Arctic Collection",
		genres: ["Plateforme","Aventure","Réflexion"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "2D", "Casse-tête", "Casual", "Protagoniste féminine", "Superbe bande-son", "Plateforme", "OST", "Logique", "Coop locale", "Casse-tête et Plateforme", "Nature", "Court"]
	}
}, {
	name: "Obduction",
	onDisk: true, size: 5.023,
	date : "2026-08-30",
	gog: {
		genres: ["FPP","Aventure","Réflexion"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Exploration", "Classique", "Casse-tête", "Casual", "Science", "Première personne", "Choix multiples", "Monde Ouvert", "Mystère", "Point & Click", "Survie", "FPS", "Logique", "Surréaliste", "Simulation de marche", "FMV", "Réalité virtuelle"]
	}
}, {
	name: "Ori and the Blind Forest", fullname: "Ori and the Blind Forest: Definitive Edition", collection: "Ori",
	onDisk: true, size: 4.868,
	gog: {
		genres: ["Action", "Aventure", "Plateforme"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "2D", "Classique", "Casse-tête", "Superbe bande-son", "Monde Ouvert", "Plateforme", "Difficile", "Familial", "Metroidvania"]
	}
}, {
	name: "Ori and the Will of the Wisps", collection: "Ori",
	onDisk: true, size: 4.672,
	date : "2026-08-09",
}, {
	name: "Out of Line",
	onDisk: true, size: 0.351,
	date : "2026-08-16",
	gog: {
		genres: ["Plateforme","Aventure","Réflexion"],
		tags: ["Aventure", "Indé", "2D", "Casse-tête", "Plateforme", "Logique", "Casse-tête et Plateforme"]
	}
}, {
	name: "Outcast", fullname: "Outcast - Second Contact",
	onDisk: true, size: 5.830,
	gog: {
		genres: ["Action", "Aventure", "Science fiction"],
		tags: ["Aventure", "Action", "Histoire Riche", "Science fiction", "Exploration", "Science", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Remake"]
	}
}, {
	name: "Overcooked!", fullname: "Overcooked: Gourmet Edition", collection :"Overcooked",
	onDisk: true, size: 0.316,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Simulation", "Action", "Comédie"],
		tags: ["Action", "Indé", "Classique", "Simulation", "Casual", "Superbe bande-son", "Amusant", "Difficile", "Familial", "Coop locale", "Multijoueur local", "Comédie", "Cuisine"]
	}
}, {
	name: "Overcooked! 2", collection :"Overcooked",
	onDisk: true, size: 7.243,
	date : "2026-08-30",
	gog: {
		genres: ["Simulation", "Action", "Comédie"],
		tags: ["Action", "Simulation", "Casual", "Superbe bande-son", "Amusant", "Multijoueur", "Difficile", "Familial", "Coop locale", "Multijoueur local", "Comédie", "Cuisine"]
	}
}, {
	name: "Paradigm",
	onDisk: true, size: 1.584,
	date : "2026-08-17",
	gog: {
		genres: ["Science fiction","Aventure","Réflexion"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "2D", "Science fiction", "Casse-tête", "Science", "Superbe bande-son", "Amusant", "Point & Click", "Logique", "Surréaliste"]
	}
}, {
	name: "Phantasmagoria",
	onDisk: true, size: 3.523,
	sources: ["DK"],
	date : "2026-05-07",
	gog: {
		genres: ["TPP", "Horreur", "Aventure"],
		tags: ["Aventure", "Classique", "Protagoniste féminine", "Sombre", "Horreur", "Troisième personne", "Mystère", "Point & Click", "Gore", "Horreur psychologique", "FMV", "Caresse de chien"]
	}
}, {
	name: "Phantasmagoria 2", fullname: "Phantasmagoria 2: A Puzzle of Flesh",
	onDisk: true, size: 2.485,
	sources: ["DK"],
	gog: {
		name: "Phantasmagoria 2",
		genres: ["TPP", "Horreur", "Aventure"],
		tags: ["Aventure", "Classique", "Casse-tête", "Sombre", "Horreur", "Troisième personne", "Point & Click", "Nudité", "Gore", "Horreur psychologique", "LGBTQ+", "FMV"]
	}
}, {
	name: "Pine",
	onDisk: true, size : 2.325,
	date: "2026-08-17",
	gog: {
		genres: ["Action","Aventure","Monde Ouvert"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "Exploration", "Superbe bande-son", "Troisième personne", "Monde Ouvert", "Bac-à-sable", "Vous êtes le héro", "Nature"]
	}
}, {
	name: "PlateUp!",
	onDisk: true, size: 0.354,
	date:  "2026-12-19",
	sources: ["EGS", "LK"],
}, {
	name: "Portal",
	onDisk: true, size: 2.734,
	date : "2026-08-09"
},  {
	name: "Prey",
	onDisk: true, size: 41.748,
	date : "2026-08-31",
	gog: {
		genres: ["Action","FPP","Science fiction"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Science fiction", "Exploration", "Science", "Première personne", "Superbe bande-son", "Horreur", "Monde Ouvert", "FPS", "Espace", "Infiltration", "Horreur et Survie", "Horreur psychologique"]
	}
}, {
	name: "Priest Simulator: Vampire Show",
	onDisk: true, size: 13.519,
	date:  "2026-12-19",
	sources: ["EGS", "LK"],
}, {
	name: "Prince of Persia 2003", fullname: "Prince of Persia : Les Sables du temps", collection: "Prince of Persia",
	onDisk: true, size: 1.396,
	comment: "to update",
	gog: {
		name: "Prince of Persia: The Sands of Time",
		genres: ["Action", "Aventure", "Fantasy"],
		tags: ["Aventure", "Action", "Fantasy", "Histoire Riche", "Atmosphère", "Classique", "Superbe bande-son", "Troisième personne", "Plateforme", "Hack and Slash", "Casse-tête et Plateforme", "Manipulation temporelle"]
	}
}, {
	name: "Prince of Persia 2004", fullname: "Prince of Persia : L'Âme du guerrier", collection: "Prince of Persia",
	onDisk: true, size: 3.338,
	gog: {
		name: "Prince of Persia: Warrior Within",
		genres: ["Action", "TPP", "Fantasy"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Atmosphère", "Classique", "Casse-tête", "Sombre", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Plateforme", "Gore", "Hack and Slash", "Manipulation temporelle"]
	}
}, {
	name: "Prince of Persia 2005", fullname: "Prince of Persia : Les Deux Royaumes", collection: "Prince of Persia",
	onDisk: true, size: 1.428,
	gog: {
		name: "Prince of Persia: The Two Thrones",
		genres: ["Action", "TPP", "Fantasy"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Atmosphère", "Classique", "Superbe bande-son", "Troisième personne", "Plateforme", "Hack and Slash", "Infiltration", "Manipulation temporelle"]
	}
}, {
	name: "Prince of Persia 2008", fullname: "Prince of Persia", collection: "Prince of Persia",
	onDisk: true, size: 4.295,
	gog: {
		name: "Prince of Persia",
		genres: ["Action", "TPP", "Fantasy"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Atmosphère", "Classique", "Exploration", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Plateforme", "Relaxant", "Hack and Slash", "Romance"]
	}
}, {
	name: "Prison Architect",
	onDisk: true, size: 1.078,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Simulation", "Temps réel", "Gestion"],
		tags: ["2D", "Simulation", "Gestion", "Bac-à-sable", "Temps réel", "Gestion des resources", "Vue du dessus", "Construction", "Gestion", "Construction de base", "Construction de villes", "Moderne"]
	}
}, {
	name: "Pumpkin Jack",
	onDisk: true, size: 2.159,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Plateforme"],
		tags: ["Aventure", "Action", "Fantasy", "2D", "Casse-tête", "Troisième personne", "Plateforme", "Cartoonesque"]
	}
}, {
	name: "Pyramids and Aliens: Escape Room",
	onDisk: true, size: 4.160,
	date : "2026-09-06",
	gog: {
		genres: ["Aventure","Point & Click","Réflexion"],
		tags: ["Science fiction", "Casse-tête", "Casual", "Mystère", "Historique", "Familial", "Logique", "Enquête", "Simulation de marche", "Objets cachés"]
	}
}, {
	name: "Relicta",
	onDisk: true, size: 14.413,
	date: "2026-08-17",
	gog: {
		genres: ["Action", "Aventure", "Réflexion"],
		tags: ["Aventure", "Action", "Histoire Riche", "Science fiction", "Exploration", "Casse-tête", "Casual", "Science", "Première personne", "Protagoniste féminine", "Logique", "Casse-tête et Plateforme", "Physique"]
	}
}, {
	name: "Return of the Obra Dinn",
	onDisk: true, size: 0.927,
	gog: {
		genres: ["FPP", "Aventure", "Mystère"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "Casse-tête", "Première personne", "Superbe bande-son", "Horreur", "Mystère", "Historique", "Violent", "Difficile", "Fins multiples", "FPS", "Simulation de marche", "Noir", "Pirates", "Naval"]
	}
}, {
	name: "Right and Down",
	onDisk: true, size: 0.246,
	date : "2026-09-04",
	gog: {
		genres: ["Stratégie", "Roguelike", "Jeu de cartes"],
		tags: ["Fantasy", "2D", "Exploration", "Tour par tour", "Casse-tête", "Casual", "Roguelike", "Magie", "Roguelite", "Génération procédurale", "Dungeon Crawler", "Jeu de cartes", "Deckbuilding", "Jeu de plateau"]
	}
}, {
	name: "RIOT - Civil Unrest",
	onDisk: true, size: 1.100,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Stratégie", "Simulation", "Moderne"],
		tags: ["Stratégie", "2D", "Simulation", "Graphismes Pixel", "Multijoueur", "Historique", "Violent", "Stratégie en temps réél", "Moderne", "Crime"]
	}
}, {
	name: "Rise of Industry",
	onDisk: true, size: 0.907,
	date : "2026-08-16",
	gog: {
		genres: ["Stratégie","Simulation","Gestion"],
		tags: ["Stratégie", "Simulation", "Gestion", "Bac-à-sable", "Gestion des resources", "Isométrique", "Construction de base", "Gestion", "Construction de villes", "Commerce"]
	}
}, {
	name: "Rising Hell",
	onDisk: true, size: 0.154,
	date : "2026-08-16",
	gog: {
		genres: ["Action","Roguelike"],
		tags: ["Action", "Fantasy", "Plateforme", "Gore", "Roguelike", "Roguelite", "Génération procédurale", "Bullet Hell", "Beat 'em up"]
	}
}, {
	name: "Road Redemption",
	onDisk: true, size: 3.201,
	date: "2026-08-31",
}, {
	name: "Rogue Legacy",
	onDisk: true, size: 0.161,
	date: "2026-08-16",
	gog: {
		genres: ["Action","Plateforme","Jeu de rôle"],
		tags: ["Action", "Indé", "Fantasy", "Jeu de rôle", "2D", "Exploration", "Classique", "Graphismes Pixel", "Plateforme", "Difficile", "Roguelike", "Médieval", "Roguelite", "Metroidvania"]
	}
}, {
	name: "Runaway: A Road Adventure", collection: "Runaway",
	onDisk: true, size: 1.644,
	gog: {
		genres: ["Action", "Aventure", "Enquête-mystère"],
		tags: ["Aventure", "Action", "Classique", "Enquête", "Enquête-mystère"]
	}
}, {
	name: "Runaway 2: The Dream of the Turtle", collection: "Runaway",
	onDisk: true, size: 3.638,
	gog: {
		genres: ["Action", "Aventure", "Enquête-mystère"],
		tags: ["Aventure", "Action", "Histoire Riche", "2D", "Classique", "Casse-tête", "Casual", "Superbe bande-son", "Amusant", "Point & Click", "Mystère", "Cartoonesque", "Enquête", "Enquête-mystère"]
	}
}, {
	name: "Runaway 3: A Twist of Fate", collection: "Runaway",
	onDisk: true, size: 5.633,
	gog: {
		genres: ["Action", "Aventure", "Enquête-mystère"],
		tags: ["Aventure", "Action", "Classique", "Enquête", "Enquête-mystère"]
	}
}, {
	name: "Saints Row: The Third", fullname: "Saints Row: The Third Remastered",
	onDisk: true, size: 44.887,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "TPP", "Moderne"],
		tags: ["Action", "Classique", "Troisième personne", "Moderne"]
	}
}, {
	name: "Saints Row IV: Re-Elected",
	onDisk: true, size: 13.138,
	date: "2026-09-01",
	gog: {
		genres: ["Action","TPP","Monde Ouvert"],
		tags: ["Action", "Classique", "Troisième personne", "Monde Ouvert"]
	}
}, {
	name: "Sam & Max Save the World", collection: "Sam & Max",
	onDisk: true, size: 0.972,
	date : "2026-08-09",
	gog: {
		genres: ["Aventure","Point & Click","Enquête-mystère"],
		tags: ["Aventure", "Casse-tête", "Troisième personne", "Point & Click", "Cartoonesque", "Enquête", "LGBTQ+", "Enquête-mystère", "Remake", "Chien"]
	}
}, {
	name: "Sam & Max: Beyond Time and Space", collection: "Sam & Max",
	onDisk: true, size: 1.378,
	date : "2026-08-09",
	gog: {
		genres: ["Aventure","Point & Click","Enquête-mystère"],
		tags: ["Aventure", "Point & Click", "Enquête", "Enquête-mystère"]
	}
}, {
	name: "Saturnalia",
	onDisk: true, size: 2.688,
	date: "2026-09-01",
	gog: {
		genres: ["Horreur","Aventure","Survie"],
		tags: ["Aventure", "Atmosphère", "Exploration", "Horreur", "Troisième personne", "Monde Ouvert", "Mystère", "Survie", "Fins multiples", "Enquête", "Horreur et Survie", "Enquête-mystère", "Lovecraft", "Thriller"]
	}
}, {
	name: "Scorn",
	onDisk: true, size: 18.625,
	sources: ["GP", "Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Horreur"],
		tags: ["Aventure", "Action", "Indé", "Atmosphère", "Science fiction", "Première personne", "Sombre", "Horreur", "Contenu à caractère sexuel", "Nudité", "Violent", "Gore", "Horreur psychologique", "Horreur et Survie", "Surréaliste", "Lovecraft", "Steampunk"]
	}
}, {
	name: "Second Extinction",
	onDisk: true, size: 9.412,
	date: "2026-09-01",
}, {
	name: "Secret Files 1", fullname: "Secret Files: Tunguska", collection: "Secret Files",
	onDisk: true, size: 2.687,
	date : "2026-04-14",
	gog: {
		genres: [],
		tags: ["Aventure", "Classique", "Casse-tête", "Protagoniste féminine", "Mystère", "Point & Click", "Moderne"]
	}
}, {
	name: "Secret Files 2", fullname: "Secret Files 2: Puritas Cordis", collection: "Secret Files",
	onDisk: true, size: 2.075,
	date : "2026-04-14",
	gog: {
		genres: ["Moderne", "Aventure", "Point & Click"],
		tags: ["Aventure", "Classique", "Protagoniste féminine", "Point & Click", "Moderne"]
	}
}, {
	name: "Secret Files 3", collection: "Secret Files",
	onDisk: true, size: 2.306,
	date : "2026-04-14",
	gog: {
		genres: ["Moderne", "Aventure", "Point & Click"],
		tags: ["Aventure", "Classique", "Protagoniste féminine", "Point & Click", "Moderne"]
	}
}, {
	name: "Secret Files: Sam Peters", collection: "Secret Files",
	onDisk: true, size: 0.765,
	date : "2026-04-14",
	gog: {
		genres: ["Moderne", "Aventure", "Point & Click"],
		tags: ["Aventure", "Classique", "Protagoniste féminine", "Point & Click", "Moderne"]
	}
}, {
	name: "Shadow Tactics: Blades of the Shogun - Aiko's Choice",
	onDisk: true, size: 2.696,
	date : "2026-09-01",
	gog: {
		genres: ["Stratégie","Temps réel","Infiltration"],
		tags: ["Indé", "Atmosphère", "Stratégie", "Casse-tête", "Superbe bande-son", "Tactique", "Troisième personne", "Historique", "Survie", "Violent", "Temps réel", "Difficile", "Isométrique", "Stratégie en temps réél", "Infiltration", "Ninja"]
	}
}, {
	name: "Shogun Showdown",
	onDisk: true, size: 0.238,
	sources: ["GP", "LK"],
	date : "2026-04-14",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Roguelike"],
		tags: ["Stratégie", "2D", "Tour par tour", "Graphismes Pixel", "Tactique", "Roguelike", "Jeu de cartes", "Deckbuilding", "Ninja"]
	}
}, {
	name: "Showgunners",
	onDisk: true, size: 10.788,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Tactique"],
		tags: ["Stratégie", "Atmosphère", "Exploration", "Tour par tour", "Sombre", "Choix multiples", "Tactique", "Vue du dessus", "Dystopique"]
	}
}, {
	name: "Sir Whoopass: Immortal Death",
	onDisk: true, size: 11.106,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Combat"],
		tags: ["Aventure", "Action", "Indé", "Fantasy", "Histoire Riche", "Exploration", "Amusant", "Troisième personne", "Hack and Slash", "Combat", "Loups-garous"]
	}
}, {
	name: "Slipstream",
	date : "2026-08-09",
	onDisk: true, size: 0.166,
	gog: {
		genres: ["Course","Arcade", "Touring"],
		tags: ["Indé", "Casual", "Graphismes Pixel", "Superbe bande-son", "Arcade", "Multijoueur local", "Course", "Touring"]
	}
}, {
	name: "Snakebird Complete",
	onDisk: true, size: 0.094,
	date : "2026-08-16",
}, {
	name: "SOMA",
	onDisk: true, size: 24.523,
	gog: {
		genres: ["FPP", "Horreur", "Aventure"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Exploration", "Casse-tête", "Science", "Première personne", "Sombre", "Horreur", "Mystère", "FPS", "Infiltration", "Horreur psychologique", "Horreur et Survie", "Simulation de marche", "Robots", "Philosophique", "Sous l'eau"]
	}
}, {
	name: "Sonic Adventure DX",
	date : "2026-08-09",
	onDisk: true, size: 1.114,
	gog: {
		genres: ["Horreur", "Aventure", "Survie"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Protagoniste féminine", "Sombre", "Horreur", "Survie", "Fins multiples", "Gore", "Horreur et survie", "Horreur psychologique", "Surréaliste", "LGBTQ+"]
	}
}, {
	name: "Sorry We're Closed",
	date: "2026-11-10",
	onDisk: true, size: 2.246,
	gog: {
		genres: [],
		tags: []
	}
},{
	name: "Space Grunts", collection: "Space Grunts",
	onDisk: true, size: 0.081,
	date : "2026-08-26",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Roguelike"],
		tags: ["Action", "Indé", "Stratégie", "Jeu de rôle", "Science fiction", "Classique", "Tour par tour", "Graphismes Pixel", "Roguelike", "Rétro", "Espace", "Vue du dessus", "Roguelite", "Perma Death"]
	}
}, {
	name: "Space Grunts 2", collection: "Space Grunts",
	onDisk: true, size: 0.097,
	date : "2026-08-26",
	gog: {
		genres: ["Stratégie", "Arcade", "Roguelike"],
		tags: ["Action", "Indé", "Stratégie", "Jeu de rôle", "2D", "Science fiction", "Tour par tour", "Graphismes Pixel", "Roguelike", "Espace", "Roguelite", "Génération procédurale", "Dungeon Crawler", "Arcade", "Jeu de cartes"]
	}
}, {
	name: "Space Quest 6",
	onDisk: true, size: 1.239,
	sources: ["DK"],
	gog: { genres: [], tags: [] }
}, {
	name: "SPORE Collection",
	onDisk: true, size: 5.649,
	gog: {
		genres: ["Stratégie", "Temps réel", "Fantasy"],
		tags: ["Fantasy", "Stratégie", "Classique", "Temps réel"]
	}
}, {
	name: "STAR WARS: X-Wing Alliance",
	onDisk: true, size: 0.580,
	sources: ["Redloved"],
	date : "2026-04-14",
	gog: {
		genres: ["Tir", "Simulation", "Science fiction"],
		tags: ["Science fiction", "Classique", "Simulation", "Science", "Espace", "Tir", "Vol"]
	}
}, {
	name: "Strange Antiquities",
	onDisk: true, size: 0.951,
	sources: ["LK", "EGS"],
	date:  "2026-12-19",
	gog: {
		genres: ["Simulation","Aventure","Réflexion"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Casse-tête", "Simulation", "Casual", "Sombre", "Choix multiples", "Mystère", "Point&Click", "Relaxant", "Narratif", "Enquête-mystère", "Lovecraft", "Cozy"]
	}
}, {
	name: "Submerged: Hidden Depths",
	onDisk: true, size: 6.379,
	date: "2026-09-01",
}, {
	name: "Subnautica",
	date : "2026-08-09",
	onDisk: true, size: 3.907,
	gog: {
		genres: [],
		tags: []
	}
}, {
	name: "Supraland",
	onDisk: true, size: 4.389,
	date: "2026-09-01",
}, {
	name: "Surviving the Aftermath",
	onDisk: true, size: 2.528,
	date: "2026-09-01",
	gog: {
		genres: ["Stratégie","Gestion" , "Survie"],
		tags: ["Stratégie", "Gestion", "Survie", "Guerre", "Construction de base", "Gestion", "Post-apocalyptique", "Construction de villes"]
	}
},{
	name: "Syberia", collection: "Syberia",
	onDisk: true, size: 1.161,
	gog: {
		genres: ["Aventure", "Point & Click", "Enquête-mystère"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Protagoniste féminine", "Superbe bande-son", "Troisième personne", "Point & Click", "Mystère", "Logique", "Émotionnel", "Enquête", "Enquête-mystère", "Objets cachés", "Steampunk"]
	}
},  {
	name: "Syberia 2", collection: "Syberia",
	onDisk: true, size: 1.484,
	gog: {
		genres: ["Aventure", "Point & Click", "Enquête-mystère"],
		tags: ["Aventure", "Histoire Riche", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Protagoniste féminine", "Superbe bande-son", "Troisième personne", "Point & Click", "Mystère", "Logique", "Émotionnel", "Enquête", "Enquête-mystère", "Objets cachés", "Steampunk"]
	}
}, {
	name: "Syberia 3", fullname: "Syberia 3: The Complete Journey", collection: "Syberia",
	onDisk: true, size: 20.592,
	gog: {
		genres: ["TPP", "Fantasy", "Aventure"],
		tags: ["Aventure", "Fantasy", "Histoire Riche", "Atmosphère", "Exploration", "Casse-tête", "Protagoniste féminine", "Troisième personne", "Point & Click", "Mystère", "Logique", "Émotionnel", "Enquête", "Objets cachés", "Steampunk"]
	}
}, {
	name: "System Shock 2", fullname: "System Shock 2: 25th Anniversary Remaster",
	onDisk: true, size: 3.096,
	date: "2026-10-24",
	gog: {
		genres: ["Action","Aventure","SF"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Science fiction", "Classique", "Première personne", "Horreur", "Rétro", "Tir", "Infiltration", "Horreur et survie", "Cyberpunk", "Shoot'EmUp"]
	}
}, {
	name: "Tandem: A Tale of Shadows",
	onDisk: true, size: 8.117,
	date: "2026-09-02",
	gog: {
		genres: ["Plateforme","Aventure","Réflexion"],
		tags: ["Aventure", "Indé", "Fantasy", "2D", "Casse-tête", "Protagoniste féminine", "Mystère", "Plateforme", "Vue du dessus", "Logique", "Enquête", "Casse-tête et Plateforme"]
	}
}, {
	name: "Terraforming Mars",
	onDisk: true, size: 0.188,
	date: "2026-08-17",
	gog: {
		genres: ["Stratégie", "Simulation", "Science fiction"],
		tags: ["Stratégie", "Science fiction", "Tour par tour", "Simulation", "Science", "Gestion", "Multijoueur", "Espace", "Construction de base", "Stratégie complexe", "Multijoueur local", "Jeu de plateau", "Jeu de table"]
	}
}, {
	name: "The Dungeon of Naheulbeuk: The Amulet of Chaos",
	onDisk: true, size: 9.734,
	date: "2026-08-16",
	gog: {
		genres: ["Jeu de rôle","Tour par tour","Fantasy"],
		tags: ["Fantasy", "Jeu de rôle", "Tour par tour", "Tactique", "Troisième personne", "Contenu à caractère sexuel", "Dungeon Crawler"]
	}
}, {
	name: "The Elder Scrolls: Arena", collection: "The Elder Scrolls",
	onDisk: true, size: 0.122,
	gog: {
		genres: ["Jeu de rôle", "Action", "Monde Ouvert"],
		tags: ["Action", "Jeu de rôle", "Classique", "Monde Ouvert"]
	}
}, {
	name: "The Elder Scrolls II: Daggerfall", fullname: "The Elder Scrolls Chapter II: Daggerfall", collection: "The Elder Scrolls",
	onDisk: true, size: 0.256,
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Monde Ouvert"],
		tags: ["Aventure", "Jeu de rôle", "Classique", "Monde Ouvert"]
	}
}, {
	name: "The Elder Scrolls III: Morrowind", fullname: "The Elder Scrolls III: Morrowind GOTY Edition", collection: "The Elder Scrolls",
	onDisk: true, size: 1.832,
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Monde Ouvert"],
		tags: ["Aventure", "Fantasy", "Jeu de rôle", "Classique", "Première personne", "Monde Ouvert", "Troisième personne", "Bac-à-sable", "Magie", "Médieval"]
	}
}, {
	name: "The Elder Scrolls IV: Oblivion", fullname: "The Elder Scrolls IV: Oblivion - GOTY Edition Deluxe", collection: "The Elder Scrolls",
	onDisk: true, size: 5.626,
	gog: {
		name: "Elder Scrolls IV: Oblivion - Game of the Year Edition Deluxe The",
		genres: ["Jeu de rôle", "Aventure", "Fantasy"],
		tags: ["Aventure", "Fantasy", "Jeu de rôle", "Classique"]
	}
}, {
	name: "The Elder Scrolls V: Skyrim", fullname: "The Elder Scrolls V: Skyrim Special Edition", collection: "The Elder Scrolls",
	onDisk: true, size: 28.675,
	date : "2026-09-10",
	gog: {
		genres: ["Jeu de rôle","Aventure","Fantasy"],
		tags: ["Aventure", "Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Exploration", "Classique", "Première personne", "Superbe bande-son", "Troisième personne", "Monde Ouvert", "Magie", "Crafting", "Vous êtes le héro"]
	}
}, {
	name: "The Evil Within 2",
	onDisk: true, size: 35.194,
	date : "2026-08-23",
	gog: {
		genres: ["Action","Horreur","Survie"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Sombre", "Horreur", "Troisième personne", "Survie", "Violent", "Gore", "Stealth", "Horreur et Survie", "Horreur psychologique"]
	}
}, {
	name: "The Falconeer",
	onDisk: true, size: 0.962,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Combat", "Monde Ouvert"],
		tags: ["Action", "Fantasy", "Exploration", "Science", "Monde Ouvert", "Troisième personne", "Guerre", "Militaire", "Combat", "Vol", "Pirates", "Sous terre"]
	}
}, {
	name: "The Forest Quartet",
	onDisk: true, size: 0.904,
	date : "2026-08-16",
}, {
	name: "The Gunk",
	onDisk: true, size: 6.573,
	sources: ["Shionn", "GP"],
	gog: {
		genres: ["Action", "Aventure", "Exploration"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Science fiction", "Exploration", "Protagoniste féminine", "Troisième personne", "Family Friendly", "Relaxant", "LGBTQ+", "Metroidvania", "Nature"]
	}
}, {
	name: "The Jackbox Party Pack",
	onDisk: true, size: 1.241,
	date : "2026-08-28",
}, {
	name: "The Lion's Song",
	onDisk: true, size: 0.375,
	date: "2026-08-16",
	gog: {
		genres: ["Aventure","Point & Click","Narratif"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "2D", "Casual", "Protagoniste féminine", "Graphismes Pixel", "Superbe bande-son", "Choix multiples", "Roman graphique", "Point & Click", "Narratif"]
	}
}, {
	name: "The Operator",
	onDisk: true, size: 0.765,
	date: "2026-08-16",
	gog: {
		genres: ["Simulation","Réflexion","Narratif"],
		tags: ["Histoire Riche", "Casse-tête", "Simulation", "Choix multiples", "Mystère", "Roman graphique", "Narratif", "Enquête", "Vous êtes le héro", "Thriller", "Crime", "FMV"]
	}
}, {
	name: "The Smurfs 2", fullname: "The Smurfs 2 - The Prisoner of the Green Stone",
	onDisk: true, size: 9.407,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Exploration"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Exploration", "Amusant", "Plateforme", "Coop locale", "Nature"]
	}
}, {
	name: "The Spectrum Retreat",
	onDisk: true, size: 3.048,
	date : "2026-09-01",
}, {
	name: "The Spirit and the Mouse",
	onDisk: true, size: 0.318,
	date: "2026-08-16",
	gog: {
		genres: ["Plateforme","Aventure","Réflexion"],
		tags: ["Aventure", "Casse-tête", "Plateforme", "Casse-tête et Plateforme"]
	}
}, {
	name: "The Talos Principle", fullname: "The Talos Principle: Gold Edition",
	onDisk: true, size: 6.868,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Réflexion"],
		tags: ["Aventure", "Action", "Indé", "Casse-tête", "Logique", "Casse-tête et Plateforme"]
	}
}, {
	name: "The Vanishing of Ethan Carter",
	onDisk: true, size: 9.193,
	gog: {
		genres: ["Action","Aventure","Horreur"],
		tags: ["Aventure", "Action", "Indé", "Histoire Riche", "Atmosphère", "Exploration", "Classique", "Casse-tête", "Première personne", "Sombre", "Superbe bande-son", "Horreur", "Monde Ouvert", "Mystère", "Point & Click", "Horreur psychologique", "Simulation de marche", "Surnaturel", "Lovecraft", "Court"]
	}
}, {
	name: "The Witcher", fullname: "The Witcher: Enhanced Edition", collection: "The Witcher",
	onDisk: true, size: 10.180,
	gog: {
		genres: ["Jeu de rôle", "Action", "Fantasy"],
		tags: ["Action", "Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Classique", "Superbe bande-son", "Choix multiples", "Monde Ouvert", "Troisième personne", "Mature", "Nudité", "Fins multiples", "Magie", "Médieval"]
	}
}, {
	name: "The Witcher 3", fullname: "The Witcher 3: Wild Hunt - Complete Edition", collection: "The Witcher",
	onDisk: true, size: 85.964,
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Fantasy"],
		tags: ["Aventure", "Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Classique", "Exploration", "Superbe bande-son", "Choix multiples", "Monde Ouvert", "Troisième personne", "Mature", "Contenu à caractère sexuel", "Nudité", "Violent", "Fins multiples", "Gore", "Magie", "Médieval", "Vampire", "Loups-garous"]
	}
}, {
	name: "The Witness",
	onDisk: true, size: 3.677,
	gog: {
		genres: ["Aventure", "Réflexion", "Monde Ouvert"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Casual", "Première personne", "Superbe bande-son", "Monde Ouvert", "Mystère", "Bac-à-sable", "Difficile", "Logique", "Relaxant", "Surréaliste", "Simulation de marche", "Cozy", "Philosophique"]
	}
}, {
	name: "The X-Files",
	onDisk: true, size: 3.272,
	date: "2026-05-07"
}, {
	name: "Them's Fightin' Herds",
	onDisk: true, size: 4.317,
	date: "2026-08-02"
}, {
	name: "Theme Hospital",
	onDisk: true, size: 0.176,
	gog: {
		genres: ["Stratégie", "Construction", "Gestion"],
		tags: ["Stratégie", "Classique", "Casual", "Amusant", "Gestion", "Construction", "Gestion", "Humour noir"]
	}
}, {
	name: "Theme Park",
	onDisk: false,
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Classique", "Simulation", "Construction", "Gestion"]
	}
}, {
	name: "Thimbleweed Park",
	onDisk: true, size: 0.957,
	date: "2026-08-17",
	gog: {
		genres: ["Aventure","Point & Click","Enquête-mystère"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "2D", "Casse-tête", "Protagoniste féminine", "Graphismes Pixel", "Superbe bande-son", "Amusant", "Mystère", "Point & Click", "Enquête", "Enquête-mystère", "Remake"]
	}
}, {
	name: "Timberborn",
	onDisk: true, size: 1.329,
	gog: {
		genres: ["Simulation", "Building", "Survie"],
		tags: ["Science fiction", "Simulation", "Gestion", "Bac-à-sable", "Survie", "Gestion des resources", "Vue du dessus", "Construction", "Construction de base", "Post-apocalyptique", "Construction de villes", "Editeur de niveaux"]
	}
}, {
	name: "ToeJam & Earl: Back in the Groove!",
	onDisk: true, size: 0.754,
	date: "2026-08-16",
}, {
	name: "TOEM",
	onDisk: true, size: 0.251,
	date: "2026-08-17",
	gog: {
		genres: ["Aventure","Réflexion","Exploration"],
		tags: ["Aventure", "Exploration", "Casse-tête", "Logique"]
	}
}, {
	name: "Tomb Raider 1/2/3", fullname: "Tomb Raider I-III Remastered Starring Lara Croft", collection: "Tomb Raider",
	onDisk: true, size: 4.364,
	date: "2026-08-26",
	gog: {
		name: "Tomb Raider I to III Remastered",
		genres: ["Action", "Aventure", "Exploration"],
		tags: ["Aventure", "Action", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Protagoniste féminine", "Violent", "Remake"]
	}
}, {
	name: "Tomb Raider 4/5/6", fullname: "Tomb Raider IV-VI Remastered", collection: "Tomb Raider",
	onDisk: true, size: 8.229,
	gog: {
		name: "Tomb Raider IV VI Remastered",
		genres: ["Action", "Aventure", "Exploration"],
		tags: ["Aventure", "Action", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Protagoniste féminine", "Violent", "Remake"]
	}
}, {
	name: "Tomb Raider 7", fullname: "Tomb Raider: Legend", collection: "Tomb Raider",
	onDisk: true, size: 5.324,
	date : "2026-08-02",
	gog: {
		name : "Tomb Raider: Legend",
		genres: ["Action", "Aventure", "Action"],
		tags: ["Aventure", "Action", "Classique", "Plateforme"]
	}
}, {
	name: "Tomb Raider 8", fullname: "Tomb Raider: Anniversary", collection: "Tomb Raider",
	onDisk: true, size: 3.101,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Action", "Aventure", "Action"],
		tags: ["Aventure", "Action", "Classique", "Plateforme"]
	}
}, {
	name: "Tomb Raider 10", fullname: "Tomb Raider GOTY", collection: "Tomb Raider",
	onDisk: true, size: 17.848,
	gog: {
		genres: ["Action", "Aventure", "Survie"],
	}
}, {
	name: "Tomb Raider 11", fullname: "Rise of the Tomb Raider: 20 Year Celebration", collection: "Tomb Raider",
	onDisk: true, size: 33.801,
	gog: {
		genres: ["Action", "Aventure", "Survie"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Classique", "Exploration", "Casse-tête", "Protagoniste féminine", "Sombre", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Multijoueur", "Survie", "Violent", "Gore", "Infiltration"]
	}
}, {
	name: "Tomb Raider 12", fullname: "Shadow of the Tomb Raider: Definitive Edition", collection: "Tomb Raider",
	onDisk: true, size: 38.284,
	gog: {
		genres: ["Action", "Aventure", "Survie"],
		tags: ["Aventure", "Action", "Histoire Riche", "Atmosphère", "Exploration", "Casse-tête", "Protagoniste féminine", "Sombre", "Superbe bande-son", "Monde Ouvert", "Troisième personne", "Multijoueur", "Survie", "Violent", "Gore", "Infiltration"]
	}
}, {
	name: "Toonstruck",
	onDisk: true, size: 2.002,
	gog: {
		genres: ["Aventure", "Point & Click", "Réflexion"],
		tags: ["Aventure", "Histoire Riche", "2D", "Classique", "Exploration", "Casse-tête", "Amusant", "Troisième personne", "Point & Click", "Logique", "Cartoonesque", "Humour noir", "Objets cachés", "FMV"]
	}
}, {
	name: "Torchlight", collection: "Torchlight",
	onDisk: true, size: 0.910,
	gog: {
		genres: ["Jeu de rôle", "Action", "Fantasy"],
		tags: ["Action", "Indé", "Fantasy", "Jeu de rôle", "Classique", "Exploration", "Protagoniste féminine", "Superbe bande-son", "Isométrique", "Magie", "Vue du dessus", "Hack and Slash", "Dungeon Crawler", "Steampunk"]
	}
}, {
	name: "Torchlight 2", fullname: "Torchlight II", collection: "Torchlight",
	onDisk: true, size: 3.421,
	gog: {
		genres: ["Jeu de rôle", "Action", "Fantasy"],
		tags: ["Action", "Indé", "Fantasy", "Atmosphère", "Jeu de rôle", "Classique", "Multijoueur", "Isométrique", "Hack and Slash", "Dungeon Crawler", "Steampunk"]
	}
}, {
	name: "Tower Hunter: Erza's Trial", fullname: "Tower Hunter: Erza's Trial",
	onDisk: true, size: 1.114,
	gog: {
		genres: ["Action", "Roguelike", "Metroidvania"],
		tags: ["Action", "2D", "Casual", "Protagoniste féminine", "Superbe bande-son", "Nudité", "Difficile", "Roguelike", "Roguelite", "Hack and Slash", "Metroidvania", "Souls-like", "Perma Death"]
	}
}, {
	name: "Train Valley", collection: "Train Valley",
	onDisk: true, size: 0.581,
	date : "2026-04-16",
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Atmosphère", "Casse-tête", "Simulation", "Casual", "Gestion", "Bac-à-sable", "Temps réel", "Gestion des resources", "Familial", "Relaxant", "Construction", "Gestion", "Construction de villes", "Trains"]
	}
}, {
	name: "Train Valley 2", collection: "Train Valley",
	onDisk: true, size: 0.425,
	date : "2026-08-17",
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Casse-tête", "Simulation", "Casual", "Gestion", "Gestion des resources", "Relaxant", "Vue du dessus", "Construction", "Gestion", "Editeur de niveaux", "Trains", "Transport"]
	}
}, {
	name: "Treasure Adventure Game",
	onDisk: true, size: 0.115,
	gog: {
		genres: ["Plateforme", "Aventure", "Jeu de rôle"],
		tags: ["Aventure", "Indé", "Fantasy", "Jeu de rôle", "2D", "Classique", "Plateforme", "Familial", "Cartoonesque", "Casse-tête et Plateforme", "Metroidvania"]
	}
}, {
	name: "Turnip Boy Commits Tax Evasion",
	onDisk: true, size: 0.100,
	date : "2026-08-17",
	gog: {
		genres: ["Action","Aventure","Réflexion"],
		tags: ["Aventure", "Action", "Casse-tête", "Vue du dessus", "Logique", "Cartoonesque", "Cozy", "Crime"]
	}
}, {
	name: "Two Point Hospital",
	onDisk: true, size: 4.432,
	gog: {
		genres: ["Simulation", "Construction", "Gestion"],
		tags: ["Simulation", "Casual", "Tactique", "Amusant", "Gestion", "Bac-à-sable", "Isométrique", "Familial", "Rétro", "Construction", "Cartoonesque", "Gestion"]
	}
}, {
	name: "Tyrian 2000",
	onDisk: true, size: 0.019,
	gog: {
		genres: ["Tir", "Action", "Science fiction"],
		tags: ["Action", "Science fiction", "Classique", "Science", "Tir"]
	}
}, {
	name: "Ultima 4", fullname: "Ultima IV: Quest of the Avatar", collection: "Ultima",
	onDisk: true, size: 0.054,
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Fantasy"],
		tags: ["Aventure", "Fantasy", "Jeu de rôle", "Classique"]
	}
}, {
	name: "Ultima Underworld 1", collection: "Ultima",
	onDisk: true, size: 0.079,
	date: "2026-08-15",
	gog: {
		genres: ["Jeu de rôle", "FPP", "Fantasy"],
		tags: ["Fantasy", "Jeu de rôle", "Classique", "Première personne", "FPS"]
	}
}, {
	name: "Ultima Underworld 2", collection: "Ultima",
	onDisk: true, size: 0.079,
	date: "2026-08-15",
	gog: {
		genres: ["Jeu de rôle", "FPP", "Fantasy"],
		tags: ["Fantasy", "Jeu de rôle", "Classique", "Première personne", "FPS"]
	}
}, {
	name: "Ultima Worlds of Adventure 2", fullname: "Ultima Worlds of Aventure 2: Martian Dreams", collection: "Ultima",
	onDisk: true, size: 0.198,
	date: "2026-08-02",
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Science fiction"],
		tags: ["Aventure", "Jeu de rôle", "Science fiction", "Classique", "Science"]
	}
}, {
	name: "Unepic",
	onDisk: true, size: 0.729,
	date: "2026-08-15",
	gog: {
		genres: ["Action", "Plateforme", "Jeu de rôle"],
		tags: ["Action", "Indé", "Jeu de rôle", "2D", "Classique", "Plateforme"]
	}
}, {
	name: "Unreal", fullname: "Unreal Gold",
	onDisk: true, size: 0.234,
	gog: {
		genres: ["Action"]
	}
}, {
	name: "Vampyr",
	onDisk: true, size: 15.044,
	date: "2026-09-03",
	gog: {
		genres: ["Action","Horreur","Jeu de rôle"],
		tags: ["Action", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Sombre", "Superbe bande-son", "Horreur", "Choix multiples", "Troisième personne", "Monde Ouvert", "Contenu à caractère sexuel", "Nudité", "Violent", "Gore", "Infiltration", "Souls-like", "Vampire"]
	}
}, {
	name: "Void Bastards",
	onDisk: true, size: 1.450,
	date: "2026-09-03",
}, {
	name: "Warhammer 40,000: Gladius - Relics of War",
	onDisk: true, size: 5.521,
	date: "2026-09-03",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Science fiction"],
		tags: ["Stratégie", "Science fiction", "Tour par tour", "Science", "Superbe bande-son", "Tactique", "Multijoueur", "Guerre", "Militaire", "Stratégie complexe", "4X"]
	}
}, {
	name: "Warhammer 40,000: Mechanicus",
	onDisk: true, size: 5.286,
	date: "2026-09-03",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Science fiction"],
		tags: ["Histoire Riche", "Atmosphère", "Stratégie", "Science fiction", "Tour par tour", "Science", "Tactique", "Difficile", "Dungeon Crawler", "Robots", "Jeu de plateau"]
	}
}, {
	name: "Warpips",
	onDisk: true, size: 0.361,
	date: "2026-08-17",
	gog: {
		genres: ["Stratégie", "Temps réel", "Tactique"],
		tags: ["Stratégie", "Tactique", "Temps réel"]
	}
}, {
	name: "Warsow",
	onDisk: true, size: 0.929,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: [],
		tags: []
	}
}, {
	name: "Wavetale",
	onDisk: true, size: 2.440,
	gog: {
		genres: ["Action", "Aventure", "Exploration"],
		tags: ["Aventure", "Action", "Histoire Riche", "Exploration", "Protagoniste féminine", "Troisième personne", "Plateforme", "Relaxant", "Cartoonesque", "Nature"]
	}
}, {
	name: "Weakless",
	onDisk: true, size: 3.261,
	date: "2026-08-27",
	gog: {
		genres: ["Plateforme", "Aventure", "Réflexion"],
		tags: ["Indé", "Fantasy", "Histoire Riche", "Atmosphère", "Casse-tête", "Casual", "Familial", "Relaxant", "Émotionnel", "Court"]
	}
}, {
	name: "What Remains of Edith Finch",
	onDisk: true, size: 2.423,
	date: "2026-09-03",
	gog: {
		genres: ["FPP", "Aventure", "Narratif"],
		tags: ["Aventure", "Indé", "Histoire Riche", "Atmosphère", "Exploration", "Casse-tête", "Première personne", "Protagoniste féminine", "Sombre", "Superbe bande-son", "Horreur", "Mystère", "Roman graphique", "Narratif", "Horreur psychologique", "Simulation de marche", "Lovecraft", "Cozy", "Court"]
	}
}, {
	name: "While True: learn()",
	onDisk: true, size: 0.153,
	date: "2026-08-17",
	gog: {
		genres: ["Simulation","Réflexion","Programmation"],
		tags: ["Indé", "2D", "Science fiction", "Casse-tête", "Simulation", "Science", "Bac-à-sable", "Logique", "Construction", "Enquête", "Chats", "Éducation", "Sous terre", "Programmation"]
	}
}, {
	name: "Wildcat Gun Machine",
	onDisk: true, size: 0.728,
	date: "2026-08-17",
	gog: {
		genres: ["Action","Temps réel","Shoot'EmUp"],
		tags: ["Action", "Indé", "Temps réel", "Shoot'EmUp"]
	}
}, {
	name: "Wolfenstein: The New Order",
	onDisk: true, size: 44.860,
	date: "2026-09-04",
	gog: {
		genres: ["Tir","FPP","Science fiction"],
		tags: ["Science fiction","Classique", "Science", "Première personne", "Gore", "FPS", "Tir"]
	}
}, {
	name: "Wonder Boy: The Dragon's Trap",
	onDisk: true, size: 1.001,
	date: "2026-08-17",
	gog: {
		genres: ["Action","Aventure","Plateforme"],
		tags: ["Aventure", "Action", "Indé", "Fantasy", "2D", "Exploration", "Superbe bande-son", "Plateforme", "Difficile", "Familial", "Metroidvania", "Remake"]
	}
}, {
	name: "World of Goo",
	onDisk: true, size: 0.367,
	gog: {
		genres: ["Stratégie", "Construction", "Réflexion"],
		tags: ["Indé", "Histoire Riche", "Stratégie", "Atmosphère", "2D", "Classique", "Casse-tête", "Casual", "Superbe bande-son", "Amusant", "Difficile", "Familial", "Logique", "Construction", "Surréaliste", "Physique"]
	}
}, {
	name: "Worlds of Ultima: The Savage Empire", collection: "Ultima",
	onDisk: true, size: 0.169,
	gog: {
		genres: ["Jeu de rôle", "Aventure", "Fantasy"],
		tags: ["Aventure", "Fantasy", "Jeu de rôle", "Classique"]
	}
}, {
	name: "XCOM: Chimera Squad",
	onDisk: true, size: 15.570,
	date : "2026-08-27",
	gog: {
		genres: ["Stratégie", "Tour par tour", "Science fiction"],
		tags: ["Stratégie", "Science fiction", "Tour par tour", "Science"]
	}
}, {
	name: "Yes, Your Grace",
	onDisk: true, size: 0.371,
	sources: ["GP"],
	date : "2026-04-14",
	gog: {
		genres: ["Stratégie", "Simulation", "Gestion"],
		tags: ["Aventure", "Fantasy", "Stratégie", "Jeu de rôle", "Casse-tête", "Simulation", "Superbe bande-son", "Graphismes Pixel", "Choix multiples", "Gestion", "Point & Click", "Historique", "Gestion des resources", "Fins multiples", "Guerre", "Médieval", "Gestion"]
	}
}, {
	name: "Zoria: Age of Shattering",
	onDisk: true, size: 12.782,
	date : "2026-08-27",
	gog: {
		genres: ["Jeu de rôle", "Tour par tour", "Fantasy"],
		tags: ["Fantasy", "Histoire Riche", "Atmosphère", "Jeu de rôle", "Exploration", "Tour par tour", "Tactique", "Construction de base", "Dungeon Crawler", "cRPG"]
	}
}].map(json => new Game(json)).sort((a,b)=>a.simplifiedname.localeCompare(b.simplifiedname));

