# Dossier de la partie II

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
  A. Valeurs propres, vecteurs propres, sous-espaces propres
    1. Valeur propre, vecteur propre, spectre
    2. Droites stables
    3. Sous-espaces propres
  B. Reconnaître une valeur propre
    1. En dimension quelconque
    2. En dimension finie
    3. Méthodes
  C. Exemples de référence
    1. Homothéties, projecteurs, symétries
    2. Dérivation, suites et polynômes
  D. Propriétés des sous-espaces propres
    1. Stabilité, commutation et endomorphisme induit
    2. Somme directe des sous-espaces propres
    3. Liberté des familles de vecteurs propres
    4. Nombre de valeurs propres en dimension finie
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
V. Multiplicité d'une valeur propre
VI. Diagonalisation
VII. Trigonalisation et endomorphismes nilpotents
VIII. Applications de la réduction

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base | $\mathbb{K}$ | K, IK |
| global | endomorphisme étudié | $u$ | f, φ, D selon l'exemple |
| global | second endomorphisme | $v$ | g, ν |
| global | dimension de l'espace | $n$ | - |
| global | valeur propre | $\lambda$ | μ pour une seconde |
| global | sous-espace propre de u | $E_{\lambda}(u)$ | E_λ, SEP(A,λ), V_λ |
| global | spectre | $\operatorname{Sp}(u)$ | sp(u) |
| global | spectre réel et complexe | $\operatorname{Sp}_{\mathbb{R}}(A)$, $\operatorname{Sp}_{\mathbb{C}}(A)$ | sp_K |
| global | polynôme caractéristique | $\chi_u$, $\chi_A$ | χ_f, det(A-XI) |
| global | ordre de multiplicité | $m(\lambda)$ | m_λ(u), m_λ, n_i |
| global | endomorphisme induit sur un sous-espace stable | $u_F$ | u restreint à F, û |
| global | projecteur | $p$ | - |
| global | symétrie | $s$ | r |
| global | trace | $\operatorname{tr}$ | Tr |
| global | transposée | $A^{\mathsf T}$ | ᵗA |
| global | matrice de passage | $P$ | - |
| global | matrice diagonale semblable | $D$ | - |
| global | matrice triangulaire semblable | $T$ | - |
| global | matrice de u dans une base | $\operatorname{Mat}_{\mathcal{B}}(u)$ | Mat(u,B) |
| global | identité | $\operatorname{id}_E$ | Id_E |
| global | déterminant | $\det$ | Det |
| global | vecteur colonne | $X\in\mathcal M_{n,1}(\mathbb K)$ | X dans K^n |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | polynôme caractéristique | convention χ_A(X)=det(XI_n-A), celle du programme ; L21, L22 et L27 écrivent det(A-XI), donc multiplier leurs résultats par (-1)^n |
| D2 | toutes | polynômes d'endomorphismes | aucun polynôme annulateur, polynôme minimal, lemme des noyaux ni Cayley-Hamilton dans les énoncés ou les preuves : ils ont leur propre cours |
| D3 | toutes | corps | K est R ou C |
| D4 | toutes | lettres | l'endomorphisme s'appelle u, sauf nom propre d'un exemple ; f et g des sources deviennent u et v |
| D5 | II | sous-espace propre | E_λ(u)=Ker(u-λid) est défini pour tout scalaire λ, et s'appelle sous-espace propre quand λ est valeur propre |
| D6 | II, III | spectre | le spectre est l'ensemble des valeurs propres ; en dimension infinie, une remarque signale l'autre sens |
| C1 | II | R39 | seuls les multiples non nuls d'un vecteur propre sont des vecteurs propres |
| C2 | II | R75 | une symétrie vérifie s²=id ; l'endomorphisme f²=-f est l'opposé d'un projecteur |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| reduction-des-endomorphismes-et-matrices-1-p19-2.jpg | plan F, droite G=Ker p, x=x_F+x_G et ses deux composantes | R71 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L15:l144-289 | E est de dimension finie non nulle, K est R ou C |
| L17:l54-146 | E est de dimension finie, u est un endomorphisme de E |
| L18:l356-512 | E est de dimension finie n |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |
| L24:l210-243 | E est de dimension finie |
| L24:l648-1374 | E est de dimension finie n |
| L28:l183-216 | E est de dimension finie |
| L28:l621-1347 | E est de dimension finie n |
| L25:l93-223 | E est de dimension finie n |

## Énoncés des autres parties (pour les renvois)

