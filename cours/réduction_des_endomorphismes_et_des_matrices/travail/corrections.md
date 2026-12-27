# Corrections

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R31 | corps/I.tex | L15 p.8 | première ligne des deux matrices par blocs laissée vide hors de la diagonale (donc nulle) | mettre des coefficients quelconques (croix) sur la première ligne à droite de λ1 dans la première matrice, et sur les deux premières lignes à droite du bloc diagonal dans la seconde | seule la stabilité de la droite est supposée, donc u(e_j) peut avoir une composante sur e_1 |
| 2 | R123 | preuves/III.tex | L24 p.7 | A = (matrice de la forme de A - λI_n) | A - λI_n = (matrice) | la phrase annonce la forme de A - λI_n |
| 3 | R124 | exemples/III.tex | L21 p.2 | ensemble des solutions formé des colonnes (t, t) à deux lignes | colonnes (t, t, t) | le système a trois inconnues et X_3 = (1, 1, 1) |
| 4 | R144 | preuves/IV.tex | L18 p.10 | +Σ (-1)^{i+n} a_{i,n} Δ_{i,n} | -Σ (-1)^{i+n} a_{i,n} Δ_{i,n} | les coefficients de la dernière colonne sont -a_{i,n} |
| 5 | R165 | preuves/IV.tex | L24 p.12 | α = a_0 + a_1λ + … + a_2 λ^{n-2} + a_{n-1}λ^{n-1} - λ^n | a_{n-2} λ^{n-2} | indice du terme de degré n-2 |
| 6 | R199 | exemples/V.tex | L18 p.22 | (3x+2y-2z ; -x+2 ; x+y) | -x+z (écrit dans le cours) | le système résolu ensuite donne -x+z=y |
| 7 | R199 | exemples/V.tex | L18 p.22 | troisième déterminant commençant par x-2 et 2 | première ligne (X-1, -2, 2) (écrit dans le cours) | la ligne suivante factorise X-1 |
| 8 | R199 | exemples/V.tex | L18 p.22 | x+y-2=0 | x+y-z=0 (écrit dans le cours) | x+y=z dans le même système |
| 9 | R199 | exemples/V.tex | L18 p.22 | dim(Re(I_3-A)) | dim Ker(I_3-A) (écrit dans le cours) | théorème du rang appliqué juste après |
| 10 | R196 | preuves/V.tex | L18 p.11 | bloc X-λ sans identité | (X-λ)I_p (écrit dans le cours) | taille p du bloc, comme dans L22 |
| 11 | R204 | exemples/V.tex | L18 p.24 | vecteur propre (1/7) | (1,1,1) (écrit dans le cours) | somme des colonnes égale à (4,4,4) |
| 12 | R204 | exemples/V.tex | L18 p.24 | troisième ligne de u : -x+4y+2 | -x+4y+z (écrit dans le cours) | matrice A |
| 13 | R204 | exemples/V.tex | L18 p.24 | ligne 2 de -I_3-A : (-1, -5, -1) | (1, -5, -1) (écrit dans le cours) | système et relation 3C1+C2=2C3 |
| 14 | R204 | exemples/V.tex | L18 p.24 | 2x+2z=-2 | 2x+2z=-z (écrit dans le cours) | système suivant 2x+3z=0 |
| 15 | R204 | exemples/V.tex | L18 p.24 | ou (1I_3-A)X=0 | (-1I_3-A)X=0 (écrit dans le cours) | valeur propre -1 |
| 16 | R204 | exemples/V.tex | L18 p.24 | E_y(A) | E_-1(A) (écrit dans le cours) | valeur propre -1 |
| 17 | R204 | exemples/V.tex | L18 p.24 | dim E_-1(A) = -1 | 1 (écrit dans le cours) | rang 2 en dimension 3 |
| 18 | R214 | corps/VI.tex | L18 p.15 | les coefficients diagonaux (de A) sont les valeurs propres de A | les coefficients diagonaux de D sont les valeurs propres de A | version correcte de L20 p.5 déjà utilisée dans corps/VI.tex |
| 19 | R227 | preuves/VI.tex | L18 p.15 | \sum_{i=1}^{n}1=n | \sum_{i=1}^{p}1=n | p est le nombre de valeurs propres distinctes, recopié tel quel |
| 20 | R229 | preuves/VI.tex | L18 p.23 | B_G=(g_{m+1},…,g_m) | (g_{r+1},…,g_n) avec r = dim F | version correcte déjà écrite (dim G = n - r) |
| 21 | R252 | exemples/VI.tex | L21 p.12 | ensemble des solutions et X_2 à deux composantes : (0,t) | (0,t,t) | X_2=(0,1,1) donné par la même source, version correcte écrite |
| 22 | R255 | exemples/VI.tex | L27 p.3 | x+4y+z=0 | x-4y+z=0 | deuxième équation de AX=-X, recopiée telle quelle |
| 23 | R256 | exemples/VI.tex | L18 p.25 | dim E_2(A)=dim E_2(A)=dim E_4(A)=1 | dim E_{-2}(A)=dim E_2(A)=dim E_4(A)=1 | recopié tel quel |
| 24 | R257 | exemples/VI.tex | L22 p.16 | E_1 = {(x,-x+y)} et E_2 = {(0,0_z)} à deux composantes | (x,y,-x+y) et (0,0,z) | versions correctes écrites, d'après x-y+z=0 et X_3=(0,0,1) de la même source |
| 25 | R292 | methodes/VII.tex | L19 p.10 | u vaut alors lambda id_F | u vaut alors lambda id_E | l'espace est E |
| 26 | R296 | exemples/VII.tex | L18 p.25 | T = P^-1 A P = 1/4 (...) | facteur 1 au lieu de 1/4 | det P = 1 |
| 27 | R330 | exemples/VIII.tex | L27 p.7 | y^2 = 2 | t^2 = 2 | la ligne suivante donne t = ±√2 |
| 28 | R339 | preuves/VIII.tex | L19 p.14 | λ_1,…,λ_n ∈ K | λ_1,…,λ_p ∈ K | la matrice est de taille p |
| 29 | R346 | corps/VIII.tex | L19 p.16 | X = (y, y', …, y^{(n-1)}) | X = (x, x', …, x^{(n-1)}) | l'inconnue de l'équation est x |
| 27 | R351 | exemples/II.tex | L25 p.15 | k e^{x/x} | k e^{x/λ} | solution de f = λf' |
| 28 | R353 | exemples/III.tex | L25 p.16 | e_{2p-i} | e_{2p+1-i} | la dernière colonne est la colonne 2p |

## Signalées non corrigées

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
