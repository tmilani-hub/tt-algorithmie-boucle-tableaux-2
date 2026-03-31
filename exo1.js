function sommeTableau(tabNum = [Number]) {
	let num = 0;
	for (let i = 0; i < tabNum.length; i++) {
		num += tabNum[i];
	}
	return num;
}

// Exemples attendus :
// sommeTableau([1, 2, 3, 4])  → 10
// sommeTableau([10, -5, 3])   → 8
// sommeTableau([])            → 0
console.log(
	sommeTableau([1, 2, 3, 4]),
	sommeTableau([10, -5, 3]),
	sommeTableau([]),
);
