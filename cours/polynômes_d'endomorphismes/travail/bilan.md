# Bilan : polynômes_d'endomorphismes

149 notions, dont 119 hors programme ; 0 figures.

## Questions pour toi

- L25 — les pages 13 à 19 (éléments propres, diagonalisation, réduction pratique) sont écartées car elles relèvent du cours de réduction : y figurent-elles bien ?

Contrôle réussi.

## Erreurs de maths corrigées : 2

- R85, L24 p.35, L28 p.34 : $\big((u-\lambda_1\mathrm{id}_E)\circ\cdots\circ(u-\lambda_n\mathrm{id}_E)\big)(u)=0$ → $(u-\lambda_1\mathrm{id}_E)\circ\cdots\circ(u-\lambda_n\mathrm{id}_E)=0$ (la composée est déjà l'endomorphisme $\chi_u(u)$, elle ne s'applique pas à $u$)
- R149, L17 p.13 : premier bloc de $\operatorname{Mat}(u)$ avec $\varepsilon_{i,1}$ → $\varepsilon_{1,1}$ (le premier bloc est associé à $i=1$, la liste commence à $\varepsilon_{1,1}$)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 1

- R83 — preuves/III.tex — L17 p.6 — χ_u = P × χ_{u_F} · χ_u(u) = … — χ_u = P × χ_{u_F}. Alors χ_u(u) = …

## Erreurs des sources absentes du cours : 1

- R49 — L17 p.3 — énoncé « unique polynôme unitaire qui divise tous les annulateurs » faux (1 convient) ; remplacé par la version de L16 p.9 (annulateur, unitaire, degré minimal)

## Contradictions entre sources : 0

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 42

- R8 — preuves/I.tex — L16 p.2 — calcul du produit avec pointillés — terme général de degré k
- R11 — preuves/I.tex — L16 p.2 — aucune justification — puissances d'une matrice diagonale puis combinaison linéaire
- R12 — preuves/I.tex — L16 p.3 — « Montrer que » sans preuve — produit de matrices triangulaires, puissances, combinaison linéaire
- R15 — preuves/I.tex — L17 p.2 — exercice sans corrigé — preuve par R13 et R11
- R18 — preuves/I.tex — L25 p.4 — aucune justification — stabilité par composition et combinaison linéaire
- R25 — preuves/I.tex — L25 p.4 — aucune preuve — les deux sens avec D = Ke
- R26 — corps/I.tex — L25 p.4 — hypothèse x non nul oubliée — ajout de « x est non nul »
- R27 — preuves/I.tex — L16 p.4 — aucune preuve rédigée — équivalence par les coordonnées des images des vecteurs de la base de F
- R32 — preuves/I.tex — L25 p.3 — aucune preuve — factorisation par blocs, puis récurrence sur k
- R38 — preuves/I.tex — L17 p.2 — aucune preuve — P(u) et u commutent, puis R35
- R39 — preuves/I.tex — L17 p.2 — exercice sans corrigé — P(u) et Q(u) commutent, puis R35
- R42 — preuves/II.tex — L17 p.3 — exercice sans corrigé (décision) — preuve par les sous-espaces Vect(e_1,…,e_k), cas inférieur par transposition
- R49 — preuves/II.tex — L17 p.3 — unicité non démontrée — preuve de l'unicité par divisibilité et degré
- R51 — exemples/II.tex — L17 p.3 — aucun exemple (décision) — la dérivation sur K[X] n'a pas d'annulateur non nul
- R53 — exemples/II.tex — L16 p.9 — calcul de A^2 non écrit — A^2 = A
- R55 — preuves/II.tex — L17 p.4 — exercice sans corrigé (décision) — réponses et preuve par les diviseurs d'un annulateur
- R56 — preuves/II.tex — L16 p.11 — résultat affirmé sans preuve (décision) — preuve par le polynôme d'une matrice diagonale
- R58 — exemples/II.tex — L17 p.4 — exercice sans corrigé (décision) — calcul par blocs et ppcm
- R59 — preuves/II.tex — L17 p.4 — exercice sans corrigé (décision) — ppcm, par P(diag(B_i)) = diag(P(B_i))
- R62 — preuves/II.tex — L24 p.9 — récurrence « immédiate » et cas matriciel « similaire » — hérédité et cas matriciel écrits
- R75 — exemples/II.tex — L17 p.1 — formule de u^n non donnée (décision) — u^k = (3^k-2^k)u + (3×2^k-2×3^k)id_E, par récurrence
- R84 — preuves/III.tex — L17 p.6 — détail de l'opération sur la première ligne du déterminant — calcul de la nouvelle ligne, développement, cas p = 1
- R92 — exemples/III.tex — L16 p.11 — calculs laissés au lecteur — puissances de chacune des trois matrices
- R95 — preuves/III.tex — L17 p.6 — preuve donnée seulement sur C — passage de K à C
- R98 — preuves/IV.tex — L17 p.7 — inclusion de Ker P2(u) non écrite (cas de P1 seul) — calcul de (P1P2)(u)(x) pour x dans Ker P2(u)
- R99 — preuves/IV.tex — L17 p.7 — récurrence annoncée mais non rédigée — récurrence sur r, P_r premier avec P_1…P_(r-1)
- R102 — preuves/IV.tex — L17 p.7 — exercice 11 sans correction — preuve par Bézout avec Q_i produit des autres P_j
- R103 — corps/IV.tex — L22 p.12 — hypothèse P non nul oubliée pour la multiplicité — « On suppose P non nul »
- R107 — corps/IV.tex — L22 p.13 — « tous les polynômes sont scindés sur C » (faux pour le polynôme nul) — « tout polynôme non constant »
- R118 — exemples/IV.tex — L17 p.8 — exercice 13 sans correction — A^N = I_n et X^N-1 scindé à racines simples
- R122 — preuves/IV.tex — L24 p.25 — « le même raisonnement » avec la transposée, non détaillé — B^T matrice d'un endomorphisme induit sur les n-p derniers vecteurs
- R125 — preuves/V.tex — L24 p.30 — aucune démonstration écrite du corollaire — les deux sens par R124 et R86
- R131 — preuves/V.tex — L17 p.11 — démonstration — les puissances de u - λ id commutent avec v, puis R35
- R135 — preuves/V.tex — L17 p.10 — exercice 15 sans corrigé — les deux sens par R110, R134 et R128
- R141 — preuves/V.tex — L17 p.12 — démonstration — stabilité par combinaison linéaire et composition, K[u] inclus par R9
- R143 — preuves/V.tex — L17 p.12 — exercice 17 sans corrigé — égalité des dimensions par R142, R71, R110 et R61
- R144 — exemples/V.tex — L17 p.12 — début de l'exemple absent — V commute avec U, donc forme diagonale par blocs
- R144 — exemples/V.tex — L17 p.12 — cas λ non nul montré seulement pour I_2 — matrices Diag(μ R_θ, μ I_(n-2))
- R144 — exemples/V.tex — L17 p.12 — question « et pour λ = 0 » sans réponse — matrices de carré nul, infinité pour n ≥ 2
- R146 — preuves/V.tex — L17 p.13 — co-diagonalisation de d et d' affirmée sans preuve — base commune de vecteurs propres par R36 et R120
- R148 — corps/V.tex — L17 p.13 — hypothèse sur le corps pour l'exponentielle — K = R ou C
- R148 — preuves/V.tex — L17 p.13 — somme finie et expression de exp(d) non justifiées — n^(dim E) = 0 et exp(d)(x) = e^(λ_i) x sur F_i

