const exemplePersonne1 = {
    prenom: "Toto",
    nom: "Tutu",
    age: 2,
};

const exemplePersonne2 = {
    prenom: "Toto",
    nom: "Tutu",
    age: 4,
};

const exemplePersonne3 = {
    prenom: "Toto",
    nom: "Tutu",
    age: 6,
};

const exemplePersonne4 = {
    prenom: "Toto",
    nom: "Tutu",
    age: 8,
};

function getMoyenneAge(tabPersonnes = []) {
    let num = 0;
    for (let i = 0; i < tabPersonnes.length; i++) {
        num += tabPersonnes[i].age;
    }
    return tabPersonnes.length == 0 ? 0 : Math.floor(num / tabPersonnes.length);
}

console.log(
    getMoyenneAge([
        exemplePersonne1,
        exemplePersonne2,
        exemplePersonne4,
        exemplePersonne3,
    ]),
    getMoyenneAge([
        { prenom: "Alice", nom: "Martin", age: 30 },
        { prenom: "Bob", nom: "Dupont", age: 25 },
    ]),
    getMoyenneAge([{ prenom: "Luc", nom: "Blanc", age: 40 }]),
    getMoyenneAge([]),
);

// Exemples attendus :
// getMoyenneAge([{ prenom: "Alice", nom: "Martin", age: 30 }, { prenom: "Bob", nom: "Dupont", age: 25 }])
// → 27
// getMoyenneAge([{ prenom: "Luc", nom: "Blanc", age: 40 }])
// → 40
// getMoyenneAge([])
// → 0
