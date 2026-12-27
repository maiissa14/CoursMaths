# Signalements : réduction_des_endomorphismes_et_des_matrices

## I

COMPLETE | R4 | corps/I.tex | L15 p.4 | définitions de sous-espace stable et d'endomorphisme induit non énoncées | définition de la stabilité et de u_F avant la propriété
COMPLETE | R10 | preuves/I.tex | L15 p.4 | aucune justification | u envoie chaque générateur sur un générateur, puis linéarité
COMPLETE | R16 | preuves/I.tex | L22 p.5 | preuve absente | différence de deux décompositions, puis décomposition du vecteur nul pour la réciproque
COMPLETE | R17 | preuves/I.tex | L22 p.6 et L19 p.7 | preuve absente | famille génératrice et libre, puis réciproque par les coordonnées
COMPLETE | R20 | preuves/I.tex | L25 p.9 | preuve absente | formule de changement de base dans les deux sens
COMPLETE | R21 | preuves/I.tex | L25 p.9 | trois vérifications absentes | matrices I_n, P inverse et PQ
COMPLETE | R23 | preuves/I.tex | L25 p.9 | preuve absente | linéarité, produit, unité, application réciproque
COMPLETE | R26 | preuves/I.tex | L15 p.8 | égalité des traces de deux matrices semblables seulement rappelée | calcul par tr(MN)=tr(NM)
COMPLETE | R27 | preuves/I.tex | L15 p.8 | preuve de tr(AB)=tr(BA) absente | somme double échangée, puis passage aux endomorphismes
ERREUR | R31 | corps/I.tex | L15 p.8 | première ligne des deux matrices par blocs laissée vide hors de la diagonale (donc nulle) | mettre des coefficients quelconques (croix) sur la première ligne à droite de λ1 dans la première matrice, et sur les deux premières lignes à droite du bloc diagonal dans la seconde | seule la stabilité de la droite est supposée, donc u(e_j) peut avoir une composante sur e_1

## II

COMPLETE | R38 | preuves/II.tex | L23 p.2 | preuve absente (décision : à compléter) | λx=μx donne (λ-μ)x=0 avec x non nul
COMPLETE | R56 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | récurrence sur k pour u^k(x)=λ^k x
COMPLETE | R59 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | théorème du rang
COMPLETE | R65 | exemples/II.tex | L20 p.1 | exercice sans corrigé (décision : à compléter) | corrigé des deux questions
COMPLETE | R68 | preuves/II.tex | L18 p.19 | existence d'un vecteur non nul (décision : E non nul) | hypothèse E non nul ajoutée à l'énoncé et utilisée
COMPLETE | R69 | preuves/II.tex | L24 p.3 | preuve absente (décision : à compléter) | comparaison des coefficients de x, y et x+y, cas lié et libre
COMPLETE | R73 | preuves/II.tex | L18 p.20 | calcul arrêté à x=λ²x | conclusion λ=1 ou λ=-1
COMPLETE | R73 | preuves/II.tex | L18 p.20 | cas s=id et s=-id non traités (décision) | spectre réduit à {1} puis à {-1}
COMPLETE | R76 | exemples/II.tex | L22 p.2 | hypothèse oubliée : pour n=1 la valeur propre 1 n'existe pas | hypothèse n≥2
COMPLETE | R79 | exemples/II.tex | L20 p.2 | exercice sans corrigé (décision : à compléter) | Sp=N, E_k(u)=Vect(X^k)
COMPLETE | R89 | preuves/II.tex | L24 p.5 | preuve absente (décision : à compléter) | E_λ(u_F)=E_λ(u)∩F puis caractérisation des valeurs propres
COMPLETE | R96 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | regroupement par valeur propre et somme directe
EVITEE | R39 | - | L18 p.5 | « tout vecteur de Vect(x) est vecteur propre » est faux (C1) : seulement cité dans l'encadré Erreur à éviter
EVITEE | R45 | - | L18 p.6 | « or u = id_E ∈ L(E) » remplacé par u-λid_E endomorphisme (L19 p.2)
EVITEE | R46 | - | L18 p.6 | « = x·(αx+βx') » remplacé par λ(αx+βx') (décision)
EVITEE | R51 | - | L18 p.7 | « E_λ(u) = (0_E) » lu ≠ (décision)
EVITEE | R61 | - | L18 p.12 | « λid_E - u(x) = 0_E » écrit (λid_E-u)(x)=0_E
EVITEE | R70 | - | L18 p.19 | « λx = λx × λx » mal lu : écrit λx = λ×λx, comme le confirme la ligne suivante (λ-λ²)x=0
EVITEE | R70 | - | L18 p.19 | « E_0(p) = 0 » : écrit E_0(p)=G, donné juste avant dans la source
EVITEE | R73 | - | L18 p.20 | « E_1(s) = G » remplacé par E_-1(s)=G (L18 p.7)
EVITEE | R75 | - | L22 p.8 | « symétrie, f²=-f » : écrit « opposé d'un projecteur » (C2) ; ±X^a(X+1)^b devient X^a(X+1)^b (D1)
EVITEE | R77 | - | L18 p.20 | « E_λ(d) = 1 » écrit dim E_λ(d)=1
EVITEE | R77 | - | L19 p.3 | « Ker(φ-λid) » pour ψ non reproduit
EVITEE | R78 | - | L18 p.20 | « D(P) = P » écrit D(P)=P'
EVITEE | R78 | - | L18 p.21 | système « na_n=0, 2a_n=0 » mal lu : réécrit d'après la ligne précédente de la source (a_1=…=na_n=0)
EVITEE | R79 | - | L18 p.7 | formule φ(P)=XP ignorée (décision)
EVITEE | R85 | - | L18 p.8 | « A de taille (n-k)×k, bloc O_{n-k} » : écrit A de taille k×(n-k), bloc nul (n-k)×k en bas à gauche (décision)
EVITEE | R92 | - | L22 p.5 | « famille de n-1 vecteurs » (au lieu de r-1) non reproduit

