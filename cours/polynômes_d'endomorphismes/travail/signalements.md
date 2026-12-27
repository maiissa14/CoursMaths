# Signalements : polynômes_d'endomorphismes

## I

COMPLETE | R8 | preuves/I.tex | L16 p.2 | calcul du produit avec pointillés | terme général de degré k
COMPLETE | R11 | preuves/I.tex | L16 p.2 | aucune justification | puissances d'une matrice diagonale puis combinaison linéaire
COMPLETE | R12 | preuves/I.tex | L16 p.3 | « Montrer que » sans preuve | produit de matrices triangulaires, puissances, combinaison linéaire
COMPLETE | R15 | preuves/I.tex | L17 p.2 | exercice sans corrigé | preuve par R13 et R11
COMPLETE | R18 | preuves/I.tex | L25 p.4 | aucune justification | stabilité par composition et combinaison linéaire
COMPLETE | R25 | preuves/I.tex | L25 p.4 | aucune preuve | les deux sens avec D = Ke
COMPLETE | R26 | corps/I.tex | L25 p.4 | hypothèse x non nul oubliée | ajout de « x est non nul »
COMPLETE | R27 | preuves/I.tex | L16 p.4 | aucune preuve rédigée | équivalence par les coordonnées des images des vecteurs de la base de F
COMPLETE | R32 | preuves/I.tex | L25 p.3 | aucune preuve | factorisation par blocs, puis récurrence sur k
COMPLETE | R38 | preuves/I.tex | L17 p.2 | aucune preuve | P(u) et u commutent, puis R35
COMPLETE | R39 | preuves/I.tex | L17 p.2 | exercice sans corrigé | P(u) et Q(u) commutent, puis R35

## II

COMPLETE | R42 | preuves/II.tex | L17 p.3 | exercice sans corrigé (décision) | preuve par les sous-espaces Vect(e_1,…,e_k), cas inférieur par transposition
EVITEE | R49 | - | L17 p.3 | énoncé « unique polynôme unitaire qui divise tous les annulateurs » faux (1 convient) ; remplacé par la version de L16 p.9 (annulateur, unitaire, degré minimal)
COMPLETE | R49 | preuves/II.tex | L17 p.3 | unicité non démontrée | preuve de l'unicité par divisibilité et degré
COMPLETE | R51 | exemples/II.tex | L17 p.3 | aucun exemple (décision) | la dérivation sur K[X] n'a pas d'annulateur non nul
COMPLETE | R53 | exemples/II.tex | L16 p.9 | calcul de A^2 non écrit | A^2 = A
COMPLETE | R55 | preuves/II.tex | L17 p.4 | exercice sans corrigé (décision) | réponses et preuve par les diviseurs d'un annulateur
COMPLETE | R56 | preuves/II.tex | L16 p.11 | résultat affirmé sans preuve (décision) | preuve par le polynôme d'une matrice diagonale
COMPLETE | R58 | exemples/II.tex | L17 p.4 | exercice sans corrigé (décision) | calcul par blocs et ppcm
COMPLETE | R59 | preuves/II.tex | L17 p.4 | exercice sans corrigé (décision) | ppcm, par P(diag(B_i)) = diag(P(B_i))
COMPLETE | R62 | preuves/II.tex | L24 p.9 | récurrence « immédiate » et cas matriciel « similaire » | hérédité et cas matriciel écrits
COMPLETE | R75 | exemples/II.tex | L17 p.1 | formule de u^n non donnée (décision) | u^k = (3^k-2^k)u + (3×2^k-2×3^k)id_E, par récurrence

## III

COMPLETE | R84 | preuves/III.tex | L17 p.6 | détail de l'opération sur la première ligne du déterminant | calcul de la nouvelle ligne, développement, cas p = 1
COMPLETE | R92 | exemples/III.tex | L16 p.11 | calculs laissés au lecteur | puissances de chacune des trois matrices
COMPLETE | R95 | preuves/III.tex | L17 p.6 | preuve donnée seulement sur C | passage de K à C
ERREUR | R85 | preuves/III.tex | L24 p.35, L28 p.34 | ((u-λ_1 id_E)∘…∘(u-λ_n id_E))(u) = 0 | (u-λ_1 id_E)∘…∘(u-λ_n id_E) = 0 | la composée est déjà un endomorphisme, elle s'applique à x et non à u
COQUILLE | R83 | preuves/III.tex | L17 p.6 | χ_u = P × χ_{u_F} · χ_u(u) = … | χ_u = P × χ_{u_F}. Alors χ_u(u) = …

## IV