## Passages illisibles ou incomplets : 3

- R137 — L17 p.10 — blocs T_i mal transcrits, écrits triangulaires supérieurs à diagonale λ_i d'après le texte
- R145 — L17 p.12 — blocs T_i mal transcrits, écrits triangulaires supérieurs à diagonale λ_i d'après le texte
- L17 p.11 — page absente du chapitre : stabilité et codiagonalisation de deux endomorphismes qui commutent, début des racines carrées de matrice

## Exercices sans correction écartés : 8

- L24.1,L24.2,L24.3,L24.4,L28.1,L28.2,L28.3,L28.4 — spectre réel et complexe : sujet du cours de réduction
- L24.25,L24.26,L28.25,L28.26 — trigonalisation pratique : sujet du cours de réduction
- L24.50,L24.52,L24.53,L24.54,L28.50,L28.52,L28.53,L28.54 — polynôme caractéristique et critères de diagonalisation : sujet du cours de réduction
- L22.1,L22.2,L22.9,L22.10 — critères de diagonalisation : sujet du cours de réduction
- L25.27,L25.29,L25.30,L25.40,L25.41,L25.42,L25.43,L25.44 — éléments propres : sujet du cours de réduction
- L25.45,L25.46,L25.48,L25.49,L25.50,L25.51,L25.52 — diagonalisation, trigonalisation et puissances par réduction : sujet du cours de réduction
- L16.10,L16.11,L16.12,L16.14,L16.27,L16.28,L16.29,L16.40,L16.41,L16.42,L16.67 — exercice sans corrigé
- L17.9,L17.29,L17.41,L17.55,L17.56,L17.62,L17.66,L17.89 — exercice sans corrigé

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 1

- reduction2-p6-1.jpg : flèche d'implication

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/Nouveaux cours/polynômes_d'endomorphismes.pdf