R2 Blocs nuls et F inclus dans le noyau
R3 Blocs nuls et image incluse dans F
R4 Sous-espace stable, endomorphisme induit et bloc nul
R9 Endomorphismes qui commutent : noyau et image stables
R10 Vect des itérés de x stable par u
R16 Somme directe et unicité de la décomposition
R17 Base adaptée à une somme directe
R18 Somme directe et dimensions
R20 Matrices semblables et même endomorphisme
R21 La similitude est une relation d'équivalence
R22 Seule matrice semblable à λI
R23 Conjugaison par P, automorphisme d'algèbre
R27 Linéarité de la trace, tr(uv)=tr(vu)
R106 λ^k valeur propre de A^k
R108 Éléments propres de A et endomorphisme canoniquement associé
R109 Vecteur propre de u et vecteur propre de sa matrice
R110 Quatre formulations de valeur propre d'une matrice
R112 Matrices semblables : spectre et dimensions
R114 Valeur propre : inversibilité, rang, déterminant
R115 Dimension d'un sous-espace propre par le rang
R116 0 valeur propre et inversibilité
R119 Valeurs propres d'une matrice triangulaire
R120 Somme constante des coefficients de chaque ligne
R121 Somme constante des coefficients de chaque colonne
R129 Spectre et corps de base
R133 Éléments propres conjugués d'une matrice réelle
R136 Le déterminant de XI-A est un polynôme
R143 Degré, trace et déterminant dans le polynôme caractéristique
R145 Polynôme caractéristique en dimension 2
R147 Matrices semblables : même polynôme caractéristique
R148 Matrices semblables : mêmes valeurs propres, multiplicités,
R150 Polynôme caractéristique de la transposée
R151 Spectre de la transposée
R152 Polynômes caractéristiques de AB et BA
R153 Valeurs propres et racines du polynôme caractéristique
R155 Au plus n valeurs propres par le degré
R156 Au moins une valeur propre sur C
R158 Au moins une valeur propre réelle si n est impair
R162 Polynôme caractéristique d'une matrice triangulaire
R163 Polynôme caractéristique d'une matrice triangulaire par bloc
R164 Polynôme caractéristique d'une homothétie, d'un projecteur,
R165 Polynôme caractéristique d'une matrice compagnon
R167 Compagnon avec coefficients en dernière ligne
R169 Polynôme caractéristique d'un endomorphisme de rang 1
R170 Rang au plus r et facteur X^{n-r}
R182 Scindé et somme des multiplicités
R183 Polynômes scindés sur C et sur R
R185 Multiplicité par le plus grand exposant
R190 Polynôme caractéristique scindé avec ses multiplicités
R191 Nombre de valeurs propres comptées avec multiplicité
R192 Valeurs propres conjuguées de même multiplicité
R194 Polynôme caractéristique de l'endomorphisme induit
R195 Polynôme caractéristique et décomposition en sous-espaces st
R196 Dimension d'un sous-espace propre et multiplicité
R198 Valeur propre simple : dimension 1
R201 Trace et déterminant par les valeurs propres
R208 Diagonalisable et base de vecteurs propres
R212 A diagonalisable si et seulement si u diagonalisable
R213 Matrice et endomorphisme canoniquement associé
R214 Diagonale formée des valeurs propres avec multiplicité
R215 Colonnes de P et relation AP=PD
R217 Diagonalisable et somme directe des sous-espaces propres
R218 Diagonalisable et somme des dimensions
R219 Sous-espaces stables où u induit des homothéties
R221 Critère par le polynôme caractéristique
R223 Polynôme caractéristique non scindé
R224 Caractérisations d'une matrice diagonalisable
R225 n valeurs propres distinctes
R227 Polynôme caractéristique scindé à racines simples
R229 Homothétie, projecteur et symétrie diagonalisables
R230 Écriture u = somme des λ p_λ
R232 Unique valeur propre : diagonalisable seulement si homothéti
R234 Matrice de rang 1 et de trace non nulle
R236 Transposée d'une matrice diagonalisable
R237 Puissances et inverse d'une matrice diagonalisable
R239 Endomorphisme induit d'un diagonalisable
R241 Théorème spectral pour les matrices symétriques réelles
R242 Théorème spectral pour un endomorphisme symétrique
R247 Diagonalisabilité d'une matrice compagnon
R275 Suite croissante de sous-espaces stables
R276 Diagonale de T formée des valeurs propres
R278 A trigonalisable si et seulement si u trigonalisable
R279 Trigonalisable et endomorphisme canoniquement associé
R280 Trigonalisable si et seulement si χ est scindé
R281 Caractérisations d'une matrice trigonalisable
R283 Tout est trigonalisable sur C
R285 Endomorphisme induit d'un trigonalisable
R288 Trace des puissances
R303 Indice de nilpotence au plus dim E
R304 Indice de nilpotence maximal
R306 0 seule valeur propre d'un nilpotent
R307 Nilpotent et trigonalisable avec 0 seule valeur propre
R308 Conditions équivalentes de nilpotence
R312 Puissances d'une matrice diagonalisable
R320 Diagonalisation simultanée de deux endomorphismes
R321 Diagonalisation simultanée de p endomorphismes
R324 Le commutant est une sous-algèbre
R325 Commutant d'un endomorphisme diagonalisable
R328 Racines carrées si valeurs propres simples
R329 Équation V²=λI : infinité de solutions
R334 Forme des suites récurrentes linéaires d'ordre 2
R337 Suites récurrentes d'ordre p : espace de dimension p
R339 Base de solutions si p valeurs propres simples
R343 Solutions de X'=AX si A est diagonalisable
R346 Équation d'ordre n ramenée à un système
R348 Ordre 2, deux valeurs propres réelles
R349 Ordre 2, deux valeurs propres conjuguées
R350 Ordre 2, valeur propre double
R356 Matrice de rang 1 : M²=(tr M)M

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R32 | Deux transformations du plan et leurs axes invariants | exemple | L21:l12-32 | II.A.1 | garder L21 |
| R33 | Valeur propre d'un endomorphisme | définition | L15:l87-91,L18:l50-56,L19:l42-52,L20:l25-29,L22:l22-34,L23:l12-21,L24:l41-57,L25:l28,L26:l6-16,L28:l14-30 | II.A.1 | mixte |
| R34 | Vecteur propre d'un endomorphisme | définition | L15:l87-91,L18:l62-68,L19:l42-52,L20:l25-29,L22:l22-34,L23:l80-88,L24:l41-57,L25:l28,L26:l6-16,L28:l14-30 | II.A.1 | mixte |
| R35 | Un vecteur propre n'est jamais nul | remarque | L18:l70,L19:l56-58,L25:l36 | II.A.1 | mixte |
| R36 | Spectre d'un endomorphisme | définition | L15:l93,L18:l58,L19:l54,L20:l77-79,L22:l22-34,L23:l23,L24:l226-228,L25:l43,L26:l6-16,L28:l199-201 | II.A.1 | mixte |
| R37 | Éléments propres, équation aux éléments propres | remarque | L15:l106,L18:l74,L19:l42-52 | II.A.1 | mixte |
| R38 | Un vecteur propre n'a qu'une valeur propre | propriété | L23:l80-88,L24:l59-61,L28:l32-34 | II.A.1 | mixte, à compléter : preuve (λx=μx avec x non nul) |
| R39 | Multiples non nuls d'un vecteur propre | propriété | L18:l93-95,L22:l36 | II.A.1 | contradiction C1 |
| R40 | Spectre et valeurs spectrales en dimension infinie | mise en garde | L24:l233,L24:l235,L28:l206,L28:l208 | II.A.1 | mixte |
| R41 | Vecteur propre et droite stable | théorème + preuve | L18:l76-77,L18:l79-91,L19:l62,L20:l19-23,L23:l90,L24:l63,L25:l30,L28:l36 | II.A.2 | mixte |
| R42 | Droite stable et restriction homothétie | proposition | L25:l24-26,L25:l332-340 | II.A.2 | garder L25 |
| R43 | Sous-espace propre | définition | L15:l87-91,L18:l142-144,L19:l72-74,L20:l38-44,L22:l116-146,L23:l95-101,L24:l41-57,L25:l32-34,L26:l18,L28:l14-30 | II.A.3 | mixte |
| R44 | Sous-espace propre comme noyau | propriété + preuve | L18:l100-102,L18:l104-108,L23:l92 | II.A.3 | mixte |
| R45 | E_λ(u) est un sous-espace vectoriel | théorème + preuve | L18:l112-114,L18:l116-118,L19:l76 | II.A.3 | mixte |
| R46 | E_λ(u) sous-espace par combinaisons linéaires | preuve | L18:l122-138 | II.A.3 | autre preuve de R45, corriger la fin de l134 : λ(αx+βx') |
| R47 | E_λ(u) : vecteurs propres et vecteur nul | remarque | L18:l72,L18:l98,L18:l146,L22:l116-146,L23:l103,L24:l65,L28:l38 | II.A.3 | mixte |
| R48 | E_λ(u) réduit à zéro si λ n'est pas valeur propre | remarque | L19:l76,L24:l67,L28:l40 | II.A.3 | mixte |
| R49 | Sous-espaces propres pour 0, 1 et -1 | propriété | L15:l108,L18:l169-171,L20:l48 | II.A.3 | mixte |
| R50 | Un sous-espace propre est de dimension au moins 1 | propriété | L18:l213-227,L22:l148-152,L23:l103 | II.A.3 | mixte |
| R51 | Valeur propre et sous-espace propre non nul | propriété + preuve | L18:l149-151,L18:l153-167,L22:l116-146,L24:l67,L28:l40 | II.B.1 | garder L18, lire ≠ à la ligne l164 |
| R52 | Valeur propre et non-injectivité de u-λid | propriété + preuve | L18:l229-235,L18:l237-246,L19:l64-70,L20:l46,L23:l2-6,L24:l70,L28:l43 | II.B.1 | mixte |
| R53 | 0 valeur propre et injectivité | corollaire | L18:l250-264,L19:l64-70,L24:l70,L28:l43 | II.B.1 | mixte |
| R54 | Sous-espace propre et image de u | propriété | L24:l72-74,L28:l45-47 | II.B.1 | mixte |
| R55 | Éléments propres de u+μ id | propriété | L24:l76-82,L28:l49-55 | II.B.1 | mixte |
| R56 | λ^k valeur propre de u^k | propriété | L20:l31-35,L26:l20-24 | II.B.1 | mixte, à compléter : preuve par récurrence sur k |
| R57 | Valeur propre et bijectivité en dimension finie | propriété | L22:l426,L25:l38,L26:l30-44 | II.B.2 | mixte |
| R58 | 0 valeur propre et bijectivité en dimension finie | corollaire | L18:l266-272,L25:l41,L26:l46-48 | II.B.2 | mixte |
| R59 | Valeur propre et rang | propriété | L26:l30-44 | II.B.2 | garder L26, à compléter : preuve par le théorème du rang |
| R60 | Valeur propre et déterminant | propriété + preuve | L18:l356-362,L18:l364-372,L23:l25-27,L26:l30-44 | II.B.2 | mixte |
| R61 | Résumé des caractérisations d'une valeur propre | remarque | L18:l515-525,L19:l180-188 | II.B.2 | mixte |
| R62 | Trouver les valeurs propres par l'équation aux éléments propres | méthode | L23:l320-330,L24:l84,L28:l57,L25:l593-599 | II.B.3 | mixte |
| R63 | Justifier qu'un scalaire est valeur propre | méthode | L23:l438-444 | II.B.3 | garder L23 |
| R64 | Justifier qu'un vecteur est vecteur propre | méthode | L23:l458-466 | II.B.3 | garder L23 |
| R65 | Valeurs propres possibles si f²=3f-2id | exercice | L20:l31-35 | II.B.3 | garder L20, à compléter : corrigé (λ²x=3λx-2x avec x non nul, donc λ=1 ou λ=2) |
| R66 | Vérifier un vecteur propre | exemple | L23:l468-474 | II.B.3 | garder L23 |
| R67 | Paramètre pour que 2 soit valeur propre | exemple | L23:l446-456 | II.B.3 | garder L23 |
| R68 | Éléments propres d'une homothétie | propriété + preuve | L18:l173-179,L18:l181-187,L18:l1070-1100,L19:l78-80,L24:l86-90,L28:l59-63 | II.C.1 | mixte, à compléter : supposer E non nul |
| R69 | Tout vecteur est propre : homothétie | propriété | L24:l90,L28:l63 | II.C.1 | mixte, à compléter : preuve (comparer x, y et x+y) |
| R70 | Éléments propres d'un projecteur | propriété + preuve | L15:l159-165,L18:l60,L18:l173-179,L18:l189-195,L18:l1039-1044,l1048-1068,L18:l1102-1124,L19:l78-80,L22:l375,L25:l91 | II.C.1 | mixte, à compléter : cas p=0 et p=id |
| R71 | Projection sur F parallèlement à G | figure | L18:l1046 | II.C.1 | garder L18 |
| R72 | Valeurs propres d'un projecteur par l'image | preuve | L24:l94-102,L28:l67-75 | II.C.1 | autre preuve de R70 |
| R73 | Éléments propres d'une symétrie | propriété + preuve | L18:l173-179,L18:l189-191,l197-199,L18:l1127-1179,L19:l78-80,L25:l91 | II.C.1 | mixte, à compléter : cas s=id et s=-id |
| R74 | Symétrie écrite s=2p-id | preuve | L24:l104-108,L28:l77-81 | II.C.1 | autre preuve de R73 |
| R75 | Endomorphisme vérifiant f²=-f | exemple | L22:l439-449 | II.C.1 | contradiction C2 |
| R76 | Projection de R^n sur les n-1 premières coordonnées | exemple | L22:l81-91,L22:l203-217 | II.C.1 | garder L22 |
| R77 | Dérivation des fonctions de classe C infini | exemple | L18:l201-203,L18:l1181-1247,L19:l165-175,L22:l106-114,L24:l119-123,L28:l92-96 | II.C.2 | mixte |
| R78 | Dérivation des polynômes | exemple | L18:l205,l211,L18:l1249-1302,L19:l155-163,L22:l95-104 | II.C.2 | mixte |
| R79 | Endomorphisme P donne XP' sur K[X] | exemple | L18:l207-211,L20:l50 | II.C.2 | mixte, à compléter : corrigé (Sp = N, sous-espace propre de k dirigé par X^k), ignorer la formule l208 de L18 |
| R80 | Multiplication par X : aucune valeur propre | exemple | L24:l143-155,L28:l116-128 | II.C.2 | mixte |
| R81 | Décalage des suites et suites géométriques | exemple | L24:l125-141,L28:l98-114 | II.C.2 | mixte |
| R82 | Endomorphisme de R[X] par P(1) et P(-1) | exemple | L23:l332-383 | II.C.2 | garder L23 |
| R83 | Trois valeurs propres d'un endomorphisme de R³ | exemple | L22:l45-79,L22:l175-201 | II.C.2 | garder L22 |
| R84 | Sous-espace propre stable, homothétie induite | propriété + preuve | L18:l274-282,L18:l284-301,L22:l154-158,L26:l26 | II.D.1 | mixte |
| R85 | Matrice dans une base adaptée à E_λ(u) | remarque | L18:l303-305 | II.D.1 | garder L18, à compléter : A est de taille p×(n-p) et le bloc nul est en bas à gauche |
| R86 | Commutation et stabilité des sous-espaces propres | proposition + preuve | L17:l54-58,L17:l75-77,L19:l82-84,L19:l86-88,L19:l90,L24:l159-165,L25:l45,L28:l132-138 | II.D.1 | mixte |
| R87 | v(x) n'est pas toujours un vecteur propre | mise en garde | L19:l92 | II.D.1 | garder L19 |
| R88 | Commutation et sous-espace propre de dimension 1 | exemple | L23:l476-485 | II.D.1 | garder L23 |
| R89 | Éléments propres de l'endomorphisme induit | proposition | L24:l167-176,L24:l715-717,L25:l208-214,L28:l140-149,L28:l688-690 | II.D.1 | mixte, à compléter : preuve |
| R90 | Colonne d'un vecteur propre dans une base qui le contient | propriété | L26:l99-106 | II.D.1 | garder L26 |
| R91 | Deux sous-espaces propres en somme directe | proposition + preuve | L19:l94-98,L19:l100-102,L22:l373 | II.D.2 | mixte |
| R92 | Somme directe des sous-espaces propres | théorème + preuve | L15:l185-187,L18:l307-310,L18:l316-346,L18:l348,L19:l104-109,L19:l111-135,L20:l52-54,L22:l160-162,L22:l219-266,L23:l107,L24:l178-182,L25:l47-49,L26:l28,L28:l151-155 | II.D.2 | mixte |
| R93 | Somme directe déduite de la liberté | preuve | L15:l198 | II.D.2 | autre preuve de R92 |
| R94 | Vecteurs propres de valeurs propres distinctes : famille libre | corollaire + preuve | L15:l185-187,L18:l350-353,L19:l137-139,L19:l141-143,L20:l56-58,L21:l160-164,L22:l165-169,L23:l105,L24:l188-192,L24:l194-196,L25:l47-49,L28:l161-165,L28:l167-169 | II.D.3 | mixte |
| R95 | Liberté par récurrence directe | preuve | L15:l189-195,L21:l166-226 | II.D.3 | autre preuve de R94 |
| R96 | Réunion de familles libres de vecteurs propres | propriété | L26:l28 | II.D.3 | garder L26, à compléter : preuve par la somme directe |
| R97 | Liberté des fonctions exponentielles | exemple | L19:l177,L20:l60-62,L24:l200-202,L28:l173-175 | II.D.3 | mixte |
| R98 | Liberté des suites géométriques | exemple | L24:l204,L28:l177 | II.D.3 | mixte |
| R99 | Au plus dim E valeurs propres | corollaire + preuve | L15:l181-183,l187,L18:l354,L19:l145-147,L19:l149-151,L22:l171,L24:l239-241,L24:l243,L24:l271-275,L28:l212-214,L28:l216,L28:l244-248 | II.D.4 | mixte |
| R100 | Somme des dimensions des sous-espaces propres | corollaire + preuve | L24:l208-216,L24:l218-222,L24:l1010,L28:l181-189,L28:l191-195,L28:l983 | II.D.4 | mixte |
| R101 | Infinité de valeurs propres en dimension infinie | remarque | L19:l153 | II.D.4 | garder L19 |
| R351 | Endomorphisme intégrale : aucune valeur propre | exemple | L25:l560-576 | II.C.2 | garder L25, lire k e^(x/λ) à la ligne l572 |

# Extraits des sources

## L15 p. 8, lignes 79-116
$\operatorname{Mat}_{\mathcal{B}}(u) = \left( \begin{array}{cccc} & \vdots & & \vdots \\ & \times & \cdots & \times \end{array} \right).$ Et si la droite $\operatorname{Vect}(e_2)$ est elle aussi stable par $u$ avec $u(e_2) = \lambda_2 e_2$, alors $\operatorname{Mat}_{\mathcal{B}}(u) = \left( \begin{array}{ccccc} \lambda_1 & & & \\ & \lambda_2 & & \\ & & \times & \cdots & \times \\ & & \vdots & & \vdots \\ & & \times & \cdots & \times \end{array} \right)$.

Parfois, on peut mener ce raisonnement jusqu'au bout. Si la droite $\mathrm{Vect}(e_i)$ est stable par $u$ avec $u(e_i) = \lambda_i e_i$ pour tout $i \in [[1, n]]$, alors $\mathrm{Mat}_{\mathscr{B}}(u) = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$ et on dit que $u$ est diagonalisable, mais tous les endomorphismes ne le sont pas.

### 3.1 ÉLÉMENTS PROPRES D'UN ENDOMORPHISME OU D'UNE MATRICE CARRÉE

Définition (Valeurs propres, vecteurs propres, sous-espaces propres)

- Cas des endomorphismes : Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$. On pose $E_{\lambda}(u) = \operatorname{Ker}(u - \lambda \operatorname{Id}_E) = \left\{x \in E \mid u(x) = \lambda x\right\}$ pour tout $\lambda \in \mathbb{K}$.

On appelle valeur propre de $u$ tout scalaire $\lambda\in\mathbb{K}$ pour lequel $E_{\lambda}(u)\neq\{0_{E}\}$, i.e. pour lequel $u(x)=\lambda x$ pour un certain $x\in E$ NON NUL. Le cas échéant, $E_{\lambda}(u)$ est appelé le sous-espace propre de $u$ associé à $\lambda$ et tout élément NON NUL de $E_{\lambda}(u)$ est appelé un vecteur propre de $u$ (associé à $\lambda$ ).

Pour finir, l'ensemble des valeurs propres de u est appelé le spectre de u et noté $sp(u)$.

<!-- p. 9 -->
### Définition (Valeurs propres, vecteurs propres, sous-espaces propres)

- Cas des matrices carrées : Soit $A \in \mathcal{M}_n(\mathbb{K})$. On pose $E_{\lambda}(A) = \text{Ker}(A - \lambda I_n) = \{X \in \mathbb{K}^n \mid AX = \lambda X\}$ pour tout $\lambda \in \mathbb{K}$.

On appelle valeur propre de $A$ toute valeur propre de l'endomorphisme $\widehat{A}$ de $\mathbb{K}^n$ canoniquement associé à $A$, i.e. tout scalaire $\lambda \in \mathbb{K}$ pour lequel $E_{\lambda}(A) \neq \{0_{\mathbb{K}^n}\}$. Le cas échéant, $E_{\lambda}(A)$ est appelé le sous-espace propre de $A$ associé à $\lambda$ et tout élément NON NUL de $E_{\lambda}(A)$ est appelé un vecteur propre de $A$ (associé à $\lambda$).

En pratique, $\lambda$ est une valeur propre de $A$ si et seulement si $A - \lambda I_n$ n'est pas inversible.

Pour finir, le spectre de $\widehat{A}$ est aussi appelé le spectre de $A$ et noté $\text{sp}(A)$ (ou $\text{sp}_{\mathbb{K}}(A)$ si on souhaite préciser le corps de base).

Valeurs propres et sous-espaces propres (ou vecteurs propres) sont appelés les éléments propres de u.

En particulier, $\operatorname{Ker} u = E_0(u)$ et l'ensemble des points fixes de $u$ vaut $\operatorname{Ker}\left(u - \operatorname{Id}_E\right) = E_1(u)$.

Exemple La matrice $A=\begin{pmatrix}-1&3&3\\3&-1&-3\\-3&3&5\end{pmatrix}$ possède exactement deux valeurs propres, à savoir 2 et -1.

De plus: $\operatorname{Ker}(A - 2I_3) = \operatorname{Vect}\bigl((1,1,0),(1,0,1)\bigr)$ et $\operatorname{Ker}(A + I_3) = \operatorname{Vect}\bigl((1,-1,1)\bigr)$.

Démonstration Il s'agit seulement de résoudre pour tout $\lambda\in\mathbb{R}$ le système $AX=\lambda X$ d'inconnue $X\in\mathbb{R}^{3}$. On peut le faire matriciellement grâce à de simples opérations élémentaires sur les lignes. Fixons $\lambda\in\mathbb{R}$.

$$

## L15 p. 9, lignes 151-206
Démonstration

(i) Soient $\lambda \in \mathbb{K}$, $x \in E_{\lambda}(u)$ et $P = a_d X^d + \ldots + a_1 X + a_0 \in \mathbb{K}[X]$. La relation $u(x) = \lambda x$ en entraîne d'autres, par exemple $u^2(x) = u(\lambda x) = \lambda u(x) = \lambda^2 x$. Plus généralement, $u^k(x) = \lambda^k x$ pour tout $k \in \mathbb{N}$, donc: $P(u)(x) = (a_d u^d + \ldots + a_1 u + a_0 \mathrm{Id}_E)(x) = a_d u^d(x) + \ldots + a_1 u(x) + a_0 x = a_d \lambda^d x + \ldots + a_1 \lambda x + a_0 x = P(\lambda)x$.

<!-- p. 10 -->
(ii) Soient $\lambda \in \mathrm{sp}(u)$ et $P \in \mathbb{K}[X]$ un polynôme annulateur de $u$. Par définition de $\lambda$, nous pouvons nous donner un vecteur propre $x$ de $u$ associé à $\lambda$. Or $P(u)(x) = P(\lambda)x$ d'après (i), donc $P(\lambda)x = 0_E$ car $P$ annule $u$, et enfin $P(\lambda) = 0$ car $x \neq 0_E$ en tant que vecteur propre. Comme voulu, $\lambda$ est racine de $P$.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $p$ un projecteur de $E$. La relation $p^2 = p$ montre que le polynôme $X^2 - X = X(X - 1)$ annule $p$, donc $\mathrm{sp}(p) \subset \{0,1\}$. Cela dit, 0 et 1 sont-ils bel et bien valeurs propres de $p$ ? Ça dépend! Nous savons que $p$ est la projection sur $\operatorname{Im} p = E_1(p)$ parallèlement à $\operatorname{Ker} p = E_0(p)$.

— Si $p = 0_{\mathscr{L}(E)}$, i.e. si $E_{0}(p) = E$ et $E_{1}(p) = \{0_{E}\}$, alors $sp(p) = \{0\}$.

— Si $p = \operatorname{Id}_{E}$, i.e. si $E_{0}(p) = \left\{0_{E}\right\}$ et $E_{1}(p) = E$, alors $\operatorname{sp}(p) = \left\{1\right\}$.

— Dans toute autre situation, $sp(p) = \{0, 1\}$.

Example En posant $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ : $\mathrm{sp}_{\mathbb{C}}(A) = \{\pm i\}$ et $\mathrm{sp}_{\mathbb{R}}(A) = \emptyset$.

Démonstration Il n'est pas dur de vérifier que $A^2 = -I_2$, i.e. que le polynôme $X^2 + 1 = (X - \mathrm{i})(X + \mathrm{i})$ annule $A$. Il en découle que $\mathfrak{sp}_{\mathbb{C}}(A) \subset \{\pm \mathrm{i}\}$ et $\mathfrak{sp}_{\mathbb{R}}(A) = \emptyset$. Pour l'inclusion réciproque sur $\mathbb{C}$, observons simplement que $\mathrm{i} \in \mathfrak{sp}_{\mathbb{C}}(A)$ car $A\begin{pmatrix} 1 \\ -\mathrm{i} \end{pmatrix} = \begin{pmatrix} \mathrm{i} \\ 1 \end{pmatrix} = \mathrm{i}\begin{pmatrix} 1 \\ -\mathrm{i} \end{pmatrix}$, et de même, $-\mathrm{i} \in \mathfrak{sp}_{\mathbb{C}}(A)$ car $A\begin{pmatrix} 1 \\ \mathrm{i} \end{pmatrix} = \begin{pmatrix} -\mathrm{i} \\ 1 \end{pmatrix} = -\mathrm{i}\begin{pmatrix} 1 \\ \mathrm{i} \end{pmatrix}$.

Ainsi, une matrice peut ne pas posséder de valeur propre et il en va de même des endomorphismes, mais le théorème suivant montre que sur C, le spectre d'une matrice carrée ou d'un endomorphisme est toujours non vide.

Théorème (Non-vacuité du spectre sur $\mathbb{C}$ ) Soient $E$ un $\mathbb{C}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$. Alors $\mathrm{sp}(u) \neq \emptyset$.

On dispose bien sûr d'un résultat analogue sur les matrices carrées à coefficients dans $\mathbb{C}$.

Démonstration L'application $P \longmapsto P(u)$ est linéaire de $\mathbb{C}[X]$ dans $\mathcal{L}(E)$ et non injective car $\mathbb{C}[X]$ est de dimension infinie alors que $\mathcal{L}(E)$ est de dimension finie, donc son noyau contient un polynôme non nul $P$. En résumé, nous avons trouvé un polynôme annulateur non nul $P$ de $u$.

Non nul, $P$ est scindé sur $\mathbb{C}$ d'après le théorème de d'Alembert-Gauss et nous pouvons par conséquent l'écrire $P = a_{d}(X - \lambda_{1})\ldots (X - \lambda_{d})$ avec $a_{d}\in \mathbb{C}^{*}$ et $\lambda_1,\ldots ,\lambda_d\in \mathbb{C}$, et éventuellement $d = 0$. Évaluons maintenant en $u:\left(u - \lambda_1\mathrm{Id}_E\right)\ldots \left(u - \lambda_d\mathrm{Id}_E\right) = 0_{\mathscr{L}(E)}$. Or toute composée d'automorphismes est un automorphisme et $0_{\mathscr{L}(E)}$ n'en est pas un car $E\neq \{0_E\}$, donc non seulement $d\geqslant 1$, mais en plus, pour un certain $i\in [[1,d]]$, $u - \lambda_i\mathrm{Id}_E$ n'est pas un automorphisme de $E$. Cela dit, en dimension finie, un endomorphisme est bijectif si et seulement s'il est injectif, donc $u - \lambda_i\mathrm{Id}_E$ n'est pas injectif. Comme voulu, $E_{\lambda_i}(u)\neq \{0_E\}$ donc $\lambda_{i}\in \mathrm{sp}(u)$.

Théorème (Finitude du spectre et liberté des familles de vecteurs propres) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$.

- Le spectre de $u$ est fini de cardinal au plus $\dim E$.

- Les sous-espaces propres de $u$ sont en somme directe. De façon équivalente, toute famille de vecteurs propres de $u$ associée à des valeurs propres distinctes est libre.

On dispose bien sûr d'un résultat analogue sur les matrices carrées.

### Démonstration

- Montrons que toute famille de vecteurs propres de $u$ associée à des valeurs propres distinctes est libre par récurrence sur le cardinal de la famille.

Initialisation : Tout vecteur propre de u est non nul par définition, donc forme à lui seul une famille libre.

Hérédité : Soit $p \in \mathbb{N}^*$. Faisons l'hypothèse que toute famille de $p$ vecteurs propres de $u$ associée à des valeurs propres distinctes est libre. Soit $(x_1, \ldots, x_{p+1})$ une famille de vecteurs propres de $u$ associés à des valeurs propres distinctes $\lambda_1, \ldots, \lambda_{p+1}$. Montrons que $(x_1, \ldots, x_{p+1})$ est libre. Soient $\alpha_1, \ldots, \alpha_{p+1} \in \mathbb{K}$ des scalaires pour lesquels $\alpha_1 x_1 + \ldots + \alpha_{p+1} x_{p+1} = 0_E$. Composons par $u: \quad \alpha_1 \lambda_1 x_1 + \ldots + \alpha_{p+1} \lambda_{p+1} x_{p+1} = 0_E$, puis tuons par soustraction le vecteur $x_{p+1}: \quad \alpha_1 (\lambda_1 - \lambda_{p+1}) x_1 + \ldots + \alpha_p (\lambda_p - \lambda_{p+1}) x_p = 0_E$. La famille $(x_1, \ldots, x_p)$ étant libre par hypothèse de récurrence, $\alpha_i (\lambda_i - \lambda_{p+1}) = 0$ pour tout $i \in [[1, p]]$, donc $\alpha_1 = \ldots = \alpha_p = 0$ car $\lambda_1, \ldots, \lambda_{p+1}$ sont distincts. Pour finir, $\alpha_{p+1} = 0$ par non-nullité de $x_{p+1}$.

<!-- p. 11 -->
- À ce stade, le spectre de $u$ est fini, car $E$ est de dimension finie, donc toute famille libre de $E$ est finie. Notons $\lambda_1, \ldots, \lambda_p$ les valeurs propres distinctes de $u$ et montrons que $E_{\lambda_1}(u), \ldots, E_{\lambda_p}(u)$ sont en somme directe. Soient $x_1 \in E_{\lambda_1}(u), \ldots, x_p \in E_{\lambda_p}(u)$. Faisons l'hypothèse que $x_1 + \ldots + x_p = 0_E$ et montrons que $x_1 = \ldots = x_p = 0_E$. Or par l'absurde, si l'ensemble $I = \{i \in [[1,p]] | x_i \neq 0_E\}$ est non vide, la famille $(x_i)_{i \in I}$ est libre d'après le point précédent, mais également liée car $\sum_{i \in I} x_i = x_1 + \ldots + x_p = 0_E$ — contradiction. Comme voulu, $x_1 = \ldots = x_p = 0_E$.

### 3.2 ENDOMORPHISMES ET MATRICES CARRÉES DIAGONALISABLES

Définition-théorème (Endomorphisme/matrice carrée diagonalisable)

(i) Cas des endomorphismes : Soient E un K-espace vectoriel de dimension finie non nulle et  $u \in \mathcal{L}(E)$. On dit que u est diagonalisable si la matrice de u est diagonale dans une certaine base de E, i.e. si E possède une base constituée de vecteurs propres de u.

Concrètement, dire que  $\text{Mat}_{\mathcal{B}}(u) = \text{diag}(\lambda_1, \ldots, \lambda_n)$  dans une certaine base  $\mathcal{B} = (x_1, \ldots, x_n)$  de E avec  $\lambda_1, \ldots, \lambda_n \in K$, c'est dire que  $x_i$  est un vecteur propre de u associé à  $\lambda_i$  pour tout  $i \in [1, n]$. Le cas échéant,  $\text{sp}(u) = \{\lambda_1, \ldots, \lambda_n\}$.

## L17 p. 10, lignes 46-85
$$

- Chaque sous-espace $F_{i}$ est de dimension $m_{i} \geqslant 1$.

- Notons $u_i$ l'endomorphisme induit par $u$ sur $F_i$. $P_i = (X - \lambda_i)^{m_i}$ annule $u_i$. Comme $\lambda_i$ est la seule racine de $P_i$, c'est l'unique valeur propre de $u_i$.

- Il suffit alors de poser $n_i = u_i - \lambda_i\mathrm{id}_{F_i}$ et de constater que $n_i$ est nilpotent. En effet, pour tout $x \in F_i$, $n_i^{m_i}(x) = (u - \lambda_i\mathrm{id}_E)^{m_i}(x) = 0_E$. Ainsi, $n_i^{m_i} = 0_{\mathcal{L}(F_i)}$.

### III | Autour de la commutativité de deux endomorphismes (HP)

Cette partie vise à présenter des situations classiques dans lesquelles la commutativité de deux endomorphismes intervient afin de ramener un problème global à des sous-problèmes plus simples à résoudre. Les résultats présentés sous forme de théorèmes constituent des exercices et applications courantes qu'il faut maîtriser mais il sera nécessaire de redémontrer ces résultats si on souhaite les utiliser.

Afin d'appliquer le principe bien connu diviser pour régner, commençons par prouver que si deux endomorphismes commutent, les sous-espaces propres et les sous-espaces caractéristiques de l'un sont stables par l'autre.

<!-- p. 11 -->
### Proposition 7.28

Soient $u, v \in \mathcal{L}(E)$ tels que $u \circ v = v \circ u$. Alors, $\operatorname{Ker}(P(u))$ et $\operatorname{Im}(P(u))$ sont stables par $v$ pour tout $P \in \mathbb{K}[X]$.

### Démonstration

Soit $P \in \mathbb{K}[X]$. Si $u \circ v = v \circ u$, alors $u^k \circ v = v \circ u^k$ pour tout $k \in \mathbb{N}$ et donc $P(u) \circ v = v \circ P(u)$. Ainsi,

$$
\forall x \in \operatorname{Ker} (P (u)), \quad P (u) (\nu (x)) = \nu (P (u) (x)) = \nu (0_{E}) = 0_{E}
$$

Ainsi, $\operatorname{Ker}(P(u))$ est stable par v. La démonstration est analogue pour $\operatorname{Im}(P(u))$.

Dès lors, si $u \circ v = v \circ u$, on peut considérer l'endomorphisme induit par v sur $E_{\lambda}(u)$ pour tout $\lambda \in \mathrm{Sp}(u)$.

N'oublions pas que parmi les endomorphismes qui commutent avec u, on rencontre tous les polynômes en u.

### A – Diagonalisation simultanée

### Proposition 7.29

Soient $u, v \in \mathcal{L}(E)$ tels que $u \circ v = v \circ u$. On suppose que $u$ et $v$ sont diagonalisables. Alors, il existe une base de diagonalisation commune à $u$ et $v$.

Autrement dit, si $A, B \in \mathcal{M}_n(\mathbb{K})$ sont diagonalisables et si $AB = BA$, alors il existe $P \in \mathrm{GL}_n(\mathbb{K})$ telle que les matrices $P^{-1}AP$ et $P^{-1}BP$ soient toutes deux diagonales.

## L18 p. 3, lignes 42-380
<table><tr><td colspan="2">a) Éléments propres d'un endomorphisme, d'une matrice carrée</td></tr><tr><td>Droite stable par un endomorphisme.Valeur propre, vecteur propre (non nul), sous-espace propre d'un endomorphisme en dimension quelconque.Spectre d'un endomorphisme en dimension finie.La somme d'une famille finie de sous-espaces propres d'un endomorphisme est directe.Valeur propre, vecteur propre, sous-espace propre et spectre d'une matrice carrée.</td><td>Équation aux éléments propres  $f(x) = \lambda x$ .Notation  $Sp(f)$ .Toute famille de vecteurs propres associés à des valeurs propres distinctes est libre.Équation aux éléments propres  $AX = \lambda X$ .Notation  $Sp(A)$ .</td></tr><tr><td colspan="2">b) Polynôme caractéristique</td></tr><tr><td>Pour  $A \in \mathcal{M}_{n}(K)$ , la fonction  $x \mapsto \det(xI_{n} - A)$  est polynomiale, unitaire, de degré  $n$ .Polynôme caractéristique d'une matrice carrée, d'un endomorphisme d'un espace vectoriel de dimension finie.Les valeurs propres d'un endomorphisme de dimension finie sont les racines de son polynôme caractéristique.Multiplicité d'une valeur propre. Majoration de la dimension d'un sous-espace propre par la multiplicité.</td><td>La démonstration n'est pas exigible pour  $n \geq 4$ .Notations  $\chi_{A}, \chi_{f}$ .Deux matrices semblables ont le même polynôme caractéristique, donc les mêmes valeurs propres avec mêmes multiplicités.</td></tr><tr><td colspan="2">c) Endomorphismes et matrices diagonalisables</td></tr><tr><td>Un endomorphisme d'un espace vectoriel de dimension finie est dit diagonalisable s'il existe une base dans laquelle sa matrice est diagonale.Une matrice carrée est dite diagonalisable si elle est semblable à une matrice diagonale.Un endomorphisme d'un espace vectoriel  $E$  de dimension finie est diagonalisable si et seulement si la somme de ses sous-espaces propres est égale à  $E$ , si et seulement si la somme des dimensions de ses sous-espaces vectoriels propres est égale à la dimension de  $E$ .Un endomorphisme est diagonalisable si et seulement si son polynôme caractéristique est scindé sur  $K$  et si pour</td><td>Interprétation : existence d'une base de vecteurs propres. Cas des projecteurs, des symétries.Interprétation en termes d'endomorphisme.Calcul des puissances d'une matrice diagonalisable.Dans la pratique des cas numériques, on se limite à  $n = 2$  ou  $n = 3$ .</td></tr><tr><td>toute valeur propre, la dimension du sous-espace propre associé est égale à sa multiplicité.Un endomorphisme d’un espace vectoriel de dimension n ayant n valeurs propres distinctes est diagonalisable.</td><td>Cas où  $\chi_f$  est scindé à racines simples.Traduction matricielle des résultats précédents relatifs aux endomorphismes.</td></tr><tr><td colspan="2">d) Endomorphismes et matrices trigonalisables</td></tr><tr><td>Un endomorphisme d’un espace vectoriel de dimension finie est dit trigonalisable s’il existe une base dans laquelle sa matrice est triangulaire.Une matrice carrée est dite trigonalisable si elle est semblable à une matrice triangulaire.Un endomorphisme est trigonalisable si et seulement si son polynôme caractéristique est scindé.Toute matrice de  $M_n(\mathbb{C})$  est trigonalisable.</td><td>La démonstration est hors programme.Traduction matricielle.Aucune technique de trigonalisation effective n’est au programme.Expressions du déterminant et de la trace d'un endomorphisme trigonalisable, d'une matrice trigonalisable en fonction de ses valeurs propres.</td></tr></table>

<!-- p. 4 -->
(programme) toute valeur propre, la dimension du sous-espace propre associé est égale à sa multiplicité. Un endomorphisme d'un espace vectoriel de dimension $n$ ayant $n$ valeurs propres distinctes est diagonalisable. Cas où $\chi_f$ est scindé à racines simples. Traduction matricielle.

(programme) Un endomorphisme d'un espace vectoriel de dimension finie est dit trigonalisable s'il existe une base dans laquelle sa matrice est triangulaire. Une matrice carrée est dite trigonalisable si elle est semblable à une matrice triangulaire. Un endomorphisme est trigonalisable si et seulement si son polynôme caractéristique est scindé (démonstration hors programme). Toute matrice de $\mathcal M_n(\mathbb C)$ est trigonalisable. Expressions du déterminant et de la trace en fonction des valeurs propres.