COMPLETE | R98 | preuves/IV.tex | L17 p.7 | inclusion de Ker P2(u) non écrite (cas de P1 seul) | calcul de (P1P2)(u)(x) pour x dans Ker P2(u)
COMPLETE | R99 | preuves/IV.tex | L17 p.7 | récurrence annoncée mais non rédigée | récurrence sur r, P_r premier avec P_1…P_(r-1)
COMPLETE | R102 | preuves/IV.tex | L17 p.7 | exercice 11 sans correction | preuve par Bézout avec Q_i produit des autres P_j
COMPLETE | R103 | corps/IV.tex | L22 p.12 | hypothèse P non nul oubliée pour la multiplicité | « On suppose P non nul »
COMPLETE | R107 | corps/IV.tex | L22 p.13 | « tous les polynômes sont scindés sur C » (faux pour le polynôme nul) | « tout polynôme non constant »
COMPLETE | R118 | exemples/IV.tex | L17 p.8 | exercice 13 sans correction | A^N = I_n et X^N-1 scindé à racines simples
COMPLETE | R122 | preuves/IV.tex | L24 p.25 | « le même raisonnement » avec la transposée, non détaillé | B^T matrice d'un endomorphisme induit sur les n-p derniers vecteurs

## V

COMPLETE | R125 | preuves/V.tex | L24 p.30 | aucune démonstration écrite du corollaire | les deux sens par R124 et R86
COMPLETE | R131 | preuves/V.tex | L17 p.11 | démonstration | les puissances de u - λ id commutent avec v, puis R35
COMPLETE | R135 | preuves/V.tex | L17 p.10 | exercice 15 sans corrigé | les deux sens par R110, R134 et R128
COMPLETE | R141 | preuves/V.tex | L17 p.12 | démonstration | stabilité par combinaison linéaire et composition, K[u] inclus par R9
COMPLETE | R143 | preuves/V.tex | L17 p.12 | exercice 17 sans corrigé | égalité des dimensions par R142, R71, R110 et R61
COMPLETE | R144 | exemples/V.tex | L17 p.12 | début de l'exemple absent | V commute avec U, donc forme diagonale par blocs
COMPLETE | R144 | exemples/V.tex | L17 p.12 | cas λ non nul montré seulement pour I_2 | matrices Diag(μ R_θ, μ I_(n-2))
COMPLETE | R144 | exemples/V.tex | L17 p.12 | question « et pour λ = 0 » sans réponse | matrices de carré nul, infinité pour n ≥ 2
COMPLETE | R146 | preuves/V.tex | L17 p.13 | co-diagonalisation de d et d' affirmée sans preuve | base commune de vecteurs propres par R36 et R120
COMPLETE | R148 | corps/V.tex | L17 p.13 | hypothèse sur le corps pour l'exponentielle | K = R ou C
COMPLETE | R148 | preuves/V.tex | L17 p.13 | somme finie et expression de exp(d) non justifiées | n^(dim E) = 0 et exp(d)(x) = e^(λ_i) x sur F_i
ERREUR | R149 | corps/V.tex | L17 p.13 | premier bloc de Mat(u) avec ε_(i,1) | ε_(1,1) | la liste des ε commence à ε_(1,1)
ILLISIBLE | R137 | - | L17 p.10 | blocs T_i mal transcrits, écrits triangulaires supérieurs à diagonale λ_i d'après le texte
ILLISIBLE | R145 | - | L17 p.12 | blocs T_i mal transcrits, écrits triangulaires supérieurs à diagonale λ_i d'après le texte

## lecteur

ERREUR | R85 | - | L24 p.35, L28 p.34 | ((u-λ_1 id_E)∘…∘(u-λ_n id_E))(u) = 0 | (u-λ_1 id_E)∘…∘(u-λ_n id_E) = 0 | la composée est déjà un endomorphisme, elle s'applique à x et non à u
ERREUR | R149 | - | L17 p.13 | premier bloc de Mat(u) avec ε_(i,1) | ε_(1,1) | la liste des ε commence à ε_(1,1)
ILLISIBLE | L17 p.11 | page absente du chapitre : stabilité et codiagonalisation de deux endomorphismes qui commutent, début des racines carrées de matrice
ECARTE | L24.1,L24.2,L24.3,L24.4,L28.1,L28.2,L28.3,L28.4 | spectre réel et complexe : sujet du cours de réduction
ECARTE | L24.25,L24.26,L28.25,L28.26 | trigonalisation pratique : sujet du cours de réduction
ECARTE | L24.50,L24.52,L24.53,L24.54,L28.50,L28.52,L28.53,L28.54 | polynôme caractéristique et critères de diagonalisation : sujet du cours de réduction
ECARTE | L22.1,L22.2,L22.9,L22.10 | critères de diagonalisation : sujet du cours de réduction
ECARTE | L25.27,L25.29,L25.30,L25.40,L25.41,L25.42,L25.43,L25.44 | éléments propres : sujet du cours de réduction
ECARTE | L25.45,L25.46,L25.48,L25.49,L25.50,L25.51,L25.52 | diagonalisation, trigonalisation et puissances par réduction : sujet du cours de réduction
ECARTE | L16.10,L16.11,L16.12,L16.14,L16.27,L16.28,L16.29,L16.40,L16.41,L16.42,L16.67 | exercice sans corrigé
ECARTE | L17.9,L17.29,L17.41,L17.55,L17.56,L17.62,L17.66,L17.89 | exercice sans corrigé
QUESTION | L25 | les pages 13 à 19 (éléments propres, diagonalisation, réduction pratique) sont écartées car elles relèvent du cours de réduction : y figurent-elles bien ?
