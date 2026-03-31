function fusionnerTableaux(tab1 = [], tab2 = []) {
	const tab0 = [];
	for (let i = 0; i < tab1.length; i++) {
		tab0.push(tab1[i]);
	}
	for (let i = 0; i < tab2.length; i++) {
		tab0.push(tab2[i]);
	}
	return tab0;
}

// Exemples attendus :
// fusionnerTableaux([1, 2], [3, 4])       → [1, 2, 3, 4]
// fusionnerTableaux(["a"], ["b", "c"])    → ["a", "b", "c"]
// fusionnerTableaux([], [1, 2])           → [1, 2]
console.log(
	fusionnerTableaux([1, 2], [3, 4]),
	fusionnerTableaux(["a"], ["b", "c"]),
	fusionnerTableaux([], [1, 2]),
);