<!-- p. 5 -->
### 1. Éléments propres d'un endomorphisme 1. 1. Valeurs propres d'un endomorphisme

Soit E un K-espace vectoriel et u un endomorphisme de E.

- Un scalaire λ est une valeur propre de u s'il existe un vecteur non nul x de E tel que :

$u(x) = \lambda x$.

- L'ensemble des valeurs propres de l'endomorphisme u est appelé spectre de u et noté Sp(u).

Exemple 1.1.1 : Soit p un projecteur de E, sur F parallèlement à G avec $F \oplus G = E$. Déterminer les valeurs propres de p.

### 1. 2. Vecteurs propres d'un endomorphisme

Définition : Vecteur propre d'un endomorphisme

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit x un vecteur non nul de E. Le vecteur x est un vecteur propre de u s'il existe un scalaire λ de K tel que :

$u(x) = \lambda x$.

Remarque : Un vecteur propre ne peut pas être nul. Le vecteur nul n'est jamais un vecteur propre.

Remarque : L'ensemble des vecteurs propres associés à une valeur propre $\lambda$ se note aussi $\{x \in E / x \neq 0_E \text{ et } u(x) = \lambda x\}$.

Vocabulaire : L'équation $u(x) = \lambda x$ est appelée équation aux éléments propres.

Caractérisation des vecteurs propres par une droite stable
Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $x \in E$ et $x \neq 0$. x est un vecteur propre de u ssi Vect(x) est stable par u.

Démonstration à connaître par double implication

Soit  $x \in E$  et  $x \neq 0$.

⇒ Supposons que x est un vecteur propre de u. Alors  $\exists\lambda \in \mathbb{K}, u(x) = \lambda x$

Montrons que Vect(x) est stable par u, ie  $u(\text{Vect}(x)) \subset \text{Vect}(x)$

Soit  $y \in \text{Vect}(x)$. Montrons que  $u(y) \in \text{Vect}(x)$ $\Leftrightarrow$  donc  $\exists\alpha \in \mathbb{K}, y = \alpha x$. Alors  $u(y) = u(\alpha x) = \alpha u(x) = \alpha \lambda x$. Donc  $u(y) \in \text{Vect}(x)$ $\Longleftarrow$  Supposons que Vect(x) est stable par u, ie  $\forall y \in \text{Vect}(x), u(y) \in \text{Vect}(x)$

or  $x \in \text{Vect}(x)$. donc  $u(x) \in \text{Vect}(x)$

donc  $\exists\lambda \in K, u(x) = \lambda x$. donc x est un vecteur propre de u

### 1. 3. Sous-espaces vectoriels propres d'un endomorphisme

Soit $E$ un $\pmb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda \in \pmb{K}$. Supposons que $\lambda$ est une valeur propre de $u$. Alors il existe un vecteur $x$ de $E$, non nul, tel que $u(x) = \lambda x$. Si $x$ est un vecteur propre de $u$, alors tout vecteur de $\operatorname{Vect}(x)$ est un vecteur propre de $u$.

<!-- p. 6 -->
Notons $V_{\lambda}$, l'ensemble $V$ des vecteurs propres de $u$, associés à la valeur propre $\lambda$. L'ensemble $V_{\lambda}$ n'est pas un sous-espace vectoriel de $E$ car il ne contient pas le vecteur nul. En revanche, on peut démontrer que $E_{\lambda}(u) = V_{\lambda} \cup \{0_E\}$ est un sous-espace vectoriel de $E$. Notons que $E_{\lambda}(u) = \{x \in E / u(x) = \lambda x\}$.

### Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda \in \pmb{K}$. $E_{\lambda}(u) = \{x \in E / u(x) = \lambda x\} = \mathrm{Ker}(\lambda id_E - u) = \mathrm{Ker}(u - \lambda id_E)$.

Démonstration

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $\lambda \in K$.

$E_{\lambda}(u)=\{x\in E/u(x)=\lambda x\}=\{x\in E/u(x)-\lambda x=0_{E}\}$ $=\{x\in E/\lambda x-u(x)=0_{E}\}=\{x\in E/(u-\lambda id_{E})(x)=0_{E}\}$ $=\{x\in E/(\lambda id_{E}-u)(x)=0_{E}\}$ $=Ker(u-\lambda id_{E})=Ker(\lambda id_{E}-u)$

### Théorème

Soit $E$ un $\mathbf{K}$ -espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda \in \mathbf{K}$. L'ensemble $E_{\lambda}(u) = \{x \in E / u(x) = \lambda x\}$ est un sous-espace vectoriel de $E$.

Démonstration

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $\lambda \in K$. $E_{\lambda}(u) = \{x \in E / u(x) = \lambda x\} = Ker(u - \lambda id_E)$ or $u = id_E \in L(E)$ donc $E_{\lambda}$ est un sev de E

Remarque : Autre démonstration avec la caractérisation par stabilité par combinaisons linéaires. Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $\lambda \in K$.

$$
E_{\lambda} \subset E
$$

$0_{E}\in E_{\lambda}(u)$ .car $u(0_E) = 0_E = \lambda 0_E$ .donc. $E_{\lambda}(u)\neq \phi$

Soit $(x,x^{\prime})\in (E_{\lambda}(u))^{2}$ et $(\alpha ,\beta)\in \mathbb{K}^{2}$

Montrons que.... $\alpha x + .\beta x' \in E_{\lambda}(u)$.

on a: $u(\alpha x + \beta x') = \alpha u(x) + \beta u(x')$ car u est linéaire .... $= \alpha \cdot \lambda x + \beta \cdot \lambda x' = x \cdot (\alpha x + \beta x')$

Donc $E_{\lambda}(u)$ est stable par combinaison linéaire

Donc $E_{\lambda}(u)$ est un sev de E

### Définition : Sous-espace vectoriel propre d'un endomorphisme

Soit $E$ un $\pmb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda \in \pmb{K}$. Supposons que $\lambda$ est une valeur propre de $u$. La réunion de $\{0_E\}$ et de l'ensemble des vecteurs propres de l'endomorphisme $u$, associés à la valeur propre $\lambda$, est appelée sous-espace vectoriel propre de $u$ et noté parfois $E_{\lambda}(u)$. Autrement dit, $E_{\lambda}(u) = \{x \in E / u(x) = \lambda x\} = \operatorname{Ker}(\lambda id_{E} - u) = \operatorname{Ker}(u - \lambda id_{E})$.

J'insiste ! $E_{\lambda}(u)$ est donc formé de tous les vecteurs propres associés à la valeur propre $\lambda$, ainsi que du vecteur nul $0_{E}$.

<!-- p. 7 -->
Conséquence immédiate

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit  $\lambda \in K$.  $\lambda$  est valeur propre de u si et seulement si  $\text{Ker}(\lambda id_{E} - u) \neq \{0_{E}\}$.

### Démonstration

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $\lambda \in K$.

λ valeur propre de u ssi ∃x ∈ E, x ≠ 0, u(x) = λx

$$
\Longleftrightarrow \exists x \in E, x \neq 0, x \in E_{\lambda} (u) = \{y \in E / u (y) = \lambda y \}
$$

$$
\Longleftrightarrow E_{\lambda} (u)_{=} (0_{E}).
$$

$\Longleftrightarrow E_\lambda(u)\neq\{0_E\}$ (l'original porte un signe = ; lire ≠)

Remarque : Si 0 est valeur propre de $u$, alors $\operatorname{Ker}(u) = E_0(u)$.

Autrement dit, le noyau de u, c'est le sous-espace vectoriel propre associé à la valeur propre 0, quand elle existe.

Pour commencer, on va rechercher les valeurs propres des endomorphismes remarquables que sont les homothéties vectorielles, les projecteurs et les symétries vectorielles.

Exemple 1.3.1.: Soit E un K-espace vectoriel de dimension finie n. Soit $k \in K$. Soit F et G deux sous-espaces vectoriels supplémentaires dans E. Déterminer les valeurs propres et les sous-espaces vectoriels propres associés des endomorphismes suivants :

a. L'homothétie vectorielle $h$ de rapport $k$. b. Le projecteur $p$ sur $F$ parallèlement à $G$.

c. La symétrie vectorielle s par rapport à F, parallèlement à G.

Soit E un K-espace vectoriel.

- Soit  $k \in K$. Soit h l'homothétie vectorielle de rapport k.

La seule valeur propre de h est k.

De plus  $E_{k}(h) = E$.

- Soit F et G deux sous-espaces vectoriels supplémentaires de E.

Soit p le projecteur sur F parallèlement à G et s la symétrie vectorielle par rapport F parallèlement à G.

Les valeurs propres de p sont 0 et 1.

De plus,  $E_{0}(p) = G$  et  $E_{1}(p) = F$. = ensemble des vecteurs invariants par p

Les valeurs propres de s sont -1 et 1.

De plus,  $E_{-1}(s) = G$  et  $E_{1}(s) = F$. = ensemble des vecteurs invariants par s

Exemple 1.3.2.: Soit d l'endomorphisme de $E = \mathrm{C}^{\infty}(\mathbb{R};\mathbb{R})$ défini par $d(f) = f'$.

Déterminer les valeurs propres de $d$ et leurs sous-espaces vectoriels propres associés.

Exemple 1.3.3.: Soit D l'endomorphisme de $E = \mathbb{R}[X]$ défini par $D(P) = P'$.

$$
\varphi (P) = X P,
$$

Déterminer les valeurs propres de $D$ et leurs sous-espaces vectoriels propres associés. Exemple 1.3.4. : Soit $\varphi$ l'endomorphisme de $E=\mathbb R[X]$ défini par $\varphi(P)=XP'$. Déterminer les valeurs propres de $\varphi$ et leurs sous-espaces vectoriels propres associés.

Remarque : Soit $\lambda$ une valeur propre de $u$. Soit $x$ un vecteur propre associé à $\lambda$.

$$
x \neq 0_{E}.
$$

Comme un vecteur propre est non nul, alors $x\neq 0_E$. Donc $x\in E_\lambda(u)$, donc $E_\lambda(u)\neq\{0_E\}$.

Donc dim $E_{\lambda}(u)\geq 1$

$$
E_{\lambda} (u) \neq \{0_{E} \}
$$

(Rappelons que le seul sous-espace vectoriel de dimension 0 est $\{0_E\}$ ).

Rappelons un résultat de PTSI : un endomorphisme est injectif si et seulement si son noyau est $\{0_{E}\}$.

### Propriété

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit λ ∈ K.

λ est une valeur propre de u si et seulement si l'endomorphisme λidE - u n'est pas injectif.

Démonstration
Soit E un K-espace vectoriel et u un endomorphisme de E. Soit $\lambda \in K$.

$$
K e r (\lambda i d_{E} - u) \neq \{0_{E} \}
$$

On a vu que $\lambda$ valeur propre de $u$ ssi $\mathrm{Ker}(\lambda\,\mathrm{id}_E-u)\neq\{0_E\}$

$\Longleftrightarrow \lambda\,\mathrm{id}_E-u$ non injectif

<!-- p. 8 -->
```txt
Cas particulier : la valeur propre 0.

Conséquence immédiate 1

Soit E un K-espace vectoriel et u un endomorphisme de E. 0 est valeur propre de u si et seulement si Ker(u) ≠ {0_E}. si et seulement si u n'est pas injectif.

Démonstration
On remplace λ par 0 dans la propriété ci-dessus.

Conséquence immédiate 2

Soit E un K-espace vectoriel et u un endomorphisme de E. u est injectif si et seulement si 0 n'est pas valeur propre de u.

Démonstration
C'est la contraposée de la conséquence immédiate 1.

Conséquence immédiate 3

Soit E un K-espace vectoriel de dimension finie et u un endomorphisme de E. u est bijectif si et seulement si 0 n'est pas valeur propre de u.

Démonstration
C'est la conséquence immédiate 2 en dimension finie.
Rappelons qu'en dimension finie, u injective ⇔ u bijective.

Propriété

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit λ ∈ K.
Supposons que λ est une valeur propre de u.
Notons Eλ(u) le sous-espace vectoriel propre associé à λ.
Alors (i) Eλ(u) est stable par u.
(ii) l'endomorphisme induit par u sur Eλ(u) est l'homothétie vectorielle de rapport λ.

Autrement dit, tout sous-espace vectoriel propre d'un endomorphisme est stable par cet endomorphisme.

Démonstration
Soit λ une valeur propre de u et Eλ(u) le sous-espace vectoriel propre associé. = {x ∈ E/u(x) = λx}
(i) Montrons que ∀x ∈ Eλ(u), u(x) ∈ Eλ(u).

Soit x ∈ Eλ(u) alors u(x) = λx ce qu'appartient à Eλ(u) car Eλ(u) est un espace v
Donc Eλ(u) est stable par u

(ii) Soit v l'endomorphisme induit par u sur Eλ(u).

(ii) Soit v l'endomorphisme induit par u sur
v: Eλ(u) → Eλ(u)

x ↦ u(x)

Soit x ∈ Eλ(u) alors v(x) = u(x) = λx
déf de v déf de Eλ(u)

Donc v est l'homothétie vectorielle de rapport λ.

Remarque : En dimension finie. Soit E un K-espace vectoriel de dimension n ∈ N*, u un endomorphisme de E, λ ∈ K une valeur propre de u, k ∈ [1; n] la dimension de Eλ(u), le sous-espace vectoriel propre associé à λ et (e₁ ; ... ; eₖ) une base de Eλ(u). Soit G un supplémentaire de Eλ(u) dans E. Soit (eₖ₊₁ ; ... ; eₙ) une base de G.
Soit B = (e₁ ; ... ; eₙ) la base de E adaptée à la décomposition en somme directe.
Alors Mat₃(u) = (λIₖ A Oₙ₋ₖ B) où A ∈ Mₙ₋ₖ,ₖ(K) et B ∈ Mₙ₋ₖ(K).

Propriété

Soit E un K-espace vectoriel et u un endomorphisme de E.
Toute somme finie de sous-espaces vectoriels propres associés à des valeurs propres distinctes est directe.
```

<!-- p. 9 -->
Soit $m \in \mathbb{N}^*$. Soit $(\lambda_i)_{i \in [1; m]}$ une famille de valeurs propres deux à deux distinctes d'un endomorphisme $u$.

- Initialisation. Pour $m = 1$. On a un seul sous-espace vectoriel propre associé à une unique valeur propre $\lambda_1$.

$E_{\lambda_1}(u) = \bigoplus_{i=1}^{1} E_{\lambda_i}(u)$

- Hérédité. Soit $m \in \mathbb{N}^*$. Supposons que pour toute famille $(\lambda_i)_{i \in [1; m]}$ de $m$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.

Démontrons que pour toute famille $(\lambda_i)_{i \in [1; m+1]}$ de $m+1$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.

Soit une famille $(\lambda_i)_{i \in [1; m+1]}$ de $m+1$ valeurs propres deux à deux distinctes.

Soit $x_1, \ldots, x_m, x_{m+1}, m+1$ vecteurs de $E_{\lambda_i}(u)$, chacun respectivement associé à la valeur propre $\lambda_1, \ldots, \lambda_m, \lambda_{m+1}$. Démontrons que la seule décomposition du vecteur nul, c'est celle où tous les coefficients sont nuls.

Supposons que $x_1 + \ldots + x_m + x_{m+1} = 0_E$ (1)

Montrons que $\forall i \in [|1, m+1|]$, $x_i = 0_E$

Alors $(x_1 + \ldots + x_{m+1}) = 0_E$ donc $u(x_1) + \ldots + u(x_{m+1}) = 0_E$

Donc $\lambda_1 x_1 + \lambda_2 x_2 + \ldots + \lambda_m x_m + \lambda_{m+1} x_{m+1} = 0_E$ (2)

(2) $-\lambda_{m+1}(1)$ donne $(\lambda_1 - \lambda_{m+1}) x_1 + \ldots + (\lambda_m - \lambda_{m+1}) x_m + 0_E = 0_E$

Par hypothèse de récurrence $\forall i \in [|1, m|]$, $(\lambda_i - \lambda_{m+1}) x_i = 0_E$

Or $\forall i \in [|1, m|]$, $\lambda_i \neq \lambda_{m+1}$ donc $\forall i \in [|1, m|]$, $x_i = 0_E$

Donc (1) devient $0_E + \ldots + 0_E + x_{m+1} = 0_E$ donc $x_{m+1} = 0_E$

car $0_E$ se décompose de façon unique selon $E_{\lambda_1}(u), \ldots, E_{\lambda_m}(u)$.

Soit $E$ un $\pmb{K}$-espace vectoriel et $u$ un endomorphisme de $E$. $\sum_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u) = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$.

Conséquences immédiates

Soit E un K-espace vectoriel et u un endomorphisme de E.
- Une famille de vecteurs propres associés à des valeurs propres distinctes deux à deux est libre.
- En dimension finie n, un endomorphisme ne peut pas avoir plus de n valeurs propres. distincts

### 1. 4. Éléments propres d'un endomorphisme en dimension finie

Propriété

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit  $\lambda \in K$.

$\lambda$  est une valeur propre de u si et seulement si  $\det(\lambda id_{E} - u) = 0$.

Démonstration

Soit E un K-espace vectoriel et u un endomorphisme de E. Soit  $\lambda \in K$.

$\lambda$  valeur propre de u  $\Longleftrightarrow$ $\lambda id_{E} - u$  non injective

$\Longleftrightarrow$ $\lambda id_{E} - u$  non bijective car on est en dimension finie

$\Longleftrightarrow$ $\det(\lambda id_{E} - u) = 0$

Définition

Soit $u$ un endomorphisme d'un $K$ -espace vectoriel $E$ de dimension finie. On appelle polynôme caractéristique de $u$ et on note $\chi_u$, le polynôme suivant: $\chi_u(X) = \det(X.id_E - u)$.

La lettre $\chi$ se lit Khi

Exemple 1.4.1.: Soit $f: \mathbb{R}^{3} \to \mathbb{R}^{3}: (x; y; z) \mapsto (2x; x + 3y + z; 2x + 8y + z)$. Calculer le polynôme caractéristique de $f$. Exemple 1.4.2.: Soit $g: \mathbb{R}^{3} \to \mathbb{R}^{3}: (x; y; z) \mapsto (-y + z; x - z; z)$. Calculer le polynôme caractéristique de $g$.

## L18 p. 11, lignes 507-533
Remarque : Si $\lambda$ est une valeur propre simple du polynôme caractéristique $\chi_{u}(X)$, alors le sous-espace vectoriel propre associé est une droite vectorielle.

Exemple 1.4.5.: Soit $h:\mathbb{R}^3\to \mathbb{R}^3:(x;y;z)\mapsto (2x - y - z;2x + y - 2z;3x - y - 2z)$.

Calculer les valeurs propres de h et déterminer les sous-espaces vectoriels propres associés.

<!-- p. 12 -->
Resume

Soit E un K-espace vectoriel de dimension finie, u un endomorphisme de E et  $\lambda \in K$. λ valeur propre de  $u \Leftrightarrow \exists x \in E, x \neq 0, u(x) = \lambda x$.

$\Leftrightarrow \exists x \in E, x \neq 0, \lambda id_{E} - u(x) = 0_{E}$.

$\Leftrightarrow \{x \in E / u(x) = \lambda x\} \neq \{0_{E}\}$.

$\Leftrightarrow \text{Ker}(\lambda id_{E} - u) \neq \{0_{E}\}$.

$\Leftrightarrow \lambda id_{E} - u \text{ non injective.}$ $\Leftrightarrow \lambda id_{E} - u \text{ non bijective. (en dimension finie)}$ $\Leftrightarrow \det(\lambda id_{E} - u) = 0.$ $\Leftrightarrow \widetilde{\chi_{u}}(\lambda) = 0.$ $\Leftrightarrow \lambda \text{ racine de } \chi_{u}.$

### 1. 5. Éléments propres d'une matrice

Soit $A \in \mathcal{M}_n(\boldsymbol{K})$ et $\lambda \in \boldsymbol{K}$.

- On dit que $\lambda$ est une valeur propre de $A$ s'il existe une matrice $X \in \mathcal{M}_{n,1}(\boldsymbol{K})$ non nulle telle que: $AX = \lambda X$.

- L'ensemble des valeurs propres de la matrice $A$ est appelé spectre de $A$ et noté $\mathrm{Sp}(A)$.

## L18 p. 18, lignes 1031-1310
donc la propriété est héréditaire ....

donc $\forall n\in \mathbb{N}$ $A^n = PD^n P^{-1}$

done $\forall n\in\mathbb{N}$, $A^{-}=PD^{-}P^{-}$ Exemple 4.1.1.: Calculer $A^{n}$ pour $n\in\mathbb{N}$ avec $A=\begin{pmatrix}4&1&-1\\2&5&-2\\1&1&2\end{pmatrix}$.

Exemple 4.1.2.: Soit $T = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$. Calculer $T^n$ pour $n \in \mathbb{N}$.

<!-- p. 19 -->
$E$ : $K$-ev, $F$ et $G$ des sev de $E$, $F\oplus G=E$, $p$ = projecteur sur $F$ parallèlement à $G$ (projection vectorielle). Rappel : $p:E\to E$ ; $G=\mathrm{Ker}\,p$

$$
x \mapsto \rho (x) = x_{F}
$$

![Figure](figures/reduction-des-endomorphismes-et-matrices-1-p19-2.jpg)

$F=\mathrm{Im}\,p$

$$
\text { on a } \forall x \in G, p (x) = O_{E}
$$

$$
\forall x \in F, \rho (x) = x
$$

$x=x+0_E$ avec $x\in F$ et $0_E\in G$

1 est valeur propre de $p$, 0 aussi

$$
S_{P} (u) = \{0; 1 \}
$$

$F=\mathrm{Im}\,p$ = ensemble de vecteurs invariants par $p$ $=\{x\in E/p(x)=x\}$

$=\{x\in E/p(x)-x=0_E\}=\mathrm{Ker}(p-\mathrm{id}_E)$. Ici, l'ensemble des vecteurs propres associés à 1 est $F\setminus\{0_E\}$ et l'ensemble des vecteurs propres associés à 0 est $G\setminus\{0_E\}$

a) $h:E\to E$

$$
\text {Soit} \lambda \text {une valeur propre de h}
$$

$$
\text { Soit } x \text { un vecteurs propre } (x \neq 0_{\varepsilon}) \text { associe } a \text { } \pi
$$

$x\mapsto kx$. Soit $x$ un vecteur propre ($x\neq0_E$) associé à $\lambda$. Alors $h(x)=\lambda x$ donc $kx=\lambda x$ donc $(k-\lambda)x=0_E$ avec $x\ne0_E$ donc $k-\lambda=0$ donc $k=\lambda$

$$
\text { on } a: S_{p} (u) \subset \{k \}
$$

