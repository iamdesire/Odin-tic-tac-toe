

//Création de la table de jeu
const container = document.getElementById('container');

function createGameTab(){
        //Création du tableau de jeu
        //Un tableau qui est une matrice formée de trois ligne et trois colonnes

        for(let i=1; i<4; i++){
            for(let j=1; j<4; j++){
                const t = document.createElement('div');
                let concatIJ = "" + i + j;
                t.id = `e${concatIJ}`
                t.className = 'case'  // A verifier
                container.appendChild(t);
            }
        }
    }

createGameTab()


