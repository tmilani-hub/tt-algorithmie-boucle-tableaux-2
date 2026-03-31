function inverserTableau(tab = []) {
	let tab2 = [];
	for (let i = tab.length - 1; i >= 0; i--) {
		tab2.push(tab[i]);
	}
	return tab2;
}

// Exemples attendus :
// inverserTableau([1, 2, 3])         → [3, 2, 1]
// inverserTableau(["a", "b", "c"])   → ["c", "b", "a"]
// inverserTableau([42])              → [42]
console.log(
	inverserTableau([1, 2, 3]),
	inverserTableau(["a", "b", "c"]),
	inverserTableau([42]),
	inverserTableau(),
);