$$
\text { Réciproquement: on cherche des vecteurs } x \neq 0 \in t_{q}: u (x) = k x (1)
$$

$$
\text { or } n \text {-importe} \quad \text { quel vecteur } \quad x \text { de } E \quad \text { vérifie } (\lambda) \quad \text { donc } S p (u) = \{K \}
$$

$$
\text { Sev propre associé à K: } E_{k} (h)
$$

$$
\text { alors } E_{k} (n) = E
$$

$$
\text { Soit } \lambda \text { valeur } \text { prepare de } p
$$

b) $p:E\to E$, $x=x_F+x_G\mapsto x_F$. Soit $\lambda$ valeur propre de $p$. Soit $x$ un vecteur propre associé à $\lambda$. Alors $p(x)=\lambda x$. Alors $p(p(x))=p(\lambda x)$ or $p\circ p=p$

$$
\text { Alors } \rho (x) = \lambda \rho (x) \quad \text { alors } \lambda x = \lambda x \times \lambda x
$$

$$
\text { Alors } (\lambda - \lambda^{2})_{x} = 0_{E} \quad \text { alors } \lambda = 0 \quad \text { ou } \lambda = 1 \quad \text { donc } S p (u) \subset \{0, 1 \}
$$

Réciproquement : voir exemple 1.1.1

$$
\forall x \in F, p (x) = \lambda x \quad \forall x \in G, p (x) = 0 x \quad E_{0} (p) = G \quad E_{1} (p) = F
$$

$$
\text { donc } S_{P} (p) = \{0; 1 \} E_{0} (p) = 0 E_{1} (p) = F
$$

<!-- p. 20 -->
$$
c) \quad s: E \rightarrow E
$$

$$
\text { Soit } \lambda \text { valeur prepare de } s
$$

$$
\text { Sat } x \text { un vecteur propre associe } \bar {a} x (x \neq 0_{E})
$$

$$
A l o r s \beta (x) = \lambda x
$$

$$
A e o r s \delta (s (x)) = s (\lambda x)
$$

$$
= x = \lambda s (x) = \lambda . \lambda x \quad \text { car } \quad \delta_{0} \delta = i d_{E}
$$

$$
\text { Reciproquement: Comme } \quad \forall x \in F, s (x) = x
$$

$$
\Leftrightarrow 1 \in S_{P} (s)
$$

$$
E_{1} (s) = F
$$

$$
\forall x \in G, s (x) = -x
$$

$$
\hookrightarrow - 1 \in S_{P} (s)
$$

$$
S_{P} (x) = \{-1; 1 \}
$$

$$
E_{1} (x) = G
$$

$$
E = C^{\infty} (I R; I R)
$$

$$
d: E \rightarrow E
$$

$$
\text { Sait } \lambda \text { une valeur propre de d }
$$

$$
f \mapsto d (f) = f^{\prime}
$$

$$
\text { Sait } f \text { un vecteur propre associe à } \lambda (f \neq 0_{E})
$$

$$
\text { Alors } d (f) = \lambda f = f,
$$

$$
\text { donc } f^{\prime} = \lambda f
$$

$f$ est solution de l'équation différentielle :

$$
y^{\prime} = \lambda y \iff y^{\prime} - \lambda y = 0
$$

$$
t \mapsto C e^{2 t} \quad \text { avec } C E R. \text { choisissons par exemple } f: t \mapsto e^{2 t}
$$

on a solution : $t\mapsto Ce^{\lambda t}$ avec $C\in\mathbb R$. Choisissons par exemple $f$

$$
\text {donc tous les reels sont candidats pour être valeur propre}
$$

$$
\text { Réciproquement: Soit } \lambda \in I B
$$

Réciproquement. Soit $\lambda\in\mathbb R$. $\lambda$ est valeur propre de $d$ parce qu'on peut trouver la fonction $f:t\mapsto e^{\lambda t}$ qui vérifie $d(f)=\lambda f$ donc $\mathbb R\subset Sp(d)$ donc $Sp(d)=\mathbb R$

Soit $\lambda\in\mathbb R$

$$
f \in E_{\lambda} (d) \Longleftrightarrow d (f) = \lambda f \Longleftrightarrow f^{\prime} = \lambda f
$$

$$
\Longleftrightarrow f: t \mapsto C e^{\pi t} \text { avec } C \in \mathbb {R}
$$

$$
\Leftrightarrow f \in \operatorname{Vect} (t \mapsto e^{2 t})
$$

$$
\text { donc } E_{\lambda} (d) = \text { Vect } (t \mapsto e^{\lambda t}) \text { et } E_{\lambda} (d) = 1
$$

$$
E = | B [ x ]
$$

$$
D: E \rightarrow E
$$

$$
\text { méthode 1: utiliser l - exempl 1.3.2 en chauffant les fonctions polynomials }
$$

$$
\text { soul } x = 0 \text { denote } E_{0} (D) = \text { Vect } (1) = | R_{0} [ x ] S_{P} (D) = \{0 \}
$$

$$
P \mapsto D (P) = P
$$

$$
\text { méthode } 2: \quad D (P) = \lambda P \iff P^{\prime} = \lambda P
$$

$P\neq0$. Si $n=0$ : $P$ = constante, (1) $\Leftrightarrow 0=\lambda\cdot$constante $\Leftrightarrow\lambda=0$

$$
P = \sum_{k = 0}^{n} a_{k} x^{k} \text { avec } a_{n} \neq 0
$$

Si $n\ge1$ : $\deg P'=\deg(\lambda P)$ donc $n-1=n$ si $\lambda\neq0$, $-\infty$ si $\lambda=0$. Méthode 3 : $P=\sum_{k=0}^n a_kX^k$ avec $a_n\neq0$

si $n\neq0$ :

$$
P^{\prime} = \sum_{k = 0}^{n - 1} (k + 1) a_{k + 1} X^{k}
$$

$$
D (P) = \lambda P \iff P^{\prime} = \lambda P
$$

$$
= \sum_{k = 1}^{n} K a_{k} X^{k - 1}
$$

$\Leftrightarrow P'=\lambda P\Leftrightarrow\sum_{k=0}^{n-1}(k+1)a_{k+1}X^k=\sum_{k=0}^n\lambda a_kX^k\Leftrightarrow$ ($k=0$ : $a_1=\lambda a_0$ ; $k=1$ : $2a_2=\lambda a_1$ ; … ; $k=n-1$ : $na_n=\lambda a_{n-1}$ ; $k=n$ : $0=\lambda a_n$)

<!-- p. 21 -->
$$
\langle \Rightarrow \left\{ \begin{array}{l l} n a_{n} = 0 \\ 2 a_{n} = 0 \end{array} \right. \quad \Longleftrightarrow \quad \lambda = 0 \quad e t \quad d e g (P) = 0 \quad \Longleftrightarrow \quad \lambda = 0 \quad e t \quad P = a_{0}
$$

$a_1=0$

1. $\mathbb R^3\to\mathbb R^3$

$$
\left( \begin{array}{c} x \\ y \\ z \end{array} \right) \mapsto \left( \begin{array}{c} 2 x \\ x + 3 y + 2 \\ 2 x + 8 y + 2 \end{array} \right)
$$

$$

## L19 p. 1, lignes 34-196
Ce premier chapitre consacré à la réduction vise à énoncer des premiers critères simples de diagonalisabilité et de trigonalisabilité. Il sera complété d'un deuxième opus où nous verrons comment les polynômes d'endomorphismes peuvent être efficacement mis au service de la réduction.

1. Camille Jordan (1838 - 1922), un des grands contributeurs à la théorie de la réduction.

<!-- p. 2 -->
### I | Éléments propres d'un endomorphisme

Soient $E$ un $\mathbb{K}$ -espace vectoriel, $\mathbb{K}$ désignant sauf mention contraire $\mathbb{R}$ ou $\mathbb{C}$, et $u$ un endomorphisme de $E$.

### A – Valeurs propres, vecteurs propres et sous-espaces propres

Définition 6.1 : Valeur propre, vecteur propre

- On dit que $\lambda \in \mathbb{K}$ est une valeur propre de $u$ s'il existe un vecteur $x$ non nul de $E$ tel que $u(x) = \lambda x$.

- On dit alors que $x$ est un vecteur propre de $u$ associé à la valeur propre $\lambda$.

- On appelle éléments propres de $u$ les valeurs et vecteurs propres de $u$.

- Lorsque $E$ est de dimension finie, on appelle spectre de $u$ l'ensemble des valeurs propres de $u$ dans $\mathbb{K}$. Il sera par la suite noté $\operatorname{Sp}(u)$.

### Quelques remarques en vrac :

- Un vecteur propre n'est jamais nul! (sinon, tout scalaire serait valeur propre)

- En dimension finie, en notant $M$ la matrice de $u$ dans une base $\mathcal{B}$ donnée, $x$ est un vecteur propre de $u$ associé à la valeur propre $\lambda$ ssi $MX = \lambda X$ avec $X$ le vecteur coordonnées de $x$ dans $\mathcal{B}$. On dira que $X$ est un vecteur propre de $M$ associé à la valeur propre $\lambda$.

- $x$ est un vecteur propre de $u$ si et seulement si la droite $\operatorname{Vect}(x)$ est stable par $u$.

Considérons maintenant un scalaire $\lambda$ et un vecteur x.

$$
u (x) = \lambda x \quad \Longleftrightarrow \quad (u - \lambda \mathrm{id}_{E}) (x) = 0_{E} \quad \Longleftrightarrow \quad x \in \operatorname{Ker} (u - \lambda \mathrm{id}_{E})
$$

Comme $x$ est non nul, cela revient à dire que $\text{Ker}(u - \lambda\text{id}_E) \neq \{0_E\}$, c'est-à-dire que $u - \lambda\text{id}_E$ n'est pas injective. En particulier, 0 est valeur propre de $u$ si et seulement si $u$ n'est pas injective.

### Définition 6.2 : Sous-espace propre

Soit $\lambda$ une valeur propre de $u$. On appelle sous-espace propre associé à $\lambda$ l'ensemble $E_{\lambda}(u) = \mathrm{Ker}(u - \lambda \mathrm{id}_E)$.

$E_{\lambda}(u)$ est un sous-espace vectoriel en tant que noyau d'endomorphisme. Si $\lambda\notin\mathrm{Sp}(u)$, alors $E_{\lambda}(u)=\{0_{E}\}$.

### Exercice 1

| Déterminer les éléments propres d'une homothétie, d'un projecteur et d'une symétrie vectorielle.

Proposition 6.3

Soient $u, v \in \mathcal{L}(E)$ tels que $u \circ v = v \circ u$. Alors tout sous-espace propre de $u$ est stable par $v$.

### Démonstration

Soit $\lambda\in\mathrm{Sp}(u)$. Pour tout $x\in E_{\lambda}(u)$, $u(x)=\lambda x$, d'où $u(v(x))=v(u(x))=\lambda v(x)$. Ainsi $v(x)\in E_{\lambda}(u)$.

Lorsque deux endomorphismes $u$ et $\nu$ commutent, on pourra introduire l'endomorphisme induit par $\nu$ sur $E_{\lambda}(u)$. Cette idée, riche de conséquences, sera développée ultérieurement.

Dans la preuve précédente, on notera qu'il n'est pas acquis que $v(x)$ soit un vecteur propre de u : il se pourrait que $v(x) = 0_{E}$.

### Proposition 6.4

Deux sous-espaces propres associés à des valeurs propres distinctes sont en somme directe.

Autrement dit, si $\lambda \neq \mu$, alors $\mathrm{Ker}(u - \lambda \mathrm{id}_E) \cap \mathrm{Ker}(u - \mu \mathrm{id}_E) = \{0_E\}$.

### Démonstration

Si $\lambda \neq \mu$ et $x \in E_{\lambda}(u) \cap E_{\mu}(u)$, $u(x) = \lambda x = \mu x$. Donc $(\lambda - \mu)x = 0_E$ et même $x = 0_E$ puisque $\lambda \neq \mu$.

On généralise aisément ce résultat.

<!-- p. 3 -->
### Théorème 6.5

La somme de sous-espaces propres associés à des valeurs propres deux à deux distinctes est directe.

### Démonstration

Montrons par récurrence sur $p \in N^{*}$ que la somme de p sous-espaces propres d'un endomorphisme u associés à des valeurs propres distinctes est directe.

(i) Initialisation – Il n'y a rien à démontrer pour p = 1; le résultat vient d'être démontré pour p = 2.

(ii) Hérédité – Supposons la propriété établie pour p sous-espaces propres. Montrons qu'elle est encore vraie pour $p + 1$ sous-espaces propres. Considérons pour cela $\lambda_{1}, \ldots, \lambda_{p+1}$ valeurs propres deux à deux distinctes et $(e_{1}, \ldots, e_{p+1}) \in E_{\lambda_{1}} \times \ldots \times E_{\lambda_{p+1}}$ vecteurs propres associés tels que :

$$
e_{1} + \dots + e_{p} + e_{p + 1} = 0 \quad (*)
$$

Ce qui nous donne, en appliquant $u$ :

$$
\lambda_{1} e_{1} + \dots + \lambda_{p} e_{p} + \lambda_{p + 1} e_{p + 1} = 0 \quad (* *)
$$

Multiplions (\*) par $\lambda_{p+1}$ et soustrayons l'équation obtenue à (\*\*) :

$$
(\lambda_{1} - \lambda_{p + 1}) e_{1} + \dots + (\lambda_{p} - \lambda_{p + 1}) e_{p} = 0
$$

L'hypothèse de récurrence conduit alors à $(\lambda_{1}-\lambda_{p+1})e_{1}=(\lambda_{2}-\lambda_{p+1})e_{2}=\cdots=(\lambda_{p}-\lambda_{p+1})e_{p}=0_{E}$. Ce qui, compte tenu du fait que les valeurs propres sont distinctes, donne $e_{1}=\cdots=e_{p}=0_{E}$. En reportant dans l'équation initiale, il vient également $e_{p+1}=0_{E}$.

### Corollaire 6.6

Toute famille de vecteurs propres associés à des valeurs propres distinctes est libre.

### Démonstration

La concatenation de familles libres d'espaces en somme directe est libre. Il suffit alors de considérer pour chaque sous-espace propre une famille $(e_{k})$ à un seul élément (non nul puisque c'est un vecteur propre).

### Corollaire 6.7

En dimension finie, un endomorphisme ne peut admettre plus de $n = \dim(E)$ valeurs propres.

### Démonstration

Une famille libre ne peut contenir plus de $\dim(E)$ vecteurs.

En dimension infinie, il peut cependant exister une infinité de valeurs propres.

### Exemple 1

Soit $\varphi : \mathbb{R}[X] \to \mathbb{R}[X]$ définie par $\varphi(P) = P'$. Déterminons les éléments propres de $\varphi$.

$$
\exists P \neq \tilde {0}, \quad \varphi (P) = \lambda P \quad \Longleftrightarrow \quad \exists P \neq \tilde {0}, \quad \lambda P = P^{\prime}
$$

Pour des questions de degré, seul 0 est valeur propre et $E_{0}(\varphi)=\operatorname{Ker}\varphi=\mathbb{R}_{0}[X]=\operatorname{Vect}(1)$.

### Exemple 2

Soit $\psi : \mathcal{C}^{\infty}(\mathbb{R}) \to \mathcal{C}^{\infty}(\mathbb{R})$ définie par $\psi(f) = f'$. Déterminons les éléments propres de $\psi$.

$$
\exists f \neq 0, \quad \psi (f) = \lambda f \quad \Longleftrightarrow \quad \exists f \neq 0, \quad \lambda f = f^{\prime}
$$

Aucune condition ne porte sur $\lambda$ et nécessairement, $f = x \mapsto C e^{\lambda x}$ avec $C \in \mathbb{R}$.

Ainsi, tout réel $\lambda$ est valeur propre de $\psi$ et $E_{\lambda}(\psi) = \mathrm{Ker}(\varphi - \lambda \mathrm{id}_E) = \{x \mapsto C e^{\lambda x} \mid C \in \mathbb{R}\} = \mathrm{Vect}(x \mapsto e^{\lambda x})$.

On en déduit à cette occasion que la famille $(x \mapsto e^{\lambda x})_{\lambda \in \mathbb{R}}$ est libre. À retenir : identifier une famille de vecteurs comme une famille de vecteurs propres peut s'avérer efficace pour justifier la liberté de la famille.

<!-- p. 4 -->
### B – Polynôme caractéristique d'un endomorphisme

On suppose désormais E de dimension finie. Les notions de rang et déterminant pourront donc être employées.

$$
\begin{array}{r c l} \lambda \text {valeur propre de} u & \Longleftrightarrow & \exists x \neq 0_{E}, u (x) = \lambda x \\ & \Longleftrightarrow & \operatorname{Ker} (u - \lambda \mathrm{id}_{E}) \neq \{0_{E} \} \\ & \Longleftrightarrow & u - \lambda \mathrm{id}_{E} \text {non injective} \\ & \Longleftrightarrow & u - \lambda \mathrm{id}_{E} \text {non bijective (dimension finie)} \\ & \Longleftrightarrow & \det (u - \lambda \mathrm{id}_{E}) = 0 \quad \Longleftrightarrow \quad \det (\lambda \mathrm{id}_{E} - u) = 0 \end{array}
$$

La détermination de l'ensemble des valeurs propres d'un endomorphisme en dimension finie peut donc « en théorie » se ramener à un simple calcul de déterminant et à une recherche de racines d'un certain polynôme.

Commençons par définir le polynôme caractéristique d'une matrice. La définition donnée nous oblige à travailler avec des matrices à coefficients dans le corps des fractions $\mathbb{K}(X)$. La théorie du déterminant exposée sur le corps $\mathbb{K}$ reste valable dans $\mathbb{K}(X)$.

- Théorème / Définition 6.8 : Polynôme caractéristique d'une matrice
Soit $M \in \mathcal{M}_n(\mathbb{K})$. On appelle polynôme caractéristique de $M$ et on note généralement $\chi_M$ le polynôme $\chi_M = \det(XI_n - M)$.

### Démonstration

## L20 p. 1, lignes 11-87
2 Réduction d'un endomorphisme 4
2.1 Diagonalisation d'un endomorphisme 4
2.2 Trigonalisation d'un endomorphisme 7

Dans ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$ -espace vectoriel et $f$ un endomorphisme de $E$.

### 1 Éléments propres d'un endomorphisme

1.1 Valeurs propres, vecteurs propres et espaces propres

Théorème 1. Soit $u$ un vecteur non nul de $E$.

La droite $D = \text{Vect}(u)$ est stable par $f$ ssi il existe un scalaire $\lambda$ tel que $f(u) = \lambda u$.

### Définition 1. (valeur propre et vecteur propre)

1. Un scalaire $\lambda$ de $\mathbb{K}$ est appelé valeur propre de $f$ ssi il existe un vecteur non nul u de E tel que $f(u) = \lambda u$.
2. Un vecteur non nul u de E est appelé vecteur propre de $f$ ssi il existe un scalaire $\lambda$ de $\mathbb{K}$ tel que $f(u) = \lambda u$.
Dans ce cas, on dit que $u$ est un vecteur propre de $f$ associé à la valeur propre $\lambda$.

Exercice 1. Soit $f \in \mathcal{L}(E)$ admettant une valeur propre $\lambda$.

1. Montrer que $\lambda^{2}$ est valeur propre de $f^{2}$.

2. Si, de plus, $f^2 = 3f - 2id_E$, montrer que $\lambda \in \{1,2\}$.

<!-- p. 2 -->
Définition 2. (sous-espace propre) Soit λ une valeur propre de f.

On appelle sous-espace propre de f associé à la valeur propre λ, le s.e.v. de E défini par

$$
E_{\lambda} (f) = \operatorname{Ker} (\lambda i d_{E} - f) = \{u \in E \mid f (u) = \lambda u \}.
$$

Remarque : λ est valeur propre de f ssi $\text{Ker}(\lambda\text{id}_E - f) \neq \{0_E\}$ ssi $\lambda\text{id}_E - f$ n'est pas injectif.

Cas particuliers: $E_0(f) = \mathrm{Ker}(f), E_{-1}(f) = \mathrm{Ker}(\mathrm{id}_E + f), E_1(f) = \mathrm{Ker}(\mathrm{id}_E - f).$

Exercice 2. Déterminer les valeurs propres et sous-espaces propres de $f: P \in \mathbb{K}[X] \longmapsto XP'$.

Théorème 2. (somme de sous-espaces propres) Une somme finie de sous-espaces propres

de f associés à des valeurs propres deux à deux distinctes est directe.

Corollaire 1. (famille de vecteurs propres) Toute famille de vecteurs propres

de f associés à des valeurs propres deux à deux distinctes est libre.

Exercice 3. Soit $f_i: x \longmapsto \mathrm{e}^{\lambda_i x}$, avec $\lambda_1 < \lambda_2 < \cdots < \lambda_n$.

En considérant l'application $D: f \in \mathcal{C}^{\infty}(\mathbb{R}) \longmapsto f'$, montrer que $(f_1, \ldots, f_n)$ est libre.

Pour tout ce qui suit, $E$ est un $\mathbb{K}$ -espace vectoriel de dimension finie $n = \dim(E) \geq 1$.

### 1.2 Recherche des éléments propres en dimension finie

Théorème 3. (et définition - polynôme caractéristique)

La fonction $x \longmapsto \det(xid_{E} - f)$ est polynomiale, unitaire, de degré $n = \dim(E)$.

On appelle polynôme caractéristique de f le polynôme $\chi_{f}(X)=\det(Xid_{E}-f)$.

Cas particulier : Si $\dim(E)=2$ alors $\chi_{f}(X)=X^{2}-\operatorname{tr}(f)X+\det(f)$.

<!-- p. 3 -->
Théorème 4. (et définition - racines du polynôme caractéristique)

On appelle spectre de $f$ l'ensemble des valeurs propres de $f$ dans $\mathbb{K}$, noté $Sp(f)$.

Les valeurs propres de f sont les racines du polynôme caractéristique de f :

$$
\lambda \in S p (f) \Longleftrightarrow \chi_{f} (\lambda) = \det (\lambda i d_{E} - f) = 0.
$$

On appelle multiplicité d'une valeur propre $\lambda$ de $f$, sa multiplicité comme racine de $\chi_f(X)$.

## L21 p. 1, lignes 4-40
Dans ce chapitre, nous allons définir et étudier les valeurs propres et les vecteurs propres d'une matrice. Ce chapitre peut être vu comme un cours minimal pour comprendre la diagonalisation ou comme une introduction à la théorie de la réduction des endomorphismes.

### Notations.

K est un corps. Dans les exemples de ce chapitre, K sera R ou C. Les matrices seront des éléments de $M_{n}(\mathbb{K})$, c'est-à-dire des matrices carrées, de taille $n \times n$, à coefficients dans K.

