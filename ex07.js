// ex07.js

function compterMots(chaine) {
	for (let i = 0; i < chaine.length; i++) {
		if (chaine.length === 0) {
			return 0;
		} else {
			let mots = chaine.split(" ");
			return mots.length;
		}
	}
}

console.log(compterMots("bonjour")); // Résultat attendu: 1
console.log(compterMots("La vie est cool surtout quand on dev")); // Résultat attendu: 8
