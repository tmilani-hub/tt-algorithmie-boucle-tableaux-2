function listerLesPrenoms(tabPersonnes = [Object]) {
	for (let i = 0; i < tabPersonnes.length; i++) {
		console.log(tabPersonnes[i].prenom);
	}
}

// Exemple attendu avec le tableau :
// [{ prenom: "Alice", nom: "Martin", age: 30 }, { prenom: "Bob", nom: "Dupont", age: 25 }]
// → Affiche dans la console : "Alice" puis "Bob"

const exemplePersonne1 = {
	prenom: "Toto",
	nom: "Tutu",
	age: 99,
};

const exemplePersonne2 = {
	prenom: "plop",
	nom: "tlut",
	age: 26,
};

const exemplePersonne3 = {
	prenom: "kok",
	nom: "oko",
	age: 15,
};

const exemplePersonne4 = {
	prenom: "humm",
	nom: "mmuh",
	age: 43,
};

listerLesPrenoms([
	exemplePersonne1,
	exemplePersonne2,
	exemplePersonne3,
	exemplePersonne4,
]);