### 1. Valeurs propres et vecteurs propres

### 1.1. Motivation

Voici deux transformations simples définies par une matrice :

1.

$$
h: \binom{x}{y} \mapsto \left( \begin{array}{cc} 2 & 0 \\ 0 & 2 \end{array} \right) \binom{x}{y} = \binom{2 x}{2 y}
$$

L'application h est une homothétie de $R^{2}$ (centrée à l'origine). Si D est une droite passant par l'origine, alors elle est globalement invariante par cette transformation, c'est-à-dire si $P \in D$ alors $h(P) \in D$ (mais on n'a pas $h(P) = P$ ). On retient ici que n'importe quel vecteur $\binom{x}{y}$ est envoyé sur son double $2\binom{x}{y}$.

2.

$$
k: \binom{x}{y} \mapsto \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right) \binom{x}{y} = \binom{2 x}{3 y}
$$

L'application k n'est plus une homothétie. Cependant l'axe (Ox) est globalement invariant par k ; de même, l'axe (Oy) est globalement invariant. On retient qu'un vecteur du type $\binom{x}{0}$ est envoyé sur son double $2\binom{x}{0}$, alors qu'un vecteur du type $\binom{0}{y}$ est envoyé sur son triple $3\binom{0}{y}$.

Pour une matrice quelconque, il s'agit de voir comment on se ramène à ces situations géométriques simples. C'est ce qui nous amène à la notion de vecteurs propres et valeurs propres.

### 1.2. Définitions

Définition 1.

Soit $A\in M_{n}(\mathbb{K})$

- $\lambda$ est dite valeur propre de la matrice $A$ s'il existe un vecteur non nul $X \in \mathbb{K}^n$ tel que

## L21 p. 3, lignes 152-234
$$
A X_{i} = \left( \begin{array}{ccccc} \lambda_{1} & 0 & \dots & \dots & 0 \\ 0 & \lambda_{2} & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \dots & 0 & \lambda_{n - 1} & 0 \\ 0 & \dots & \dots & 0 & \lambda_{n} \end{array} \right) \left( \begin{array}{c} \vdots \\ 0 \\ 1 \\ 0 \\ \vdots \end{array} \right) = \left( \begin{array}{c} \vdots \\ 0 \\ \lambda_{i} \\ 0 \\ \vdots \end{array} \right) = \lambda_{i} X_{i}.
$$

Conclusion : les éléments diagonaux sont des valeurs propres de A! On verra plus loin dans ce chapitre qu'il n'y a pas d'autres valeurs propres.

<!-- p. 4 -->
### 1.5. Les vecteurs propres forment une famille libre

### Théorème 1.

Soit $A \in M_{n}(\mathbb{K})$. Soient $\lambda_{1}, \lambda_{2}, \ldots, \lambda_{r}$ des valeurs propres distinctes de $A$, et soit $X_{i}$ un vecteur propre associé à $\lambda_{i}$ (pour $1 \leqslant i \leqslant r$ ). Alors les vecteurs $X_{1}, X_{2}, \ldots, X_{r}$ sont linéairement indépendants.

Démonstration. Raisonnons par récurrence sur r, le nombre de valeurs propres.

- Initialisation. Pour $r = 1$, la famille constituée du seul vecteur $\{X_1\}$ est toujours une famille libre, car $X_1$ est non nul.

- Hérédité. Supposons que $X_{1}, X_{2}, \ldots, X_{r-1}$ soient des vecteurs propres linéairement indépendants (où $r \geqslant 2$ est fixé). Soit $\lambda_{r}$ une autre valeur propre, et soit $X_{r}$ un vecteur propre associé. Soient $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{r-1}, \alpha_{r} \in \mathbb{K}$ tels que

$$
\alpha_{1} X_{1} + \alpha_{2} X_{2} + \dots + \alpha_{r - 1} X_{r - 1} + \alpha_{r} X_{r} = 0.\tag{1}
$$

(1)

Ainsi

$$
A \big (\alpha_{1} X_{1} + \alpha_{2} X_{2} + \dots + \alpha_{r - 1} X_{r - 1} + \alpha_{r} X_{r} \big) = 0
$$

donc

$$
\alpha_{1} A X_{1} + \alpha_{2} A X_{2} + \dots + \alpha_{r - 1} A X_{r - 1} + \alpha_{r} A X_{r} = 0.
$$

Comme les $X_{i}$ sont des vecteurs propres, alors

$$
\alpha_{1} \lambda_{1} X_{1} + \alpha_{2} \lambda_{2} X_{2} + \dots + \alpha_{r - 1} \lambda_{r - 1} X_{r - 1} + \alpha_{r} \lambda_{r} X_{r} = 0.\tag{2}
$$

(2)

À partir des équations (1) et (2), on calcule l'expression (2) - $\lambda_r(1)$ :

$$
\alpha_{1} (\lambda_{1} - \lambda_{r}) X_{1} + \alpha_{2} (\lambda_{2} - \lambda_{r}) X_{2} + \dots + \alpha_{r - 1} (\lambda_{r - 1} - \lambda_{r}) X_{r - 1} = 0\tag{3}
$$

(3)