## III

COMPLETE | R106 | preuves/III.tex | L26 l.73 | propriété sans démonstration (décision du tableau) | preuve par récurrence de A^kX = λ^kX avec X non nul
COMPLETE | R112 | preuves/III.tex | L24 p.8 | preuve en une phrase (même endomorphisme) | égalité des spectres et des dimensions par R109
COMPLETE | R118 | exemples/III.tex | L21 p.3 | absence d'autres valeurs propres annoncée pour plus tard | A - λI inversible si λ n'est aucun des λ_i
COMPLETE | R121 | preuves/III.tex | L19 p.4 | exercice sans corrigé (décision du tableau) | preuve par la transposée
COMPLETE | R123 | preuves/III.tex | L24 p.7 | matrice extraite indiquée sur la figure seulement | suppression de la première colonne et de la dernière ligne
COMPLETE | R124 | exemples/III.tex | L21 p.2 | calcul de AX_2 laissé au lecteur | calcul écrit
COMPLETE | R124 | exemples/III.tex | L21 p.2 | résolution du système non écrite | résolution écrite
COMPLETE | R124 | exemples/III.tex | L21 p.6 | déterminant remplacé par des pointillés | développement du déterminant
COMPLETE | R129 | preuves/III.tex | L24 p.9 | cas général du sous-corps non démontré | même argument de déterminant sur K' et K
COMPLETE | R134 | preuves/III.tex | L24 p.9 | preuve remplacée par « en adaptant la démonstration » | conjugaison de AX = λX
ERREUR | R123 | preuves/III.tex | L24 p.7 | A = (matrice de la forme de A - λI_n) | A - λI_n = (matrice) | la phrase annonce la forme de A - λI_n
ERREUR | R124 | exemples/III.tex | L21 p.2 | ensemble des solutions formé des colonnes (t, t) à deux lignes | colonnes (t, t, t) | le système a trois inconnues et X_3 = (1, 1, 1)

## lecteur

