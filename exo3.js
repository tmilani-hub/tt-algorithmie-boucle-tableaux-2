function compterOccurrences(tab = [], valeur = Number) {
	let num = 0;
	for (let i = 0; i < tab.length; i++) {
		tab[i] == valeur ? num++ : num;
	}
	return num;
}

// Exemples attendus :
// compterOccurrences([1, 2, 3, 2, 2], 2)          → 3
// compterOccurrences(["chat", "chien", "chat"], "chat") → 2
// compterOccurrences([1, 2, 3], 5)                → 0
console.log(
	compterOccurrences([1, 2, 3, 2, 2], 2),
	compterOccurrences(["chat", "chien", "chat"], "chat"),
	compterOccurrences([1, 2, 3], 5),
	compterOccurrences(),
);