(le vecteur $X_r$ n'apparaît plus dans cette identité). Comme la famille $\{X_1, X_2, \ldots, X_{r-1}\}$ est une famille libre, alors la combinaison linéaire nulle (3) implique que tous ses coefficients sont nuls :

$$
\alpha_{1} (\lambda_{1} - \lambda_{r}) = 0 \qquad \alpha_{2} (\lambda_{2} - \lambda_{r}) = 0 \qquad \dots \qquad \alpha_{r - 1} (\lambda_{r - 1} - \lambda_{r}) = 0
$$

Mais comme les valeurs propres sont distinctes alors $\lambda_{i}-\lambda_{r}\neq0$ (pour $i=1,\ldots,r-1$ ). Ainsi

$$
\alpha_{1} = 0 \qquad \alpha_{2} = 0 \qquad \dots \qquad \alpha_{r - 1} = 0.
$$

En se souvenant qu'un vecteur propre n'est pas le vecteur nul, alors l'équation (1) implique en plus

$$
\alpha_{r} = 0.
$$

Bilan : on vient de prouver que la famille $\{X_{1}, X_{2}, \ldots, X_{r}\}$ est une famille libre.

- Conclusion. Par le principe de récurrence, des vecteurs propres associés à des valeurs propres distinctes sont linéairement indépendants.

### Mini-exercices.

1. Soit $A = \begin{pmatrix} 2 & 5 \\ 3 & 4 \end{pmatrix}$. Montrer que $X_{1} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $X_{2} = \begin{pmatrix} 5 \\ -3 \end{pmatrix}$ sont des vecteurs propres de A. Quelles sont les valeurs propres associées ? Même question avec $A = \begin{pmatrix} 2 & -1 \\ -1 & 3 \end{pmatrix}$, $X_{1} = \begin{pmatrix} 2 \\ \sqrt{5}-1 \end{pmatrix}$, $X_{2} = \begin{pmatrix} 2 \\ -\sqrt{5}-1 \end{pmatrix}$.

2. Soit $A=\begin{pmatrix}-1 & -1 & 0 \\ 0 & -2 & 0 \\ -1 & 0 & 0\end{pmatrix}$. Montrer que $\lambda_{1}=-2$, $\lambda_{2}=-1$ et $\lambda_{3}=0$ sont valeurs propres de A. Pour chaque valeur propre, trouver un vecteur propre associé.

## L22 p. 1, lignes 14-274
### 1.1. Définitions

Rappel. $f:E\to E$ est appelé un endomorphisme si $f$ est une application linéaire de $E$ dans lui-même. Autrement dit, pour tout $\nu\in E$, $f(\nu)\in E$ et, en plus, pour tous $u,\nu\in E$ et tout $\alpha\in\mathbb{K}$ :

$$
f (u + v) = f (u) + f (v) \quad \text { et } \quad f (\alpha v) = \alpha f (v)
$$

Définition 1.

Soit $f:E\to E$ un endomorphisme.

- $\lambda \in \mathbb{K}$ est dite valeur propre de l'endomorphisme $f$ s'il existe un vecteur non nul $\nu \in E$ tel que

$$
\boxed {f (v) = \lambda v.}
$$

- Le vecteur $\nu$ est alors appelé vecteur propre de $f$, associé à la valeur propre $\lambda$.

- Le spectre de $f$ est l'ensemble des valeurs propres de $f$. Notation: $\mathrm{sp}(f)$ (ou $\mathrm{sp}_{\mathbb{K}}(f)$ si on veut préciser le corps de base).

Si v est un vecteur propre alors, pour tout $\alpha \in K^{*}$, $\alpha v$ est aussi un vecteur propre.

Ces définitions sont bien sûr compatibles avec celles pour les matrices. Soit $A \in M_{n}(\mathbb{K})$. Soit $f: \mathbb{K}^{n} \to \mathbb{K}^{n}$ l'application linéaire définie par $f(v) = Av$ (où $v$ est considéré comme un vecteur colonne). Alors les valeurs propres (et les vecteurs propres) de $f$ sont celles de $A$.

<!-- p. 2 -->
### 1.2. Exemples

La principale source d'exemples provient des matrices et nous renvoyons encore une fois au chapitre « Valeurs propres, vecteurs propres ».

Exemple 1.

Soit $f:\mathbb{R}^{3}\to \mathbb{R}^{3}$ définie par

$$
f (x, y, z) = \Bigl (-2 x - 2 y + 2 z,-3 x - y + 3 z,-x + y + z \Bigr).
$$

1. Écriture en terme de matrice. L'application f s'écrit aussi $f(X) = AX$ avec :

$$
X = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \qquad \text {et} \qquad A = \left( \begin{array}{ccc} - 2 & -2 & 2 \\ -3 & -1 & 3 \\ -1 & 1 & 1 \end{array} \right)
$$

2. Le vecteur $v_{1}=(1,1,0)$ est vecteur propre.

En effet, $f(1,1,0) = (-4, -4,0)$, autrement dit $f(\nu_1) = -4\nu_1$. Ainsi $\nu_1$ est un vecteur propre associé à la valeur propre $\lambda_1 = -4$.

Si on préfère faire les calculs avec les matrices, on considère $v_{1}$ comme un vecteur colonne et on calcule $Av_{1} = -4v_{1}$.

3. $\lambda_{2}=2$ est valeur propre.

Pour le prouver, il s'agit de trouver un vecteur non nul dans $\mathrm{Ker}(f - \lambda_2\mathrm{id}_{\mathbb{R}^3})$ pour $\lambda_{2} = 2$. Pour cela, on calcule $A - \lambda_{2}I_{3}$ :

$$
A - 2 I_{3} = \left( \begin{array}{ccc} - 4 & -2 & 2 \\ -3 & -3 & 3 \\ -1 & 1 & -1 \end{array} \right)
$$

On trouve que $v_{2}=(0,1,1)$ est dans le noyau de $A-2I_{3}$, c'est-à-dire $(A-2I_{3})v_{2}$ est le vecteur nul. En d'autres termes, $v_{2}\in\mathrm{Ker}(f-\lambda_{2}\mathrm{id}_{\mathbb{R}^{3}})$, c'est-à-dire $f(v_{2})-2v_{2}=0$, donc $f(v_{2})=2v_{2}$. Bilan: $v_{2}$ est un vecteur propre associé à la valeur propre $\lambda_{2}=2$.

4. $\lambda_{3}=0$ est valeur propre.

On peut faire juste comme au-dessus et trouver que $v_{3}=(1,0,1)$ vérifie $f(v_{3})=(0,0,0)$. Ainsi $f(v_{3})=0\cdot v_{3}$. Bilan: $v_{3}$ est vecteur propre associé à la valeur propre $\lambda_{3}=0$.

5. On a trouvé 3 valeurs propres, et il ne peut y en avoir plus car la matrice A est de taille $3 \times 3$. Conclusion : $sp(f) = \{-4, 2, 0\}$.

Exemple 2.

Soit $f: \mathbb{R}^n \to \mathbb{R}^n$ l'application linéaire définie par $(x_1, \ldots, x_{n-1}, x_n) \mapsto (x_1, \ldots, x_{n-1}, 0)$. Géométriquement, $f$ est une projection sur $\mathbb{R}^{n-1} \times \{0\} \subset \mathbb{R}^n$. Notons $e_1 = (1, 0, 0, \ldots)$, $e_2 = (0, 1, 0, \ldots), \ldots$, $e_n = (0, \ldots, 0, 1)$ les $n$ vecteurs de la base canonique de $\mathbb{R}^n$.

Alors

$$
f (e_{1}) = e_{1} \quad f (e_{2}) = e_{2} \quad \ldots \quad f (e_{n - 1}) = e_{n - 1} \quad \text {et} \quad f (e_{n}) = 0.
$$

Ainsi $e_{1},\ldots,e_{n-1}$ sont des vecteurs propres associés à la valeur propre 1. Et $e_{n}$ est un vecteur propre associé à la valeur propre 0. Conclusion : $\operatorname{sp}(f)=\{0,1\}$.

Voici d'autres exemples plus théoriques.

Exemple 3.

<!-- p. 3 -->
1. Soit $E = \mathbb{R}_n[X]$ l'espace des polynômes de degré $\leqslant n$. Soit $d: E \to E, P(X) \mapsto P'(X)$ l'application de dérivation. Pour des raisons de degré,

$$
P^{\prime} = \lambda P \quad \Longrightarrow \quad \lambda = 0 \quad \text { et } \quad P \text { constant }
$$

De plus, tout polynôme constant non nul est un vecteur propre de d, de valeur propre associée 0; donc $sp(d) = \{0\}$.

2. (Cet exemple est en dimension infinie.) Soit $E = \mathcal{C}^{\infty}(\mathbb{R})$ l'espace des fonctions infiniment dérivables de $\mathbb{R}$ dans $\mathbb{R}$. Soit $d: E \to E$, $\phi \mapsto \phi'$ l'application de dérivation.

Pour tout $\lambda\in\mathbb{R}$, définissons la fonction

$$
e_{\lambda}: \mathbb {R} \to \mathbb {R}, \quad x \mapsto \exp (\lambda x).
$$

On a $e_{\lambda}^{\prime} = \lambda e_{\lambda}$, donc chaque fonction $e_{\lambda}$ est un vecteur propre de d de valeur propre associée $\lambda$. Ici, $\operatorname{sp}(d) = \mathbb{R}$.

### 1.3. Sous-espaces propres

Cherchons une autre écriture de la relation de colinéarité définissant les vecteurs propres :

$$
\begin{array}{r l} f (v) = \lambda v & \Longleftrightarrow f (v) - \lambda v = 0 \\ & \Longleftrightarrow (f - \lambda \operatorname{id}_{E}) (v) = 0 \\ & \Longleftrightarrow v \in \operatorname{Ker} (f - \lambda \operatorname{id}_{E}) \end{array}
$$

D'où la définition :

Définition 2.

Soit $f$ un endomorphisme de $E$. Soit $\lambda \in \mathbb{K}$. Le sous-espace propre associé à $\lambda$ est le sous-espace vectoriel $E_{\lambda}$ défini par :

$$
\boxed {E_{\lambda} = \operatorname{Ker} (f - \lambda \operatorname{id}_{E})}
$$

On notera aussi ce sous-espace $E_{\lambda}(f)$ si on souhaite signaler sa dépendance vis-à-vis de l'endomorphisme f.

Autrement dit :

$$
E_{\lambda} = \left\{\nu \in E \mid f (\nu) = \lambda \nu \right\}
$$

C'est le sous-espace vectoriel de $E$ constitué des vecteurs propres de $f$ associés à la valeur propre $\lambda$, auquel on ajoute le vecteur nul. Être valeur propre, c'est donc exactement avoir un sous-espace propre non trivial :

$$
\lambda \text { valeur propre } \iff E_{\lambda} \neq \{0 \}
$$

Remarque.

Plaçons-nous dans le cas où E est de dimension finie.

- Si $\lambda$ est une valeur propre de $f$, alors le sous-espace propre associé $E_{\lambda}$ est de dimension $\geqslant 1$.

- Le sous-espace propre $E_{\lambda}$ est stable par $f$, c'est-à-dire $f(E_{\lambda}) \subset E_{\lambda}$. En effet :

$$
v \in \operatorname{Ker} (f - \lambda \operatorname{id}_{E}) \implies f (f (v)) = f (\lambda v) = \lambda f (v) \implies f (v) \in \operatorname{Ker} (f - \lambda \operatorname{id}_{E})
$$

Théorème 1.

Soit f un endomorphisme de E. Soient $\lambda_{1},\ldots,\lambda_{r}$ des valeurs propres distinctes de f. Alors les sous-espaces propres associés $E_{\lambda_{1}},\ldots,E_{\lambda_{r}}$ sont en somme directe.

<!-- p. 4 -->
On retrouve un résultat déjà prouvé dans le cas des matrices :

### Corollaire 1.

Soient $\lambda_{1},\ldots,\lambda_{r}$ des valeurs propres distinctes de $f$ et, pour $1\leqslant i\leqslant r$, soit $v_{i}$ un vecteur propre associé à $\lambda_{i}$. Alors les $v_{i}$ sont linéairement indépendants.

Cela implique que le nombre de valeurs propres est $\leqslant$ dim $E$.

Avant de lire les exemples et la preuve de ce théorème, lire si besoin la section suivante sur les sommes directes.

### Exemple 4.

Reprenons l'exemple 1 avec $f:\mathbb{R}^{3}\to\mathbb{R}^{3}$ définie par

$$
f (x, y, z) = \Bigl (-2 x - 2 y + 2 z,-3 x - y + 3 z,-x + y + z \Bigr).
$$

Nous avions trouvé les valeurs propres et les vecteurs propres associés suivants :

$$
\lambda_{1} = -4 \quad v_{1} = (1, 1, 0) \qquad \lambda_{2} = 2 \quad v_{2} = (0, 1, 1) \qquad \lambda_{3} = 0 \quad v_{3} = (1, 0, 1)
$$

Par le corollaire 1, $(\nu_{1}, \nu_{2}, \nu_{3})$ forme une famille libre de $R^{3}$ (ce que l'on vérifie par un calcul direct). Mais trois vecteurs indépendants de $R^{3}$ forment automatiquement une base. Conclusion : $(\nu_{1}, \nu_{2}, \nu_{3})$ est une base de vecteurs propres de $R^{3}$.

Ce que l'on peut aussi écrire :

$$
\mathbb {R}^{3} = \mathbb {R} \nu_{1} \oplus \mathbb {R} \nu_{2} \oplus \mathbb {R} \nu_{3}
$$

ou encore

$$
\mathbb {R}^{3} = E_{-4} \oplus E_{2} \oplus E_{0}.
$$

### Exemple 5.

Reprenons l'exemple 2, avec $f: \mathbb{R}^{n} \to \mathbb{R}^{n}$ définie par $(x_{1}, \ldots, x_{n-1}, x_{n}) \mapsto (x_{1}, \ldots, x_{n-1}, 0)$. Nous avions trouvé deux valeurs propres 0 et 1.

Pour la valeur propre 0, nous avions un seul vecteur propre $e_n = (0, \ldots, 0, 1)$, ainsi $E_0 = \mathbb{R}e_n$. Pour la valeur propre 1, nous avions trouvé $n-1$ vecteurs propres linéairement indépendants $e_1 = (1, 0, 0, \ldots)$, $e_2 = (0, 1, 0, \ldots)$, ..., $e_{n-1} = (0, \ldots, 0, 1, 0)$. Plus précisément,

$$
E_{1} = \operatorname{Ker} (f - \mathrm{id}_{\mathbb {R}^{n}}) = \operatorname{Vect} (e_{1}, \dots , e_{n - 1}) = \left\{(x_{1}, x_{2}, \dots , x_{n - 1}, 0) \in \mathbb {R}^{n} \mid x_{1}, \dots , x_{n - 1} \in \mathbb {R} \right\} = \mathbb {R}^{n - 1} \times \{0 \}.
$$

Nous avons bien

$$
\mathbb {R}^{n} = E_{0} \oplus E_{1} = (\mathbb {R} e_{n}) \oplus (\mathbb {R}^{n - 1} \times \{0 \}).
$$

Preuve du théorème 1. Pour chaque $1 \leqslant i \leqslant r$, soit $v_i \in E_{\lambda_i}$. On suppose $v_1 + \cdots + v_r = 0$, et nous allons montrer par récurrence qu'alors $v_1 = 0, v_2 = 0, \ldots, v_r = 0$. Si $r = 1$, c'est vérifié. Fixons $r \geqslant 2$ et supposons notre assertion vraie pour les familles de $r - 1$ vecteurs. Soit une famille qui vérifie

$$
\nu_{1} + \nu_{2} + \dots + \nu_{r - 1} + \nu_{r} = 0.\tag{1}
$$

(1)

Par composition par l'application linéaire f,

$$
f (v_{1}) + f (v_{2}) + \dots + f (v_{r - 1}) + f (v_{r}) = 0.
$$

Mais comme $v_{i} \in E_{\lambda_{i}}$ alors $f(v_{i}) = \lambda_{i}v_{i}$ et donc :

$$
\lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{r - 1} \nu_{r - 1} + \lambda_{r} \nu_{r} = 0.\tag{2}
$$

(2)

À partir des équations (1) et (2), on calcule l'expression (2) - $\lambda_r(1)$ :

$$
(\lambda_{1} - \lambda_{r}) v_{1} + (\lambda_{2} - \lambda_{r}) v_{2} + \dots + (\lambda_{r - 1} - \lambda_{r}) v_{r - 1} = 0
$$

<!-- p. 5 -->
(le vecteur $v_{r}$ n'apparaît plus dans cette expression). On applique l'hypothèse de récurrence à la famille de n-1 vecteurs $(\lambda_{1}-\lambda_{r})v_{1},\ldots,(\lambda_{r-1}-\lambda_{r})v_{r-1}$, ce qui implique que tous ces vecteurs sont nuls :

$$
(\lambda_{1} - \lambda_{r}) v_{1} = 0 \qquad \ldots \qquad (\lambda_{r - 1} - \lambda_{r}) v_{r - 1} = 0
$$

Comme les valeurs propres sont distinctes, alors $\lambda_{i}-\lambda_{r}\neq0$ (pour $i=1,\ldots,r-1$ ). Ainsi

$$
\nu_{1} = 0 \qquad \ldots \qquad \nu_{r - 1} = 0.
$$

L'équation (1) implique en plus

$$
\nu_{r} = 0.
$$

Cela termine la récurrence.

### 1.4. Rappels sur les sommes directes

Il faut bien comprendre le vocabulaire suivant. On commence par le cas de deux sous-espaces.

Définition 3.

## L22 p. 6, lignes 365-383
(a) Si $\lambda$ est valeur propre pour $f$ et pour $g$, alors $\lambda$ est valeur propre pour $f + g$.

(b) Si v est vecteur propre pour f et pour g, alors v est vecteur propre pour $f + g$.

(c) Si $\lambda$ est valeur propre pour $f$, alors $\mu \cdot \lambda$ est valeur propre pour $\mu \cdot f$ (pour $\mu \in \mathbb{K}^*$ ).

(d) Si v est vecteur propre pour f, alors $\mu \cdot v$ est vecteur propre pour $\mu \cdot f$ (pour $\mu \in K^{*}$ ).

4. Montrer (sans utiliser le cours) que si $\lambda$ et $\mu$ sont deux valeurs propres distinctes d'un endomorphisme $f: E \to E$ alors $E_{\lambda} \cap E_{\mu} = \{0\}$.

5. Montrer que si $f: E \to E$ est un endomorphisme vérifiant $f^2 = f$ (c'est-à-dire, pour tout $x \in E$, $f(f(x)) = f(x)$ ) alors $E_0 = \operatorname{Ker} f$ et $E_1 = \operatorname{Im} f$.

<!-- p. 7 -->
### 2. Polynôme caractéristique

Le polynôme caractéristique permet de trouver facilement les valeurs propres. Encore une fois, le chapitre « Valeurs propres, vecteurs propres » sur les matrices fournit de nombreux exemples.

### 2.1. Polynôme caractéristique

## L22 p. 7, lignes 418-457
$$

Démonstration.

$$
\begin{array}{r l} \lambda \text {est une valeur propre de} f & \iff \exists v \in E \setminus \{0 \}, f (v) = \lambda v \\ & \iff \operatorname{Ker} (f - \lambda \operatorname{id}_{E}) \neq \{0 \} \\ & \iff f - \lambda \operatorname{id}_{E} \text {n'est pas injective} \\ & \iff f - \lambda \operatorname{id}_{E} \text {n'est pas bijective} \\ & \iff A - \lambda I_{n} \text {n'est pas invertible} \\ & \iff \det (A - \lambda I_{n}) = 0 \\ & \iff \chi_{f} (\lambda) = 0 \end{array}
$$

Noter que l'équivalence entre « $f - \lambda$ id $_{E}$ non injective » et « $f - \lambda$ id $_{E}$ non bijective » repose sur le fait que : (a) $f - \lambda$ id $_{E}$ est un endomorphisme (il va de E dans lui-même) et (b) E est de dimension finie.

<!-- p. 8 -->
### Exemple 7.

Si D est la matrice diagonale

$$
D = \left( \begin{array}{cccc} \lambda_{1} & 0 & \dots & 0 \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right)
$$

alors $\chi_{D}(X)=(\lambda_{1}-X)\cdots(\lambda_{n}-X)$ et donc les $\lambda_{i}$ sont les racines de $\chi_{D}(X)$ et aussi les valeurs propres de D.

### Exemple 8.

Soit $E$ un $\mathbb{C}$ -espace vectoriel de dimension finie. Soit $f:E\to E$ une symétrie, c'est-à-dire un endomorphisme qui vérifie $f^{2}=-f$. Montrons que le polynôme caractéristique est de la forme $\chi_{f}(X)=\pm X^{a}(X+1)^{b}$ avec $a,b\geqslant0$.

Pour cela, cherchons quelle peut être une valeur propre de $f$. Soit $\lambda \in \mathbb{K}$ une valeur propre, et soit $v \in E \setminus \{0\}$ un vecteur propre associé. Alors :

$$
\begin{array}{r l} f (v) = \lambda v & \Longrightarrow f \big (f (v) \big) = f (\lambda v) \\ & \Longrightarrow - f (v) = \lambda f (v) \qquad \text {car} f^{2} = -f \\ & \Longrightarrow - \lambda v = \lambda^{2} v \qquad \text {car} v \text {vecteur propre} \\ & \Longrightarrow - \lambda = \lambda^{2} \qquad \text {car} v \text {non nul} \\ & \Longrightarrow \lambda (\lambda + 1) = 0 \\ & \Longrightarrow \lambda = 0 \quad \text {ou} \quad \lambda = -1 \end{array}
$$

Conséquence : les seules valeurs propres possibles sont 0 ou -1. Par la proposition 3, les seules racines possibles de $\chi_f(X)$ sont 0 et -1. Donc $\chi_f(X) = \alpha X^a (X + 1)^b$ où $\alpha \in \mathbb{C}^*$, $a, b \geqslant 0$. Nous verrons juste après que le coefficient dominant est $\pm 1$. Ainsi $\chi_f(X) = \pm X^a (X + 1)^b$.

### 2.3. Coefficients du polynôme caractéristique

### Proposition 4.

Soit E un K-espace vectoriel de dimension n. Soit $f : E \to E$ un endomorphisme. Soit A la matrice de f dans une base B. Le polynôme caractéristique de f est de degré n et vérifie :

$$

## L23 p. 1, lignes 1-35
<!-- p. 1 -->
```txt
Proposition 3.1 — Les propositions suivantes sont équivalentes :
(i) λ est une valeur propre de u ;
(ii) l'endomorphisme λidE - u n'est pas injectif.
```

## Résumé de cours

Dans tout ce chapitre, K désigne l'ensemble R ou C.

### Éléments propres

### ♦ Valeurs propres d'un endomorphisme

Soit $E$ un $\mathbb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$.

Définition : Un scalaire $\lambda\in\mathbb{K}$ est une valeur propre de $u$ s'il existe un vecteur $x$ de $E$ tel que :
(i) $x\neq0$ ;

(ii) $u(x) = \lambda x.$

Commentaire ▷ L'ensemble des valeurs propres de u est appelé le spectre de u, que l'on note Sp(u).

Commentaire ▷ Si E est de dimension finie, on sait que, $\lambda id_{E} - u$ n'est pas injectif, est équivalent à, $\lambda id_{E} - u$ n'est pas bijectif. Et par conséquent :

<table><tr><td> $\lambda \in \text{Sp}(u)$ </td><td> $\Longleftrightarrow$ </td><td> $\det(\lambda \text{id}_E - u) = 0$ </td></tr></table>

Théorème 3.2 — Soit u un endomorphisme d'un K-espace vectoriel E de dimension finie égale à n. La fonction $x \mapsto \det(x \operatorname{id}_{E} - u)$ est polynomiale, unitaire de degré n.

Définition : On appelle polynôme caractéristique de u, et l'on note $\chi_{u}$, le polynôme

$\chi_{u}(X) = \det (X\mathrm{id}_{E} - u).$

Commentaires ▷ Supposons que E soit de dimension n. Si B est une base de E et si $A = (a_{ij})$ est la matrice de u dans B. On a :

## L23 p. 2, lignes 72-115
Commentaire ▷ Le polynôme caractéristique d'une matrice de $\mathcal{M}_{n}(\mathbb{K})$ est un polynôme de degré $n$, de coefficient dominant égal à 1. Une matrice de $\mathcal{M}_{n}(\mathbb{K})$ admet au maximum $n$ valeurs propres deux à deux distinctes.

Proposition 3.4 — Soient $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes : (i) $\lambda$ est une valeur propre de $A$; (ii) $\lambda$ est une racine du polynôme caractéristique de $A$; (iii) $\lambda$ est une valeur propre de $v$, endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$; (iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$.

Proposition 3.5 — Deux matrices semblables ont le même polynôme caractéristique.

Commentaire ▷ En particulier, deux matrices semblables ont le même spectre.

♦ Vecteurs propres d'un endomorphisme, sous-espace propre

Soit $E$ un $\mathbb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$.

Définition : On dit qu'un vecteur x de E est un vecteur propre de u lorsque :

(i)  $x \neq 0;$

(ii) il existe $\lambda\in\mathbb{K}$ tel que $u(x)=\lambda x$. Ce scalaire $\lambda$ (nécessairement unique) est appelé la valeur propre associée à $x$ ; $x$ est un vecteur propre associé à la valeur propre $\lambda$.

Commentaires ▷ Un vecteur non nul x est un vecteur propre de u si et seulement si la droite vectorielle Vect(x) est stable par u.

▷ Si x est un vecteur propre de u associé à la valeur propre $\lambda$, alors x est un vecteur non nul appartenant à $\ker(u - \lambda \operatorname{id}_{E})$. Cela motive la définition suivante.

<!-- p. 3 -->
$$
E, \lambda
$$

Definition : Soit u un endomorphisme d'un K-espace vectoriel E, λ une valeur propre de u. Le sous-espace propre associé à λ est l'ensemble noté  $E_{\lambda}(u)$, défini par:

[ E_{\lambda}(u) = \ker(u - \lambda \operatorname{id}_{E}) = \{x \in E, u(x) = \lambda x\} ]

Commentaire ▷ L'ensemble  $E_{\lambda}(u)$  est donc formé du vecteur nul 0E et de l'ensemble des vecteurs propres de u associés à la valeur propre λ. C'est un sous-espace vectoriel de E, et puisque un vecteur propre est non nul par définition, on a toujours :  $\dim(E_{\lambda}(u)) \geqslant 1$.

Théorème 3.6 — Soit u un endomorphisme d'un K-espace vectoriel E. Alors toute famille finie de vecteurs propres de u associés à des valeurs propres distinctes deux à deux est libre.

Corollaire 3.7 — Une somme finie de sous-espaces propres associés à des valeurs propres distinctes deux à deux est directe.

♦ Vecteurs propres d'une matrice

Soit  $A \in \mathcal{M}_{n}(\mathbb{K})$,  $n \geqslant 1$.

Définition : Une matrice colonne  $X \in \mathcal{M}_{n,1}(\mathbb{K})$  est un vecteur propre de A lorsque :

(i)  $X \neq 0$ ;

## L23 p. 7, lignes 312-391
et

$$
\det (A) = \prod_{i = 1}^{p} \lambda_{i}^{n_{i}}
$$

<!-- p. 8 -->
## Méthodes

- Comment déterminer les valeurs propres de $u \in \mathcal{L}(E)$ si $E$ est de dimension infinie

Méthode 3.1 — On revient à la définition d'une valeur propre, et on résout l'équation aux éléments propres $u(x)=\lambda x$. Pour cela, on peut procéder par analyse-synthèse.

▶ Analyse - On suppose que le scalaire $\lambda$ est une valeur propre de u, on cherche une (des) condition(s) nécessaire(s) à l'existence d'un vecteur x non nul vérifiant $u(x) = \lambda x$.

- Synthèse - On vérifie que les conditions obtenues sont suffisantes, c'est-à-dire que $x$ est un vecteur non nul de $E$ vérifiant $u(x) = \lambda x$.

Mise en œuvre : exercice 3.4 et exercice 3.10.

Exemple 3.1 - Déterminer les valeurs propres de l'endomorphisme u de $\mathbb{R}[X]$ défini par :

$$
\forall P \in \mathbb {R} [ X ], \quad u (P) = (X^{2} - X) P (1) + (X^{2} + X) P (-1).
$$

$\triangleright$ Analyse - Soit $\lambda \in \mathbb{R}$. Supposons que $\lambda$ soit une valeur propre de $u$. Il existe alors un polynôme $P$ non nul tel que $u(P) = \lambda P$ soit :

$$
\bigl (P (1) + P (-1) \bigr) X^{2} - \bigl (P (1) - P (-1) \bigr) X = \lambda P.\tag{*}
$$

(*)

À ce stade, on distingue deux cas suivant que λ soit nul ou non.

$\diamond \mathrm{Si}\lambda = 0$ ,puisque $(X,X^2)$ est libre dans $\mathbb{R}[X]$ on a :

$$
\left\{ \begin{array}{l} P (1) + P (-1) = 0 \\ P (1) - P (-1) = 0 \end{array} \right. \quad \Longleftrightarrow \quad P (1) = P (-1) = 0.
$$

Le polynôme P admet 1 et -1 comme racines donc il existe un polynôme Q non nul tel que $P = (X - 1)(X + 1)Q$.

$\diamond \mathrm{Si} \lambda \neq 0$, alors $P = \frac{(P(1) + P(-1))X^2 - (P(1) - P(-1))X}{\lambda}$ et $P \in \operatorname{Vect}(X, X^2)$. Il existe ainsi $(a, b) \neq (0, 0)$ tel que: $P = aX^2 + bX$. La relation (\*) s'écrit alors:

$$
2 a X^{2} - 2 b X = \lambda (a X^{2} + b X).
$$

On en déduit que : $\begin{cases}a(\lambda-2)=0\\b(\lambda+2)=0\end{cases}$. Puisque $(a,b)\neq0$, le système précédent est équivalent à :

$$
\left\{ \begin{array}{l} a \neq 0 \\ \lambda = 2 \\ b = 0 \end{array} \right. \quad \text {ou} \quad \left\{ \begin{array}{l} b \neq 0 \\ \lambda = -2. \\ a = 0 \end{array} \right.
$$

Finalement, les valeurs propres possibles de $u$ sont 0, 2 et $-2$.

<!-- p. 9 -->
▷ Synthèse - Vérifions que 0, 2 et -2 sont valeurs propres de u.

◇Soit Q un polynôme non nul et posons $P = (X - 1)(X + 1)Q$. Puisque $P(1) = P(-1) = 0$, on a $u(P) = 0$. Ainsi 0 est valeur propre de u.

$\diamond$ On a $u(X^2) = 2X^2$, donc 2 est valeur propre de $u$.

◇ On a $u(X) = -2X$ donc -2 est valeur propre de u.

En résumé, on a prouvé que $\mathrm{Sp}(u)=\left\{0,2,-2\right\}$ et de plus on a établi que :

$$
E_{0} (u) = \left\{(X^{2} - 1) Q \mid Q \in \mathbb {R} [ X ] \right\}, \quad E_{2} (u) = \operatorname{Vect} (X^{2}), \quad E_{-2} (u) = \operatorname{Vect} (X).
$$

- Comment déterminer les éléments propres de $u \in \mathcal{L}(E)$ si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n$

Méthode 3.2 — On détermine la matrice A de u dans une base de E.

▶ On calcule le polynôme caractéristique de $u : \chi_{u}(X) = \det(XI_{n} - A)$.

▶ On détermine ses racines dans K.

## L23 p. 10, lignes 430-493
$$

On en déduit que $E_{2}(A)$ est de dimension 2. De plus, en posant $X_{1}=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}$ et $X_{2}=\begin{pmatrix}0\\3\\0\\1\end{pmatrix}$, on définit une famille libre de $E_{2}(A)$ et donc une base de $E_{2}(A)$. Ainsi, on a :

$$
E_{2} (u) = \operatorname{Vect} \left(3 E_{11} + E_{21}, 3 E_{12} + E_{22}\right) = \operatorname{Vect} \left(\left( \begin{array}{cc} 3 & 0 \\ 1 & 0 \end{array} \right), \left( \begin{array}{cc} 0 & 3 \\ 0 & 1 \end{array} \right)\right).
$$

### Comment justifier que $\lambda\in\mathbb{K}$ est valeur propre de $u\in\mathcal{L}(E)$

- Méthode 3.3 — ▶ On détermine un vecteur x non nul vérifiant $u(x) = \lambda x$.

- On établit que l'endomorphisme $u - \lambda \operatorname{id}_E$ n'est pas injectif.

- Si $E$ est de dimension finie, on montre que $\lambda$ est racine du polynôme caractéristique de $u$, ce qui revient à établir que $\det(\lambda \operatorname{id}_E - u) = 0$.

Exemple 3.3 - Soit $a \in \mathbb{K}$ et u l'endomorphisme de $\mathbb{K}^3$ canoniquement associé à la matrice

$$
A = \left( \begin{array}{ccc} 1 & -1 & 0 \\ a & -1 & 1 \\ 0 & 1 + a & 3 \end{array} \right).
$$

Déterminer la valeur de a pour que 2 soit valeur propre de u.

2 est valeur propre de u si et seulement si $\chi_{u}(2)=\det(2I_{3}-A)=0$.

Or $\det(2I_{3}-A)=-(4+2a)$, ainsi 2 est valeur propre de u si et seulement si a=-2.

### Comment justifier que $x \in E$ est vecteur propre de $u \in \mathcal{L}(E)$

Méthode 3.4 — On commence par vérifier que x est non nul.

▶ On établir ensuite que les vecteurs x et $u(x)$ sont colinéaires. On a plusieurs possibilités :

◆ on calcule $u(x)$ et on montre qu'il existe un scalaire $\lambda$ tel que $u(x) = \lambda x$ ;

◆ on montre que $\operatorname{Vect}(x)$ est stable par u.

Exemple 3.4 - Soit $A = \begin{pmatrix} 5 & -1 & 1 \\ -1 & 3 & 1 \\ -1 & 1 & 3 \end{pmatrix}$ et soit $u$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $A$. Justifier que $x = (-1, -2, 1)$ est un vecteur propre de $u$.

<!-- p. 11 -->
▷ Le vecteur x est non nul.

▷ Le vecteur x est non fini.
▷ On a $A\begin{pmatrix}-1\\-2\\1\end{pmatrix}=\begin{pmatrix}-2\\-4\\2\end{pmatrix}$, ainsi $u(x)=2x$. Finalement x est un vecteur propre de u associé à la valeur propre 2.

Exemple 3.5 - Soit $f$ un endomorphisme d'un C-espace vectoriel $E$, $\lambda$ une valeur propre de $f$ et $g$ un endomorphisme de $E$ commutant avec $f$. On suppose que $\dim (E_{\lambda}(f)) = 1$. Montrer que si $x$ est un vecteur propre de $f$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur propre de $g$.

$\triangleright$ Puisque $x$ est non nul, alors $(x)$ est une base de $E_{\lambda}(f)$ et donc $E_{\lambda}(f) = \operatorname{Vect}(x)$. $\triangleright$ Montrons que $E_{\lambda}(f)$ est stable par $g$. Soit $y \in E_{\lambda}(f)$. Montrons que $g(y) \in E_{\lambda}(f)$. Puisque $f$ et $g$ commutent, on a, par linéarité de $g$ :

$$
f (g (y)) = g (f (y)) = g (\lambda y) = \lambda g (y).
$$

Finalement $g(y) \in E_{\lambda}(f)$ et $E_{\lambda}(f) = \text{Vect}(x)$ est stable par g.
▷ On en déduit que x est un vecteur propre de g.

- Comment prouver qu'une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ (ou qu'un endomorphisme) est diagonalisable

```txt
□ Méthode 3.5 — On applique l'une des propositions du théorème 3.14 ou la proposition 3.15, pour cela :
▶ on détermine le polynôme caractéristique de A ;
▶ on vérifie qu'il est scindé sur K ;
▶ on recherche la dimension de chaque sous-espace propre que l'on compare avec l'ordre de multiplicité de la valeur propre.

## L24 p. 2, lignes 33-251
Dans ce chapitre, E est un espace vectoriel de dimension quelconque sur un sous-corps $\mathbb{K}$ de C. On se limite dans la pratique au cas où $\mathbb{K}$ est IR ou C.

On étudie, dans ce chapitre, des endomorphismes de E et, en particulier lorsque E est de dimension finie, on cherche, si c'est possible, une base de E dans laquelle un tel endomorphisme possède une matrice simple : diagonale, voire triangulaire.

Cela revient, pour une matrice carrée donnée, à chercher une matrice diagonale ou triangulaire qui lui est semblable.

### I Éléments propres

### 1 Éléments propres d'un endomorphisme

Soit $u\in \mathcal{L}(E)$

### Définition 1

- On dit que $\lambda \in \mathbb{K}$ est valeur propre de $u$ s'il existe un vecteur non nul $x \in E$ tel que $u(x) = \lambda x$.

- On dit que $x \in E$ est un vecteur propre de $u$ associé à la valeur propre $\lambda \in \mathbb{K}$ s'il est non nul et vérifie $u(x) = \lambda x$.

- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, le sous-espace propre de $u$ associé à la valeur propre $\lambda$ est :

$$
E_{\lambda} (u) = \operatorname{Ker} (u - \lambda \operatorname{Id}_{E}) = \left\{x \in E: u (x) = \lambda x \right\}.
$$

### Remarques

- Un vecteur propre n'est associé qu'à une seule valeur propre.

- Une droite vectorielle est stable par $u$ si, et seulement si, elle est engendrée par un vecteur propre de $u$.

- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, les vecteurs propres associés à la valeur propre $\lambda$ sont les vecteurs non nuls de $E_{\lambda}(u)$. En particulier, si $E = \{0\}$, il n'y a aucun vecteur propre et donc aucune valeur propre.

- Plus généralement, on notera $E_{\lambda}(u) = \operatorname{Ker}(u - \lambda \operatorname{Id}_E)$ pour tout $\lambda \in \mathbb{K}$. Il est non réduit à $\{0\}$ si, et seulement si, $\lambda$ est valeur propre de $u$.

<!-- p. 3 -->
- Lien avec le noyau. On a $E_0(u) = \text{Ker } u$, donc l'endomorphisme $u$ admet 0 pour valeur propre si, et seulement s'il n'est pas injectif. Plus généralement, $\lambda$ est valeur propre de $u$ si, et seulement si, $u - \lambda \text{Id}_E$ n'est pas injectif.

- Lien avec l'image. Tout sous-espace propre associé à une valeur propre non nulle est inclus dans Im u.

En effet, si $\lambda \neq 0$ et si $x \in \operatorname{Ker}(u - \lambda \operatorname{Id}_E)$, alors $x = u\left(\frac{x}{\lambda}\right)$, donc $x \in \operatorname{Im} u$.

- Pour tout $(\lambda, \mu) \in \mathbb{K}^2$, on a :

$$
E_{\lambda} (u + \mu \operatorname{Id}_{E}) = \operatorname{Ker} \left((u + \mu \operatorname{Id}_{E}) - \lambda \operatorname{Id}_{E}\right) = \operatorname{Ker} \left(u - (\lambda - \mu) \operatorname{Id}_{E}\right) = E_{\lambda - \mu} (u),
$$

donc $\lambda$ est valeur propre de $u + \mu$ Id $_{E}$ si, et seulement si, $\lambda - \mu$ est valeur propre de u.

Point méthode Pour rechercher les éléments propres d'un endomorphisme $u$ (valeurs propres et sous-espaces propres associés) on peut résoudre l'équation $u(x) = \lambda x$ appelée équation aux éléments propres.

### Ex. 1. Endomorphismes remarquables

Homothétie. Tout vecteur non nul est vecteur propre de l'homothétie $\lambda\mathrm{Id}_{E}$ pour la valeur propre $\lambda$. Par suite, si $E \neq \{0\}$, cette homothétie admet $\lambda$ pour unique valeur propre et le sous-espace propre associé est $E$. Rappelons la réciproque classique suivante (cf. exercice 2.15 de la page 75): si $u$ est un endomorphisme de $E$ tel que $\forall x \in E \quad \exists \lambda \in \mathbb{K} \quad u(x) = \lambda x$, alors $u$ est une homothétie.

Rotation. On a vu dans le chapitre précédent (cf. exemple 22 de la page 57) qu'une rotation du plan euclidien IR $^{2}$ d'angle non multiple de π ne stabilisait aucune droite. Elle n'a donc ni valeur propre, ni vecteur propre.

Projection. Soit $p \in \mathcal{L}(E)$ un projecteur.

Si $\lambda$ est une valeur propre non nulle, alors $E_{\lambda}(p) \subset \operatorname{Im} p$ (voir « lien avec l'image » ci-dessus) donc $\lambda = 1$ puisque $p$ coïncide avec l'identité sur son image. Il ne peut donc y avoir que deux valeurs propres, 0 et 1, avec :

$$
E_{0} (p) = \operatorname{Ker} p \qquad \text {et} \qquad E_{1} (p) = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \operatorname{Im} p.
$$

Réciproquement, si $p \neq Id_{E}$ et $p \neq 0$, on a Ker $p \neq \{0\}$ et $\operatorname{Im} p \neq \{0\}$, donc 0 et 1 sont les valeurs propres de p.

Symétries. Soit $F$ et $G$ supplémentaires dans $E$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$.

Rappelons que, si $p$ est le projecteur d'image $F$ et de noyau $G$, on a $s = 2p - \mathrm{Id}_E$. Ainsi la relation $s(x) = \lambda x$ équivaut à $p(x) = \frac{\lambda + 1}{2} x$.

On déduit de ce qui a été prouvé sur les projections que, si $s \neq \pm Id_{E}$, alors s admet pour valeurs propres 1 et -1 et que les sous-espaces propres associés sont respectivement F et G.

<!-- p. 4 -->
### Chapitre 3. Réduction des endomorphismes

Endomorphismes nilpotents. Un endomorphisme nilpotent $u$ n'admet que 0 pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N} \quad u^k(x) = \lambda^k x$.

En prenant k tel que $u^{k}=0$, cela donne $\lambda^{k}=0$ puisque $x\neq0$, donc $\lambda=0$.

Réciproquement, si $E \neq \{0\}$, 0 est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

Ex. 2. Soit $E = \mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.

Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_{\lambda}: t \mapsto \exp(\lambda t)$.

En conclusion, tout $\lambda\in\mathbb{K}$ est valeur propre de $D$ et $E_{\lambda}(D)=\mathrm{Vect}\left(e_{\lambda}\right)$.

Ex. 3. Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :

$$
T \left(\left(u_{n}\right)_{n \in \mathbb {N}}\right) = \left(v_{n}\right)_{n \in \mathbb {N}} \quad \text { avec } \quad \forall n \in \mathbb {N} \quad v_{n} = u_{n + 1}.
$$

Un scalaire $\lambda$ est valeur propre de $T$ si, et seulement si, l'équation $T(u) = \lambda u$ a une solution non nulle dans $E$. Or $T(u) = \lambda u$ équivaut à :

$$
\forall n \in \mathbb {N} u_{n + 1} = \lambda u_{n},
$$

donc $E_{\lambda}(T)$ est l'ensemble des suites géométriques de raison $\lambda$.

En conclusion, tout $\lambda \in \mathbb{IK}$ est valeur propre de $T$, le sous-espace propre associé étant la droite vectorielle engendrée par la suite géométrique $(\lambda^n)_{n \in \mathbb{N}}$.

Rappelons que, pour $\lambda = 0$, on a $(\lambda^n)_{n\in \mathbb{N}} = (\delta_{0,n})_{n\in \mathbb{N}} = (1,0,0,\ldots)$.

Ex. 4. Soit $E = \mathbb{K}[X]$ et $u \in \mathcal{L}(E)$ défini par $u(P) = XP$.

Un scalaire $\lambda$ est valeur propre de $u$ si, et seulement si, l'équation $XP = \lambda P$ a une solution non nulle dans $E$.

Or, pour $P \neq 0$, on a :

$$
\deg (X P) = 1 + \deg (P) \in \mathbb {N} \quad \text {et} \quad \deg (\lambda P) = \left\{ \begin{array}{l l} \deg (P) & \text {si} \quad \lambda \neq 0 \\ -\infty & \text {si} \quad \lambda = 0, \end{array} \right.
$$

ce qui rend l'égalité $XP = \lambda P$ impossible puisque $\deg(\lambda P) < \deg(XP)$.

En conclusion, u n'a pas de valeur propre.

### 2 Propriétés

### Proposition 1

Si deux endomorphismes commutent, les sous-espaces propres de l'un sont stables par l'autre.

-Démonstration page 123.

Le résultat suivant est immédiat par définition d'un sous-espace propre.

<!-- p. 5 -->
### Proposition 2

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, les valeurs propres de l'endomorphisme $u_{F}$ induit par $u$ sur $F$ sont les valeurs propres $\lambda$ de $u$ telles que $E_{\lambda}(u) \cap F \neq \{0\}$. On a alors :

$$
E_{\lambda} (u_{F}) = E_{\lambda} (u) \cap F.
$$

Proposition 3

Si $\lambda_1, \ldots, \lambda_p$ sont des valeurs propres de $u$ deux à deux distinctes, alors les sous-espaces propres associés $E_{\lambda_1}(u), \ldots, E_{\lambda_p}(u)$ sont en somme directe.

Démonstration page 123

Principe de démonstration.

Appliquer le lemme de décomposition des noyaux à $P = (X - \lambda_{1}) \cdots (X - \lambda_{p})$.

### Corollaire 4

Exo 3.2

Toute famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre.

Exo 3.3

Démonstration. Ce sont des vecteurs non nuls appartenant à des sous-espaces vectoriels en somme directe (cf. exemple 5 de la page 47).

Ex. 5. En reprenant l'exemple 2 de la page précédente, on voit que, si $\lambda_{1},\ldots,\lambda_{n}$ sont des scalaires deux à deux distincts, la famille de fonctions $(e_{\lambda_{1}},\ldots,e_{\lambda_{n}})$ est une famille libre de $\mathcal{C}^{\infty}$ (IR, IK) (on a noté $e_{\lambda}$ la fonction définie par $e_{\lambda}:t\mapsto e^{\lambda t}$ ).

Ainsi, la famille $(e_{\lambda})_{\lambda \in \mathbb{K}}$ est libre.

Ex. 6. En reprenant l'exemple 3 de la page ci-contre, on voit que, si $\lambda_1, \ldots, \lambda_p$ sont des scalaires deux à deux distincts, la famille de suites géométriques $\left((\lambda_1^n)_{n \in \mathbb{N}}, \ldots, (\lambda_p^n)_{n \in \mathbb{N}}\right)$ est libre dans $\mathbb{K}^{\mathbb{N}}$. Ainsi, la famille $\left((\lambda^n)_{n \in \mathbb{N}}\right)_{\lambda \in \mathbb{K}}$ est libre.

### 3 Cas de la dimension finie

Corollaire 5

Si E est de dimension finie et si $\lambda_{1},\ldots,\lambda_{p}$ sont des valeurs propres de u deux à deux distinctes, alors :

$$
\sum_{i = 1}^{p} \dim E_{\lambda_{i}} (u) \leqslant \dim E.
$$

Démonstration. En effet, les $E_{\lambda_{i}}(u)$ étant en somme directe, on a (voir page 49):

$$
\sum_{i = 1}^{p} \dim E_{\lambda_{i}} (u) = \dim \bigoplus_{i = 1}^{p} E_{\lambda_{i}} (u) \leqslant \dim E.
$$

### Définition 2

Si $u$ est un endomorphisme d'un espace vectoriel de dimension finie, l'ensemble des valeurs propres de $u$ est appelé le spectre de $u$. On le note $\mathrm{Sp}(u)$.

<!-- p. 6 -->
### Chapitre 3. Réduction des endomorphismes

Attention Il arrive parfois que l'on parle du spectre d'un endomorphisme $u$ en dimension infinie : il s'agit alors de l'ensemble des scalaires $\lambda$ tels que $u - \lambda \mathrm{Id}_E$ soit non $bijectif$, alors que les valeurs propres de $u$ sont les scalaires $\lambda$ tels que $u - \lambda \mathrm{Id}_E$ soit non $injectif$. Les éléments du spectre sont appelés les valeurs spectrales de $u$.

Ex. 7. On a vu à l'exemple 4 de la page 94 que l'endomorphisme $u: P \mapsto XP$ de $\mathbb{K}[X]$ n'admettait pas de valeur propre. En particulier, 0 n'est pas valeur propre de $u$ et pourtant $u$ est non bijectif puisque son image est contenue dans l'hyperplan d'équation $P(0) = 0$ (0 est donc valeur spectrale de $u$ ).

### Çorollaire 6

Le spectre d'un endomorphisme d'un espace vectoriel de dimension n a au plus n éléments.

Démonstration. D'après le corollaire 4 de la page précédente, à toute famille de p valeurs propres deux à deux distinctes on peut associer une famille libre de p vecteurs propres. □

### 4 Éléments propres d'une matrice carrée

Soit $A\in \mathcal{M}_n(\mathbb{K})$

### Définition 3

Les éléments propres de A sont les éléments propres de son endomorphisme canoniquement associé. Plus précisément :

## L24 p. 6, lignes 263-283
- l'ensemble des valeurs propres de $A$ est appelé le spectre de $A$ et noté $\operatorname{Sp}(A)$.

Exo 3.4

Remarque Le scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_{n}$ est non invertible, c'est-à-dire si, et seulement si, $\operatorname{rg}(A - \lambda I_n) < n$.

De plus, d'après le théorème du rang, $\dim E_{\lambda}(A) = n - \operatorname{rg}(A - \lambda I_{n})$.

### Corollaire 7

Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ admet au plus n valeurs propres.

Démonstration. Le corollaire 6 nous donne le résultat pour l'endomorphisme canoniquement associé à $A$.

Point méthode Pour rechercher les éléments propres d'une matrice A, on peut résoudre l'équation $AX = \lambda X$ appelée équation aux éléments propres.

<!-- p. 7 -->
Remarque On verra comment, à l'aide du polynôme caractéristique ou d'un polynôme annulateur, obtenir les valeurs propres d'une matrice sans résolution de système.

## L24 p. 16, lignes 707-725
### Chapitre 3. Réduction des endomorphismes

### Proposition 19

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors le polynôme caractéristique de l'endomorphisme induit par $u$ sur $F$ divise $\chi_{u}$.

-Démonstration page 123.

### Remarques

- On a donc, en particulier, l'inclusion $\mathrm{Sp}(u_F) \subset \mathrm{Sp}u$.

- Le polynôme caractéristique d'un endomorphisme $u$ stabilisant les sous-espaces vectoriels d'une décomposition $E = E_1 \oplus \cdots \oplus E_p$ est :

$$
\chi_{u} = \prod_{i = 1}^{p} \chi_{u_{i}},
$$

où, pour tout $i \in [1,p]$, $u_i$ est l'endomorphisme induit par $u$ sur $E_i$.

## L24 p. 21, lignes 1002-1018
De même, lorsque $A \in \mathcal{M}_n(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda \operatorname{Id}_{\mathbb{K}^n}$, c'est-à-dire si, et seulement si, $A = \lambda I_n$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

### Ex. 30. Considérons la matrice complexe $A = \left( \begin{array}{cccc}0 & 1 & 0 & 0\\ 1 & k & 1 & 1\\ 0 & 1 & 0 & 0\\ 0 & 1 & 0 & 0 \end{array} \right)$

Notons $u$ l'endomorphisme de $\mathbb{C}^{4}$ associé à la matrice $A$ dans la base canonique $(e_{1}, e_{2}, e_{3}, e_{4})$. Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_{2}, e_{0})$, où $e_{0} = e_{1} + ke_{2} + e_{3} + e_{4}$. Dans une base de $\mathbb{C}^{4}$ obtenue en complétant $(e_{2}, e_{0})$, l'endomorphisme $u$ a pour matrice :

$$

## L25 p. 4, lignes 16-57
```

Proposition 4.12.— Pour tout élément P de K[X], Im P(u) et Ker P(u) sont stables par u.

Théorème 4.13.— Théorème de décomposition des noyaux —. Si les polynômes $P_1, P_2, \ldots, P_k$ sont premiers entre eux deux à deux, alors:

$\operatorname{Ker}(P_1 P_2 \ldots P_k)(u) = \operatorname{Ker} P_1(u) \bigoplus \operatorname{Ker} P_2(u) \ldots \bigoplus \operatorname{Ker} P_k(u)$.

### Valeurs propres, vecteurs propres d'un endomorphisme

Proposition 4.14.— Une droite de E est stable par un endomorphisme si, et seulement si, la restriction de cet endomorphisme à cette droite est une homothétie.

Définition : Valeur propre, vecteur propre —. Le scalaire λ est une valeur propre de l'endomorphisme u de E s'il existe un vecteur  $x \neq 0_{E}$  tel que  $u(x) = \lambda x$. Un tel vecteur x est appelé vecteur propre associé à λ.

Remarque : Le vecteur x est un vecteur propre de u si, et seulement si, il engendre une droite stable par u.

Définition : Sous-espace propre —. Si λ est une valeur propre de u, le sous-espace propre associé à λ est:

$E_{\lambda}(u) = \text{Ker}(u - \lambda Id_{E})$.

Remarque :  $0_{E}$  n'est pas un vecteur propre et pourtant  $0_{E} \in E_{\lambda}(u)$.

Proposition 4.15.— En dimension finie, λ est valeur propre de u si, et seulement si,  $u - \lambda Id_{E}$  n'est pas bijectif.

<!-- p. 5 -->
Remarque : En particulier, 0 est valeur propre d'un endomorphisme u si, et seulement si, u n'est pas un automorphisme.

Définition : En dimension finie, l'ensemble des valeurs propres d'un endomorphisme u est son spectre. Il est noté Sp(u).

Proposition 4.16.— Si les endomorphismes u et v commutent, alors les sous-espaces propres de u sont stables par v.

Théorème 4.17.— • Toute famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre.

- La somme d'une famille de sous-espaces propres associés à des valeurs propres deux à deux distinctes est directe.

Proposition 4.18.— Soit  $P \in \mathbb{K}[X]$  et  $u \in \mathcal{L}(E)$.

- Si  $u(x) = \lambda x$, alors  $P(u)(x) = P(\lambda)x$.

- Si  $\lambda$  est une valeur propre de u, alors  $P(\lambda)$  est une valeur propre de  $P(u)$.

- Si P est un polynôme annulateur de u (c'est-à-dire  $P(u) = 0_{\mathcal{L}(E)}$ ), alors toute valeur propre de u est une racine de P.

## L25 p. 5, lignes 83-99
$$
E_{-1}
$$

$$
E_{1}
$$

• Le polynôme minimal d'un projecteur $p$ non nul et différent de l'identité est $X(X-1)$. Ses valeurs propres sont 0 et 1. L'espace propre associé à 1 est $\mathrm{Im}\,p$ et celui associé à 0 est $\mathrm{Ker}\,p$. • Le polynôme minimal d'une symétrie $s$ différente de $\pm\mathrm{Id}_E$ est $(X+1)(X-1)$. Ses valeurs propres sont $-1$ et 1. Si on note $E_1$ et $E_{-1}$ les sous-espaces propres, $s$ est la symétrie par rapport à $E_1$ et parallèlement à $E_{-1}$.

### Polynôme caractéristique

Dans ce paragraphe, E désigne un K-espace vectoriel de dimension finie n.

Théorème-Définition 4.20.— Soit u un endomorphisme de E.

Si B est une base de E, Det $(XI_{n} - \text{Mat}(u, B))$ est un polynôme élément de K[X]. Il est unitaire.

## L25 p. 8, lignes 200-222
On suppose que le polynôme caractéristique de u est scindé. Alors:

a) E est somme directe des sous-espaces caractéristiques de u :  $E = \bigoplus_{\lambda \in \mathsf{Sp}(u)} N_{\lambda}(u) (*)$ ;

b) pour chaque  $\lambda \in \mathsf{Sp}(u)$,  $\dim(N_{\lambda}(u)) = m_{\lambda}$  et u induit sur  $N_{\lambda}(u)$  la somme d'une homothétie et d'un endomorphisme nilpotent;

c) il existe une base adaptée à la décomposition en somme directe (*) précédente dans laquelle u a une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire supérieur et à termes diagonaux égaux.

### Endomorphisme induit

Théorème 4.43.— Soit F un sous-espace vectoriel de E stable par  $u \in \mathcal{L}(E)$. Soit  $\hat{u}$  l'endomorphisme induit par u sur F.

Le polynôme minimal (resp. caractéristique) de  $\hat{u}$  divise le polynôme minimal (resp. caractéristique) de u.

Toute valeur propre de  $\hat{u}$  est une valeur propre de u et l'espace propre associé est l'intersection de celui de u avec  $F : \text{Ker}(\hat{u} - \lambda \text{id}_F) = F \cap \text{Ker}(u - \lambda \text{id}_E)$.

<!-- p. 9 -->
Théorème 4.44.— Si u est diagonalisable (resp. trigonalisable), alors  $\hat{u}$  est diagonalisable (resp. trigonalisable).

Proposition 4.45.— Soit E un espace vectoriel de dimension finie et une famille  $(E_{1}, E_{2}, \ldots, E_{p})$  de sous-espaces vectoriels dont E est somme directe. On suppose que l'endomorphisme u stabilise chacun des sous-espaces  $E_{j}$. On note, pour  $j \in [1, p]$,  $\hat{u}_{j}$  l'endomorphisme induit par u sur  $E_{j}$. Alors :

1) Le polynôme minimal de u est le PPCM des polynômes minimaux respectifs des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

## L25 p. 11, lignes 324-348
Ainsi $v(\operatorname{Im} u) \subset \operatorname{Im} u$.

Soit $x$ appartenant à $\operatorname{Ker} u$, alors $u(x) = 0_E$.

Il vient: $u(v(x)) = v(u(x)) = v(0_E) = 0_E$, donc $v(x) \in \text{Ker } u$.

Ainsi : $v(\text{Ker } u) \subset \text{Ker } u$.

Exemple : Montrer qu'une droite est stable par un endomorphisme si, et seulement si, la restriction de cet endomorphisme à cette droite est une homothétie.

Soit $D = \mathbb{K}v$ une droite vectorielle, $u$ un endomomorphisme.

Si $D$ est stable par $u$, alors $u(v) \in D$, donc il existe un scalaire $\lambda$ tel que: $u(v) = \lambda v$.

Alors pour tout vecteur $x = kv$ de $D$, $u(x) = ku(v) = k(\lambda v) = \lambda x$ ; donc la restriction de $u$ à $D$ est une homothétie.

Réciproquement, si la restriction à D de l'endomorphisme u est une homothétie, alors D est clairement stable par u.

Remarque : Dans un espace euclidien, on pourra penser à utiliser le résultat suivant :

(théorème 8.6, théorème 8.33) si le sous-espace V est stable par l'endomorphisme u, et si celui-ci est symétrique ou orthogonal, alors $V^{\perp}$ est stable par u.

<!-- p. 12 -->
### Comment reconnaître matriciellement la stabilité d'un sous-espace vectoriel par un endomorphisme

## L25 p. 21, lignes 552-607
- si l'endomorphisme (la matrice) n'est pas de rang $n$, alors 0 est valeur propre et, d'après le théorème du rang, le sous-espace propre associé est de dimension $n - r$, $r$ étant le rang de l'endomorphisme (la matrice);

- si le polynôme caractéristique est scindé, alors la trace de l'endomorphisme (la matrice) est la somme de ses valeurs propres, ce qui permet de trouver les valeurs propres non nulles lorsque le rang est 1 ou 2;

- si les sommes des éléments de chaque ligne d'une matrice sont toutes égales, cette somme est valeur propre et le vecteur dont toutes les coordonnées sont 1 est un vecteur propre associé.

Mise en œuvre : Tous les exercices du chapitre.

Exemple : E étant le R-espace vectoriel $C^{1}([0,1],\mathbb{R})$, trouver l'ensemble des valeurs propres de l'endomorphisme T défini par :

$$
\forall f \in E, T (f): x \mapsto \int_{0}^{x} f (t) \mathrm{d} t.
$$

$\triangleright T$ est linéaire du fait de la linéarité de l'intégrale et $T(f)$, en tant que primitive de $f$ sur $[0,1]$, est $\mathcal{C}^1$ sur ce segment: $T$ est bien un endomorphisme de $E$.

$\triangleright \lambda$ est une valeur propre de $T$ si, et seulement si, il existe une fonction non nulle $f \in E$ telle que $T(f) = \lambda f$.

Dans ce cas : $\forall x\in[0,1],T(f)(x)=\lambda f(x)$, d'où, par dérivation : $\forall x\in[0,1],f(x)=\lambda f'(x)$.

λ ne peut être nul, sinon f serait nulle, donc λ est non nul et f est nécessairement de la forme $x \mapsto k e^{\frac{x}{x}}, k \in R$.

De plus, on a, en $x = 0 : \lambda f(0) = T(f)(0) = 0$, donc k = 0 et f est nulle.

En conclusion : l'ensemble des valeurs propres de T est vide.

Exemple : Quelles sont les valeurs propres de la matrice $A = (ij)_{1 \leqslant i, j \leqslant n}$ ?

C'est une matrice de rang 1, sa j-ième colonne étant le produit par j du vecteur $\begin{pmatrix}\frac{1}{2}\\ \vdots\\ n\end{pmatrix}\in\mathcal{M}_{n,1}(\mathbb{R})$.

0 est donc une valeur propre de A d'ordre de multiplicité au moins n - 1, son sous-espace propre associé, c'est-à-dire le noyau de A, étant de dimension n - 1.

Le polynôme caractéristique $\chi_A$ de $A$ est un polynôme de $\mathbb{R}_n[X]$ factorisable par $X^{n-1}$ :

$$
\chi_{A} (X) = X^{n - 1} (X - \alpha).
$$

<!-- p. 16 -->
$\chi_{A}$ est scindé, donc $\mathrm{Tr}(A)$ est la somme des valeurs propres de A, chacune étant comptée autant de fois que son ordre de multiplicité. Or : $\mathrm{Tr}(A) = \sum_{i=1}^{n} i^{2} = \frac{n(n+1)(2n+1)}{6}$. Donc : $\mathsf{Sp}(A) = \left\{0, \frac{n(n+1)(2n+1)}{6}\right\}, 0$ étant d'ordre n-1 et $\frac{n(n+1)(2n+1)}{6}$ étant simple.

- Comment déterminer les éléments propres d'un endomorphisme ou d'une matrice

- Méthode 4.7.— On cherche, ici, les valeurs propres et les sous-espaces propres associés. Il est entendu que déterminer un sous-espace propre, c'est en donner une base.

- En dimension quelconque, on revient à la définition.

- En dimension finie n et si on connaît déjà les valeurs propres, on résout le système linéaire découlant de $u(x) = \lambda x$, c'est-à-dire : $AX = \lambda X$.

La mise en évidence de sous-espaces stables par $u$ peut simplifier les calculs en diminuant la taille des systèmes linéaires à résoudre.

Mise en œuvre : de l'exercice 4.6 à l'exercice 4.13.

Example : Déterminer les éléments propres de $A = \begin{pmatrix} a & 0 & \cdots & 0 & b \\ 0 & a & \cdots & b & 0 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & b & \cdots & a & 0 \\ b & 0 & \cdots & 0 & a \end{pmatrix} \in \mathcal{M}_{2p}(\mathbb{K})$.

Soit $u$ l'endomorphisme de $\mathbb{K}^{2p}$ canoniquement associé à $A$. On constate que: $\forall i \in [[1, p]]$, $u(e_i) = ae_i + be_{2p-i}$ et $u(e_{2p-i}) = be_i + ae_{2p-i}$.

## L26 p. 1, lignes 1-56
<!-- p. 1 -->
### Thème 3 - Réduction

Le thème de la réduction est souvent utilisé dans différents domaines des mathématiques, des sciences de l'ingénieur, de la physique, des sciences économiques, etc. Le but de la réduction est de déterminer, pour un endomorphisme d'un espace vectoriel de dimension finie ou pour une matrice carrée, une base dans laquelle on peut l'exprimer sous une forme simple (diagonale, triangulaire) afin, par exemple, de faciliter les calculs. On donnera dans ce thème des méthodes de recherche de telles bases lorsque cela est possible et quelques applications de la diagonalisation.

### [S3.1] Définition des éléments propres

### Éléments propres d'un endomorphisme

Soit $E$ un $\mathbf{K}$ -espace vectoriel de dimension quelconque et $f$ un endomorphisme de $E$.

- On dit que $\lambda \in \mathbf{K}$ est une valeur propre de $f$ s'il existe un vecteur non nul $u$ de $E$ tel que $f(u) = \lambda u$, autrement dit, si l'endomorphisme $(f - \lambda \mathrm{Id}_E)$ n'est pas injectif.

Un tel vecteur u est appelé vecteur propre de f.

L'ensemble des valeurs propres de $f$ est appelé spectre de $f$, il est noté $\mathrm{Sp}_{\mathbf{K}}(f)$ (s'il n'y a pas d'ambiguïté sur le corps de base $\mathbf{K}$, on note $\mathrm{Sp}(f)$ au lieu de $\mathrm{Sp}_{\mathbf{R}}(f)$ ou $\mathrm{Sp}_{\mathbf{C}}(f)$ ).

- Si $\lambda$ est une valeur propre de $f$, $\operatorname{Ker}(f - \lambda \operatorname{Id}_E) = \{u \in E, f(u) = \lambda u\}$ est appelé espace propre de $f$ associé à la valeur propre $\lambda$, on le note $E_{\lambda}(f)$ et s'il n'y a pas d'ambiguïté sur l'endomorphisme, on le note simplement $E_{\lambda}$.

√ Si λ est une valeur propre de f, on a pour tout entier naturel k, λ $^{k}$ est une valeur propre de $f^{k} = \underbrace{f \circ \ldots \circ f}_{\text{ }}$.

$$
f^{k} = \underbrace {f \circ \dots \circ f}_{k \text { fois }}.
$$

√ Si λ est une valeur propre de f, alors $\text{Ker}(f - \lambda\text{Id}_E)$ le sous-espace propre associé est stable par f.

$\checkmark$ Si $\lambda_{1},\ldots,\lambda_{p}$ sont des valeurs propres de $f$ deux à deux distinctes, alors les sous-espaces propres $E_{\lambda_{1}},\ldots,E_{\lambda_{p}}$ sont en somme directe. En particulier, la réunion de familles libres de vecteurs propres associés à des valeurs propres distinctes est libre.

- Si $E$ est de dimension finie :

λ est une valeur propre de f $\Longleftrightarrow$ $(f - \lambda\mathrm{Id}_{E})$ n'est pas bijectif

$$
\Longleftrightarrow \operatorname{rg} (f - \lambda \mathrm{Id}_{E}) < \dim E
$$

$$
\Longleftrightarrow \det (f - \lambda \mathrm{Id}_{E}) = 0
$$

$$
\Longleftrightarrow \det (\lambda \mathrm{Id}_{E} - f) = 0.
$$

√ Si E est de dimension finie :

0 est une valeur propre de $f \Longleftrightarrow f$ n'est pas bijectif.

<!-- p. 2 -->
### Éléments propres d'une matrice

Pour une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$, on définit de la même manière que précédemment les valeurs propres et les vecteurs propres de $A$.

- $\lambda$ est une valeur propre de $A$ s'il existe un vecteur colonne non nul $X \in \mathcal{M}_{n,1}(\mathbf{K})$ tel que $AX = \lambda X$.

## L26 p. 2, lignes 91-114
$$
f (e_{j}) = \sum_{i = 1}^{n} a_{i, j} e_{i} \text { pour } j \in [ [ 1, n ] ].
$$

Par conséquent, tous les résultats relatifs aux endomorphismes d'espaces vectoriels de dimension finie n restent valables pour les matrices de $\mathcal{M}_{n}(\mathbf{K})$ et réciproquement.

√ Soit A la matrice d'un endomorphisme f d'un espace vectoriel de dimension finie. λ est valeur propre de A si, et seulement si, λ est valeur propre de f.

√ Si u est vecteur propre pour la valeur propre λ d'un endomorphisme f

<!-- p. 3 -->
d'un espace vectoriel de dimension finie, alors la matrice de $f$ dans une base

$$
\text { contenant } u \text { est de la forme }: \left( \begin{array}{ccccc} * & & \vdots & & * \\ \vdots & & 0 & & \vdots \\ * & & \lambda & & * \\ \vdots & & 0 & & \vdots \\ * & & \vdots & & * \end{array} \right) \begin{array}{c} * \\ \vdots \\ u \\ \vdots \\ * \end{array} .
$$

### [S3.3] Éléments propres complexes d'une matrice réelle

Soit $A \in \mathcal{M}_n(\mathbf{R})$, si $\lambda$ est une valeur propre complexe de $A$ de sous-espace propre $E_{\lambda} = \operatorname{Vect}(X_1, \ldots, X_p)$. Alors, $\overline{\lambda}$ est valeur propre de $A$ et $E_{\overline{\lambda}} = \operatorname{Vect}\left(\overline{X_1}, \ldots, \overline{X_p}\right)$.

### [S3.4] Polynôme caractéristique

Le polynôme caractéristique $\chi_A$ de $A\in \mathcal{M}_n(\mathbf{K})$ est défini par :

## L28 p. 1, lignes 6-224
Dans ce chapitre, E est un espace vectoriel de dimension quelconque sur un sous-corps $\mathbb{K}$ de C. On se limite dans la pratique au cas où $\mathbb{K}$ est IR ou C.

On étudie, dans ce chapitre, des endomorphismes de E et, en particulier lorsque E est de dimension finie, on cherche, si c'est possible, une base de E dans laquelle un tel endomorphisme possède une matrice simple : diagonale, voire triangulaire.

Cela revient, pour une matrice carrée donnée, à chercher une matrice diagonale ou triangulaire qui lui est semblable.

### I Éléments propres

### 1 Éléments propres d'un endomorphisme

Soit $u\in \mathcal{L}(E)$

### Définition 1

- On dit que $\lambda \in \mathbb{K}$ est valeur propre de $u$ s'il existe un vecteur non nul $x \in E$ tel que $u(x) = \lambda x$.

- On dit que $x \in E$ est un vecteur propre de $u$ associé à la valeur propre $\lambda \in \mathbb{K}$ s'il est non nul et vérifie $u(x) = \lambda x$.

- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, le sous-espace propre de $u$ associé à la valeur propre $\lambda$ est :

$$
E_{\lambda} (u) = \operatorname{Ker} (u - \lambda \operatorname{Id}_{E}) = \left\{x \in E: u (x) = \lambda x \right\}.
$$

### Remarques

- Un vecteur propre n'est associé qu'à une seule valeur propre.

- Une droite vectorielle est stable par $u$ si, et seulement si, elle est engendrée par un vecteur propre de $u$.

- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, les vecteurs propres associés à la valeur propre $\lambda$ sont les vecteurs non nuls de $E_{\lambda}(u)$. En particulier, si $E = \{0\}$, il n'y a aucun vecteur propre et donc aucune valeur propre.

- Plus généralement, on notera $E_{\lambda}(u) = \operatorname{Ker}(u - \lambda \operatorname{Id}_E)$ pour tout $\lambda \in \mathbb{K}$. Il est non réduit à $\{0\}$ si, et seulement si, $\lambda$ est valeur propre de $u$.

<!-- p. 2 -->
- Lien avec le noyau. On a $E_0(u) = \text{Ker } u$, donc l'endomorphisme $u$ admet 0 pour valeur propre si, et seulement s'il n'est pas injectif. Plus généralement, $\lambda$ est valeur propre de $u$ si, et seulement si, $u - \lambda \text{Id}_E$ n'est pas injectif.

- Lien avec l'image. Tout sous-espace propre associé à une valeur propre non nulle est inclus dans Im u.

En effet, si $\lambda \neq 0$ et si $x \in \operatorname{Ker}(u - \lambda \operatorname{Id}_E)$, alors $x = u\left(\frac{x}{\lambda}\right)$, donc $x \in \operatorname{Im} u$.

- Pour tout $(\lambda, \mu) \in \mathbb{K}^2$, on a :

$$
E_{\lambda} (u + \mu \operatorname{Id}_{E}) = \operatorname{Ker} \left((u + \mu \operatorname{Id}_{E}) - \lambda \operatorname{Id}_{E}\right) = \operatorname{Ker} \left(u - (\lambda - \mu) \operatorname{Id}_{E}\right) = E_{\lambda - \mu} (u),
$$

donc $\lambda$ est valeur propre de $u + \mu$ Id $_{E}$ si, et seulement si, $\lambda - \mu$ est valeur propre de u.

Point méthode Pour rechercher les éléments propres d'un endomorphisme $u$ (valeurs propres et sous-espaces propres associés) on peut résoudre l'équation $u(x) = \lambda x$ appelée équation aux éléments propres.

### Ex. 1. Endomorphismes remarquables

Homothétie. Tout vecteur non nul est vecteur propre de l'homothétie $\lambda \mathrm{Id}_E$ pour la valeur propre $\lambda$. Par suite, si $E \neq \{0\}$, cette homothétie admet $\lambda$ pour unique valeur propre et le sous-espace propre associé est $E$. Rappelons la réciproque classique suivante (cf. exercice 2.15 de la page 75): si $u$ est un endomorphisme de $E$ tel que $\forall x \in E \quad \exists \lambda \in \mathbb{K} \quad u(x) = \lambda x$, alors $u$ est une homothétie.

Rotation. On a vu dans le chapitre précédent (cf. exemple 22 de la page 57) qu'une rotation du plan euclidien IR $^{2}$ d'angle non multiple de π ne stabilisait aucune droite. Elle n'a donc ni valeur propre, ni vecteur propre.

Projection. Soit $p \in \mathcal{L}(E)$ un projecteur.

Si $\lambda$ est une valeur propre non nulle, alors $E_{\lambda}(p) \subset \operatorname{Im} p$ (voir « lien avec l'image » ci-dessus) donc $\lambda = 1$ puisque $p$ coïncide avec l'identité sur son image. Il ne peut donc y avoir que deux valeurs propres, 0 et 1, avec :

$$
E_{0} (p) = \operatorname{Ker} p \qquad \text {et} \qquad E_{1} (p) = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \operatorname{Im} p.
$$

Réciproquement, si $p \neq Id_{E}$ et $p \neq 0$, on a $\operatorname{Ker} p \neq \{0\}$ et $\operatorname{Im} p \neq \{0\}$, donc 0 et 1 sont les valeurs propres de p.

Symétries. Soit $F$ et $G$ supplémentaires dans $E$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$.

Rappelons que, si $p$ est le projecteur d'image $F$ et de noyau $G$, on a $s = 2p - \mathrm{Id}_E$. Ainsi la relation $s(x) = \lambda x$ équivaut à $p(x) = \frac{\lambda + 1}{2} x$.

On déduit de ce qui a été prouvé sur les projections que, si $s \neq \pm Id_{E}$, alors s admet pour valeurs propres 1 et -1 et que les sous-espaces propres associés sont respectivement F et G.

<!-- p. 3 -->
### Chapitre 3. Réduction des endomorphismes

Endomorphismes nilpotents. Un endomorphisme nilpotent $u$ n'admet que 0 pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N} \quad u^k(x) = \lambda^k x$.

En prenant k tel que $u^{k}=0$, cela donne $\lambda^{k}=0$ puisque $x\neq0$, donc $\lambda=0$.

Réciproquement, si $E \neq \{0\}$, 0 est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

Ex. 2. Soit $E = \mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.

Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_{\lambda}: t \mapsto \exp(\lambda t)$.

En conclusion, tout $\lambda\in\mathbb{K}$ est valeur propre de $D$ et $E_{\lambda}(D)=\mathrm{Vect}\left(e_{\lambda}\right)$.

Ex. 3. Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :

$$
T \left(\left(u_{n}\right)_{n \in \mathbb {N}}\right) = \left(v_{n}\right)_{n \in \mathbb {N}} \quad \text { avec } \quad \forall n \in \mathbb {N} \quad v_{n} = u_{n + 1}.
$$

Un scalaire $\lambda$ est valeur propre de $T$ si, et seulement si, l'équation $T(u) = \lambda u$ a une solution non nulle dans $E$. Or $T(u) = \lambda u$ équivaut à :

$$
\forall n \in \mathbb {N} u_{n + 1} = \lambda u_{n},
$$

donc $E_{\lambda}(T)$ est l'ensemble des suites géométriques de raison $\lambda$.

En conclusion, tout $\lambda\in\mathbb{K}$ est valeur propre de $T$, le sous-espace propre associé étant la droite vectorielle engendrée par la suite géométrique $(\lambda^{n})_{n\in\mathbb{N}}$.

Rappelons que, pour $\lambda = 0$, on a $(\lambda^n)_{n\in \mathbb{N}} = (\delta_{0,n})_{n\in \mathbb{N}} = (1,0,0,\ldots)$.

Ex. 4. Soit $E = \mathbb{K}[X]$ et $u \in \mathcal{L}(E)$ défini par $u(P) = XP$.

Un scalaire $\lambda$ est valeur propre de $u$ si, et seulement si, l'équation $XP = \lambda P$ a une solution non nulle dans $E$.

Or, pour $P \neq 0$, on a :

$$
\deg (X P) = 1 + \deg (P) \in \mathbb {N} \quad \text {et} \quad \deg (\lambda P) = \left\{ \begin{array}{l l} \deg (P) & \text {si} \quad \lambda \neq 0 \\ -\infty & \text {si} \quad \lambda = 0, \end{array} \right.
$$

ce qui rend l'égalité $XP = \lambda P$ impossible puisque $\deg(\lambda P) < \deg(XP)$.

En conclusion, u n'a pas de valeur propre.

### 2 Propriétés

### Proposition 1

Si deux endomorphismes commutent, les sous-espaces propres de l'un sont stables par l'autre.

-Démonstration page 123.

Le résultat suivant est immédiat par définition d'un sous-espace propre.

<!-- p. 4 -->
### Proposition 2

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, les valeurs propres de l'endomorphisme $u_{F}$ induit par $u$ sur $F$ sont les valeurs propres $\lambda$ de $u$ telles que $E_{\lambda}(u) \cap F \neq \{0\}$. On a alors :

$$
E_{\lambda} (u_{F}) = E_{\lambda} (u) \cap F.
$$

Proposition 3

Si $\lambda_1, \ldots, \lambda_p$ sont des valeurs propres de $u$ deux à deux distinctes, alors les sous-espaces propres associés $E_{\lambda_1}(u), \ldots, E_{\lambda_p}(u)$ sont en somme directe.

Démonstration page 123

Principe de démonstration.

Appliquer le lemme de décomposition des noyaux à $P = (X - \lambda_{1}) \cdots (X - \lambda_{p})$.

### Corollaire 4

Exo 3.2

Toute famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre.

Exo 3.3

Démonstration. Ce sont des vecteurs non nuls appartenant à des sous-espaces vectoriels en somme directe (cf. exemple 5 de la page 47).

Ex. 5. En reprenant l'exemple 2 de la page précédente, on voit que, si $\lambda_{1},\ldots,\lambda_{n}$ sont des scalaires deux à deux distincts, la famille de fonctions $(e_{\lambda_{1}},\ldots,e_{\lambda_{n}})$ est une famille libre de $\mathcal{C}^{\infty}$ (IR, IK) (on a noté $e_{\lambda}$ la fonction définie par $e_{\lambda}:t\mapsto e^{\lambda t}$ ).

Ainsi, la famille $(e_{\lambda})_{\lambda \in \mathbb{K}}$ est libre.

Ex. 6. En reprenant l'exemple 3 de la page ci-contre, on voit que, si $\lambda_1, \ldots, \lambda_p$ sont des scalaires deux à deux distincts, la famille de suites géométriques $\left((\lambda_1^n)_{n \in \mathbb{N}}, \ldots, (\lambda_p^n)_{n \in \mathbb{N}}\right)$ est libre dans $\mathbb{K}^{\mathbb{N}}$. Ainsi, la famille $\left((\lambda^n)_{n \in \mathbb{N}}\right)_{\lambda \in \mathbb{K}}$ est libre.

### 3 Cas de la dimension finie

Corollaire 5

Si E est de dimension finie et si $\lambda_{1},\ldots,\lambda_{p}$ sont des valeurs propres de u deux à deux distinctes, alors :

$$
\sum_{i = 1}^{p} \dim E_{\lambda_{i}} (u) \leqslant \dim E.
$$

Démonstration. En effet, les $E_{\lambda_{i}}(u)$ étant en somme directe, on a (voir page 49):

$$
\sum_{i = 1}^{p} \dim E_{\lambda_{i}} (u) = \dim \bigoplus_{i = 1}^{p} E_{\lambda_{i}} (u) \leqslant \dim E.
$$

### Définition 2

Si $u$ est un endomorphisme d'un espace vectoriel de dimension finie, l'ensemble des valeurs propres de $u$ est appelé le spectre de $u$. On le note $\mathrm{Sp}(u)$.

<!-- p. 5 -->
### Chapitre 3. Réduction des endomorphismes

Attention Il arrive parfois que l'on parle du spectre d'un endomorphisme $u$ en dimension infinie : il s'agit alors de l'ensemble des scalaires $\lambda$ tels que $u - \lambda \mathrm{Id}_E$ soit non $bijectif$, alors que les valeurs propres de $u$ sont les scalaires $\lambda$ tels que $u - \lambda \mathrm{Id}_E$ soit non $injectif$. Les éléments du spectre sont appelés les valeurs spectrales de $u$.

Ex. 7. On a vu à l'exemple 4 de la page 94 que l'endomorphisme $u: P \mapsto XP$ de $\mathbb{K}[X]$ n'admettait pas de valeur propre. En particulier, 0 n'est pas valeur propre de $u$ et pourtant $u$ est non bijectif puisque son image est contenue dans l'hyperplan d'équation $P(0) = 0$ (0 est donc valeur spectrale de $u$ ).

### Çorollaire 6

Le spectre d'un endomorphisme d'un espace vectoriel de dimension n a au plus n éléments.

Démonstration. D'après le corollaire 4 de la page précédente, à toute famille de p valeurs propres deux à deux distinctes on peut associer une famille libre de p vecteurs propres. □

### 4 Éléments propres d'une matrice carrée

Soit $A\in \mathcal{M}_n(\mathbb{K})$

### Définition 3

Les éléments propres de A sont les éléments propres de son endomorphisme canoniquement associé. Plus précisément :

## L28 p. 5, lignes 236-256
- l'ensemble des valeurs propres de $A$ est appelé le spectre de $A$ et noté $\operatorname{Sp}(A)$.

Exo 3.4

Remarque Le scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n$ est non invertible, c'est-à-dire si, et seulement si, $\operatorname{rg}(A - \lambda I_n) < n$.

De plus, d'après le théorème du rang, $\dim E_{\lambda}(A) = n - \operatorname{rg}(A - \lambda I_{n})$.

### Corollaire 7

Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ admet au plus n valeurs propres.

Démonstration. Le corollaire 6 nous donne le résultat pour l'endomorphisme canoniquement associé à $A$.

Point méthode Pour rechercher les éléments propres d'une matrice A, on peut résoudre l'équation $AX = \lambda X$ appelée équation aux éléments propres.

<!-- p. 6 -->
Remarque On verra comment, à l'aide du polynôme caractéristique ou d'un polynôme annulateur, obtenir les valeurs propres d'une matrice sans résolution de système.

## L28 p. 15, lignes 680-698
### Chapitre 3. Réduction des endomorphismes

### Proposition 19

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors le polynôme caractéristique de l'endomorphisme induit par $u$ sur $F$ divise $\chi_{u}$.

-Démonstration page 123.

### Remarques

- On a donc, en particulier, l'inclusion $\mathrm{Sp}(u_F) \subset \mathrm{Sp}u$.

- Le polynôme caractéristique d'un endomorphisme $u$ stabilisant les sous-espaces vectoriels d'une décomposition $E = E_1 \oplus \cdots \oplus E_p$ est :

$$
\chi_{u} = \prod_{i = 1}^{p} \chi_{u_{i}},
$$

où, pour tout $i \in [1,p]$, $u_i$ est l'endomorphisme induit par $u$ sur $E_i$.

## L28 p. 20, lignes 975-991
De même, lorsque $A \in \mathcal{M}_{n}(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda I_{Id_{K^{n}}}$, c'est-à-dire si, et seulement si, $A = \lambda I_{n}$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

### Ex. 30. Considérons la matrice complexe $A = \left( \begin{array}{cccc}0 & 1 & 0 & 0\\ 1 & k & 1 & 1\\ 0 & 1 & 0 & 0\\ 0 & 1 & 0 & 0 \end{array} \right)$

Notons $u$ l'endomorphisme de $\mathbb{C}^{4}$ associé à la matrice $A$ dans la base canonique $(e_{1}, e_{2}, e_{3}, e_{4})$. Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_{2}, e_{0})$, où $e_{0} = e_{1} + ke_{2} + e_{3} + e_{4}$. Dans une base de $\mathbb{C}^{4}$ obtenue en complétant $(e_{2}, e_{0})$, l'endomorphisme $u$ a pour matrice :

$$