ECARTE | L15.8,L15.11,L15.33,L15.34,L15.39,L15.57,L15.59,L17.1,L17.2,L17.3,L17.4,L17.5,L17.7,L17.8,L17.22,L17.23,L19.80,L24.24,L24.55,L24.56,L24.141,L24.142,L24.143,L24.144,L24.145,L24.146,L24.148,L24.168,L24.169,L25.1,L25.2,L25.3,L25.4,L25.5,L25.6,L25.17,L25.18,L25.19,L25.31,L25.41,L25.42,L25.45,L25.47,L25.50,L25.51,L25.55,L25.62,L25.65,L25.70,L25.73,L25.80,L25.82,L25.83,L25.85,L27.10,L27.15,L27.18,L28.24,L28.55,L28.56,L28.141,L28.142,L28.143,L28.144,L28.145,L28.146,L28.148,L28.168,L28.169 | hors chapitre : polynômes d'endomorphismes (annulateurs, polynôme minimal, lemme des noyaux, Cayley-Hamilton, sous-espaces caractéristiques, Dunford), traités dans leur propre cours
ECARTE | L15.21,L18.1,L19.2,L19.68,L19.72,L21.11,L24.1,L28.1 | ornement ou portrait, voir figures.md
ECARTE | L17.13,L17.21,L19.56,L19.99,L19.111,L19.117,L20.30,L20.37,L20.43,L20.57,L21.10,L21.33,L21.41,L22.24,L22.40 | exercice sans corrigé
ECARTE | L18.2,L27.1 | texte de programme ou liste de thèmes, sans notion
ECARTE | L22.1 | rappel de la définition d'un endomorphisme, hors du chapitre
ECARTE | L27.21 | hors chapitre : polynômes annulateurs ; en plus la source se trompe de signe, avec A²+7A+10I=0 les valeurs propres sont -2 et -5
ERREUR | R200 | - | L18 p.23 | m(-1)=2 et m(1)=1 | m(1)=2 et m(-1)=1 | le polynôme trouvé juste avant est (X-1)²(X+1)
ERREUR | R316 | - | L18 p.26 | E_5 dirigé par (1,-2,1) et première ligne de P^-1 (2,-1,1)/2 | E_5 dirigé par (1,2,1) et première ligne (1,-1,1)/2 | A(1,2,1)=5(1,2,1), et la formule de A^n redonne A pour n=1
ERREUR | R319 | - | L18 p.27 | dernière matrice de T^n | coefficient (1,3) n(n+3)2^(n-3) et diagonale 2^n | la matrice juste avant est la bonne, vérifiée pour n=2 et n=3
ERREUR | R204 | - | L18 p.24 | -1 n'est pas valeur propre | -1 est valeur propre, E_-1 dirigé par (-3,-1,2) | A(-3,-1,2)=(3,1,-2)
ERREUR | R293 | - | L19 p.11 | valeur propre triple, diagonale λ1, λ2, λ2 | diagonale λ, λ, λ | la valeur propre est unique
ERREUR | R310 | - | L27 p.9 | det(P(I+N)P^-1) | det(P(I+T)P^-1) | N=PTP^-1 donc I+N=P(I+T)P^-1
CONTRADICTION | R39 | - | L18 p.5, L22 p.1 | tout vecteur de Vect(x) est propre, ou seulement les multiples non nuls | L22, le vecteur nul est dans Vect(x) et n'est pas propre
CONTRADICTION | R75 | - | L22 p.8, L23 p.5 | une symétrie vérifie f²=-f, ou s²=id | L23, l'exemple de L22 est gardé pour l'opposé d'un projecteur (id est une symétrie et id²=id)
CONTRADICTION | R104 | - | L18 p.12, L23 p.3 | E_λ(A) est l'ensemble des vecteurs propres, ou le noyau de A-λI | L23, le noyau contient aussi le vecteur nul
CONTRADICTION | R179 | - | L19 p.5, L20 p.3 | multiplicité p si P=(X-α)^p Q, avec ou sans Q(α) non nul | L20, avec Q(α) non nul et, pour les dérivées, P^(p)(α) non nul (X² s'écrit aussi (X-0)Q avec Q=X)
ILLISIBLE | L25 p.19 | début de l'exemple de trigonalisation (choix de u_1 et u_2, matrice T), reconstitué dans la décision
