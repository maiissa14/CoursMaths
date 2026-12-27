# Dossier de la partie VI

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
V. Multiplicité d'une valeur propre
VI. Diagonalisation
  A. Endomorphismes et matrices diagonalisables
    1. Définitions
    2. Lien entre endomorphisme et matrice
    3. La matrice P et la matrice D
  B. Critères de diagonalisabilité
    1. Par les sous-espaces propres
    2. Par le polynôme caractéristique
    3. Conditions suffisantes
  C. Situations classiques
    1. Projecteurs, symétries et décomposition spectrale
    2. Unique valeur propre, rang 1
    3. Opérations et endomorphisme induit
    4. Matrices symétriques réelles
    5. Autres exemples généraux
  D. Diagonaliser en pratique
    1. Méthode
    2. Exemples de diagonalisation
    3. Exemples de matrices non diagonalisables
    4. Exemples avec paramètre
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
| D8 | V, VI | trigonalisation | ne pas utiliser la partie VII dans les parties V et VI ; les preuves par trigonalisation sont en VII.B.2 |
| D10 | VI, VII | hors programme | la trigonalisation effective est HP PT/PTSI, l'énoncé du critère de trigonalisabilité est au programme |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L15:l144-289 | E est de dimension finie non nulle, K est R ou C |
| L18:l616-1010 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |
| L23:l127-317 | E est de dimension finie n |
| L24:l648-1374 | E est de dimension finie n |
| L28:l621-1347 | E est de dimension finie n |
| L25:l93-223 | E est de dimension finie n |
| L26:l112-224 | E est de dimension finie n |
| L27:l63-666 | SEP(A,λ) est le sous-espace propre E_λ(A), vp veut dire valeur propre ; χ_A(λ)=det(A-λI) |
| L28:l1388-1451 | E est de dimension finie n, K est R ou C |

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
R38 Un vecteur propre n'a qu'une valeur propre
R39 Multiples non nuls d'un vecteur propre
R41 Vecteur propre et droite stable
R42 Droite stable et restriction homothétie
R44 Sous-espace propre comme noyau
R45 E_λ(u) est un sous-espace vectoriel
R49 Sous-espaces propres pour 0, 1 et -1
R50 Un sous-espace propre est de dimension au moins 1
R51 Valeur propre et sous-espace propre non nul
R52 Valeur propre et non-injectivité de u-λid
R53 0 valeur propre et injectivité
R54 Sous-espace propre et image de u
R55 Éléments propres de u+μ id
R56 λ^k valeur propre de u^k
R57 Valeur propre et bijectivité en dimension finie
R58 0 valeur propre et bijectivité en dimension finie
R59 Valeur propre et rang
R60 Valeur propre et déterminant
R68 Éléments propres d'une homothétie
R69 Tout vecteur est propre : homothétie
R70 Éléments propres d'un projecteur
R73 Éléments propres d'une symétrie
R84 Sous-espace propre stable, homothétie induite
R86 Commutation et stabilité des sous-espaces propres
R89 Éléments propres de l'endomorphisme induit
R90 Colonne d'un vecteur propre dans une base qui le contient
R91 Deux sous-espaces propres en somme directe
R92 Somme directe des sous-espaces propres
R94 Vecteurs propres de valeurs propres distinctes : famille lib
R96 Réunion de familles libres de vecteurs propres
R99 Au plus dim E valeurs propres
R100 Somme des dimensions des sous-espaces propres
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

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R206 | Endomorphisme diagonalisable | définition | L15:l202-204,L18:l616-620,L19:l350-356,L20:l150-158,L22:l553-561,L23:l158-162,L24:l884-896,L25:l129-133,L26:l163-181,L28:l857-869 | VI.A.1 | mixte |
| R207 | Base de diagonalisation | définition | L18:l622,L23:l164,L24:l884-896,L28:l857-869 | VI.A.1 | mixte |
| R208 | Diagonalisable et base de vecteurs propres | théorème + preuve | L15:l202-204,L18:l629-631,L18:l633-647,L20:l150-158,L23:l168-176,L24:l898,L25:l135-136,L26:l163-181,L28:l871 | VI.A.1 | mixte |
| R209 | Matrice diagonalisable | définition | L15:l208,L18:l802-810,L19:l373-375,L20:l226-230,L21:l535-545,L22:l563-567,L23:l192-194,L24:l884-896,L25:l287,L28:l857-869 | VI.A.1 | mixte |
| R210 | Diagonalisable sur R ou sur C | remarque | L23:l204 | VI.A.1 | garder L23 |
| R211 | Différence entre diagonalisable et diagonaliser | remarque | L15:l212,L18:l624,L19:l358-360,L23:l166,L23:l202,L24:l916-920,L28:l889-893 | VI.A.1 | mixte |
| R212 | A diagonalisable si et seulement si u diagonalisable | proposition + preuve | L22:l569-578,L22:l580-602,L24:l900-904,L24:l906-910,L28:l873-877,L28:l879-883 | VI.A.2 | mixte |
| R213 | Matrice et endomorphisme canoniquement associé | corollaire | L18:l812,L20:l232,L24:l912-914,L26:l183-191,L28:l885-887 | VI.A.2 | mixte |
| R214 | Diagonale formée des valeurs propres avec multiplicité | propriété + preuve | L15:l206,L15:l214-220,L18:l814,L19:l358-360,L19:l362-366,L20:l160 | VI.A.3 | mixte |
| R215 | Colonnes de P et relation AP=PD | propriété + preuve | L15:l210,L15:l222-226,L18:l816-826,L20:l232,L23:l196-200,L24:l931-935,L26:l183-191,L28:l904-908 | VI.A.3 | mixte |
| R216 | Ordre des colonnes, P et D non uniques | remarque | L25:l289-293,L26:l193 | VI.A.3 | mixte |
| R217 | Diagonalisable et somme directe des sous-espaces propres | théorème + preuve | L15:l241-245,L15:l255-257,L18:l649-656,L18:l658-705,L19:l399-401,L19:l403-413,l417,L20:l201-211,L22:l645-655,L22:l657-661,L23:l168-176,L24:l965-975,L25:l138,L28:l938-948,L28:l1431-1443 | VI.B.1 | mixte |
| R218 | Diagonalisable et somme des dimensions | théorème + preuve | L15:l241-245,L18:l709-711,L18:l713-721,L19:l419-421,L20:l201-211,L24:l965-975,L25:l144,L26:l163-181,L28:l938-948,L28:l1431-1443 | VI.B.1 | mixte |
| R219 | Sous-espaces stables où u induit des homothéties | propriété | L24:l1041-1043,L25:l142,L28:l1014-1016 | VI.B.1 | mixte |
| R220 | Il suffit d'une somme des dimensions au moins n | méthode | L24:l1012,L28:l985 | VI.B.1 | mixte |
| R221 | Critère par le polynôme caractéristique | théorème + preuve | L18:l725-729,L18:l731-767,L19:l423-424,L19:l427-429,l433-445,L20:l201-211,L22:l760-773,l964-972,L22:l974-993,L23:l168-176,L24:l1074-1090,L24:l1092-1094,L25:l146,L26:l163-181,L28:l1047-1063,L28:l1065-1067 | VI.B.2 | mixte |
| R222 | Se limiter aux valeurs propres multiples | remarque | L24:l1096-1102,L28:l1069-1075 | VI.B.2 | mixte |
| R223 | Polynôme caractéristique non scindé | corollaire | L19:l447-449,L20:l213-217 | VI.B.2 | mixte |
| R224 | Caractérisations d'une matrice diagonalisable | théorème | L18:l855-873,L22:l775-779,L23:l206-214,L23:l216-224,L24:l978-988,L28:l951-961,L25:l611-613 | VI.B.2 | mixte |
| R225 | n valeurs propres distinctes | théorème + preuve | L15:l228-230,L15:l234,L18:l769-770,L18:l772-784,L20:l220-224,L21:l575-588,L22:l537-541,L24:l949-955,L28:l922-928,L28:l1419-1421 | VI.B.3 | mixte |
| R226 | D=P^{-1}AP colonne par colonne | preuve | L21:l590-608 | VI.B.3 | autre preuve de R225 |
| R227 | Polynôme caractéristique scindé à racines simples | théorème + preuve | L18:l788-789,L18:l791-796,L18:l875-879,L19:l451-453,L19:l455-457,L20:l220-224,L22:l781-785,L23:l178,L23:l226,L24:l1061-1067,L24:l1069,L25:l148,L26:l196-200,L28:l1034-1040,L28:l1042 | VI.B.3 | mixte |
| R228 | Conditions suffisantes mais pas nécessaires | mise en garde | L15:l232,L24:l963,L24:l1072,L25:l150,L28:l936,L28:l1045 | VI.B.3 | mixte |
| R229 | Homothétie, projecteur et symétrie diagonalisables | théorème + preuve | L18:l626-627,L18:l1470-1548,L19:l369-371,L20:l163-173,L20:l175-185,L20:l187-195,L22:l606-628,L22:l630-642,L23:l180-184,L23:l187-190,L24:l990-998,L24:l1047-1049,L28:l963-971,L28:l1020-1022 | VI.C.1 | mixte |
| R230 | Écriture u = somme des λ p_λ | propriété | L19:l485,L25:l141 | VI.C.1 | mixte, à compléter : preuve en décomposant x sur les sous-espaces propres |
| R231 | Endomorphisme involutif P donne P(2-X) | exemple | L25:l369-371 | VI.C.1 | garder L25, à compléter : symétrie donc diagonalisable, valeurs propres 1 et -1 si n est non nul, sans polynôme minimal |
| R232 | Unique valeur propre : diagonalisable seulement si homothétie | propriété | L20:l250,L24:l1000-1002,L28:l973-975 | VI.C.2 | mixte |
| R233 | Triangulaire à diagonale constante | exemple | L21:l720,L22:l1003-1009,L24:l1006,L28:l979 | VI.C.2 | mixte, à compléter : corrigé du bloc à 1 sur la diagonale et la surdiagonale, dim E_1=1 |
| R234 | Matrice de rang 1 et de trace non nulle | propriété | L20:l244-248 | VI.C.2 | garder L20, à compléter : preuve par R169 et la dimension du noyau, et cas de trace nulle non diagonalisable |
| R235 | Matrice dont tous les coefficients valent 1 | exemple | L20:l254-270,L22:l1001 | VI.C.2 | mixte, à compléter : corrigé, rang 1 et trace n, valeurs propres 0 et n, base de chaque sous-espace propre, puis K=I+5J de L20 |
| R236 | Transposée d'une matrice diagonalisable | propriété | L20:l252,L24:l922-926,L28:l895-899 | VI.C.3 | mixte |
| R237 | Puissances et inverse d'une matrice diagonalisable | propriété | L20:l252 | VI.C.3 | garder L20, à compléter : preuve avec PDP^{-1} |
| R238 | Somme et produit de matrices diagonalisables | mise en garde | L19:l379 | VI.C.3 | garder L19, à compléter : contre-exemples, lignes (1,1),(0,0) plus diag(-1,0) pour la somme, diag(1,0) fois lignes (0,1),(0,1) pour le produit |
| R239 | Endomorphisme induit d'un diagonalisable | proposition | L24:l1174-1178,L25:l160,L25:l217,L28:l1147-1151 | VI.C.3 | mixte, à compléter : preuve sans polynôme annulateur, montrer que F est somme des F∩E_λ(u) en éliminant les composantes d'un vecteur de F par applications de u-λid |
| R240 | Blocs diagonaux d'une matrice diagonalisable | exemple | L24:l1182-1188,L28:l1155-1161 | VI.C.3 | mixte |
| R241 | Théorème spectral pour les matrices symétriques réelles | théorème | L19:l459,L23:l228-230,L26:l206-210 | VI.C.4 | mixte, démonstration HP PT/PTSI |
| R242 | Théorème spectral pour un endomorphisme symétrique | théorème | L26:l202-204 | VI.C.4 | HP PT/PTSI |
| R243 | Faux pour les matrices symétriques complexes | mise en garde | L23:l232 | VI.C.4 | garder L23, à compléter : contre-exemple de lignes (1,i) et (i,-1), de carré nul |
| R244 | Matrice symétrique réelle 2x2 | exemple | L22:l787-811 | VI.C.4 | garder L22 |
| R245 | Endomorphisme P donne XP' sur K_n[X] | exemple | L15:l237,L15:l239 | VI.C.5 | garder L15 |
| R246 | Permutation circulaire diagonalisable sur C | exemple | L22:l813-838,L22:l840 | VI.C.5 | garder L22, à compléter : base de vecteurs propres formée des puissances des racines n-ièmes de l'unité |
| R247 | Diagonalisabilité d'une matrice compagnon | propriété | L19:l491-493 | VI.C.5 | garder L19, à compléter : diagonalisable si et seulement si le polynôme est scindé à racines simples, car les sous-espaces propres sont des droites (R122, R236) |
| R248 | Endomorphisme A donne A+tr(A)I | exemple | L24:l1051-1057,L28:l1024-1030 | VI.C.5 | mixte |
| R249 | Étudier la diagonalisabilité et diagonaliser | méthode | L15:l269,L19:l461-473,L20:l273-293,L21:l610-626,L22:l858-880,L23:l487-496,L23:l536-548,L24:l1104-1108,L27:l63-67,l73-79,L28:l1077-1081,L25:l611-613,L25:l647-655 | VI.D.1 | mixte |
| R250 | Diagonalisation 2x2, valeurs propres 2 et 3 | exemple | L21:l629-671 | VI.D.2 | garder L21 |
| R251 | Diagonalisation 2x2 par relations entre colonnes | exemple | L24:l937-947,L28:l910-920 | VI.D.2 | mixte |
| R252 | Diagonalisation d'une matrice triangulaire inférieure 3x3 | exemple | L21:l673-710 | VI.D.2 | garder L21 |
| R253 | Matrice triangulaire à trois valeurs propres | exemple | L24:l957-959,L28:l930-932 | VI.D.2 | mixte |
| R254 | Diagonalisation d'une matrice triangulaire supérieure 3x3 | exemple | L27:l69-71,l81-105,l116-122 | VI.D.2 | garder L27 |
| R255 | Diagonalisation 3x3, valeurs propres -1, 1 et 2 | exemple | L27:l112-114,l128-166,l175-191 | VI.D.2 | garder L27 |
| R256 | Diagonalisation 3x3, valeurs propres 2, -2 et 4 | exemple | L18:l881,L18:l1626-1656 | VI.D.2 | garder L18, à compléter : vecteurs propres (1,1,1) pour 2, (1,1,-1) pour 4, (1,-1,-1) pour -2 |
| R257 | Diagonalisation 3x3 avec valeur propre double 1 | exemple | L22:l883-935 | VI.D.2 | garder L22 |
| R258 | Diagonalisation 3x3, valeurs propres -1 et 1 double | exemple | L27:l171-173,l193-225,l238-242 | VI.D.2 | garder L27 |
| R259 | Diagonalisation 3x3, valeur propre double -1 | exemple | L23:l550-623 | VI.D.2 | garder L23 |
| R260 | Matrice nilpotente 2x2 non diagonalisable | exemple | L19:l381-385,L20:l254-270 | VI.D.3 | mixte |
| R261 | Matrice à surdiagonale de 1 | exemple | L22:l842-856 | VI.D.3 | garder L22 |
| R262 | Triangulaire à diagonale unité 3x3 | exemple | L27:l108-110,l124-126 | VI.D.3 | garder L27 |
| R263 | Valeur propre double 2 à sous-espace de dimension 1 | exemple | L27:l228-232,l244-270 | VI.D.3 | garder L27 |
| R264 | Valeur propre double 1 à sous-espace de dimension 1 | exemple | L23:l498-534 | VI.D.3 | garder L23 |
| R265 | Matrice 3x3, χ=(X-1)²(X-2) | exemple | L25:l388-396 | VI.D.3 | garder L25, sans polynôme minimal |
| R266 | Matrice 2x2 diagonalisable sur C seulement | exemple | L27:l234-236,l272-286 | VI.D.3 | garder L27 |
| R267 | Trois matrices 3x3 à étudier | exemple | L19:l475-483,L20:l254-270 | VI.D.3 | mixte, à compléter : A a pour vecteurs propres (0,1,1) pour 2, (1,0,1) pour 4, (1,1,0) pour 6 |
| R268 | Triangulaire à paramètres a, b, c | exemple | L24:l1110-1120,L28:l1083-1093 | VI.D.4 | mixte |
| R269 | Matrice 4x4 à paramètre k | exemple | L24:l1014-1022,l1027-1037,L28:l987-995,l1000-1010 | VI.D.4 | mixte |
| R356 | Matrice de rang 1 : M²=(tr M)M | propriété + preuve | L25:l632,l636-638 | VI.C.2 | garder L25, écrite comme un produit colonne par ligne |
| R357 | Rang 1 diagonalisable si et seulement si trace non nulle, par M²=(tr M)M | preuve | L25:l634,l640-644 | VI.C.2 | autre preuve de R234, à compléter : sans polynôme annulateur (D2), avec t=tr M : si t non nul, X=(X-MX/t)+MX/t avec MX/t dans E_t(M) et X-MX/t dans Ker M ; si t=0, M²=0, donc M diagonalisable serait nulle, impossible en rang 1 |
| R358 | Sous-espaces propres de dimension 1 par encadrement des dimensions | preuve | L28:l1423-1429 | VI.B.3 | autre preuve de R225, pour la dimension 1 des sous-espaces propres |
| R359 | Critère par le polynôme caractéristique avec le facteur sans racine Q | preuve | L28:l1445-1451 | VI.B.2 | autre preuve de R221 |
| R360 | Diagonalisation 3x3, valeurs propres 0, 3 et 5 | exemple | L25:l661-663 | VI.D.2 | garder L25 |
| R361 | Matrice 4x4 à paramètres x, y, z | exemple | L25:l618-630 | VI.D.4 | garder L25, ensemble S : les triplets tels que xz=(b-a)y |

# Extraits des sources

## L15 p. 10, lignes 194-277
Hérédité : Soit $p \in \mathbb{N}^*$. Faisons l'hypothèse que toute famille de $p$ vecteurs propres de $u$ associée à des valeurs propres distinctes est libre. Soit $(x_1, \ldots, x_{p+1})$ une famille de vecteurs propres de $u$ associés à des valeurs propres distinctes $\lambda_1, \ldots, \lambda_{p+1}$. Montrons que $(x_1, \ldots, x_{p+1})$ est libre. Soient $\alpha_1, \ldots, \alpha_{p+1} \in \mathbb{K}$ des scalaires pour lesquels $\alpha_1 x_1 + \ldots + \alpha_{p+1} x_{p+1} = 0_E$. Composons par $u: \quad \alpha_1 \lambda_1 x_1 + \ldots + \alpha_{p+1} \lambda_{p+1} x_{p+1} = 0_E$, puis tuons par soustraction le vecteur $x_{p+1}: \quad \alpha_1 (\lambda_1 - \lambda_{p+1}) x_1 + \ldots + \alpha_p (\lambda_p - \lambda_{p+1}) x_p = 0_E$. La famille $(x_1, \ldots, x_p)$ étant libre par hypothèse de récurrence, $\alpha_i (\lambda_i - \lambda_{p+1}) = 0$ pour tout $i \in [[1, p]]$, donc $\alpha_1 = \ldots = \alpha_p = 0$ car $\lambda_1, \ldots, \lambda_{p+1}$ sont distincts. Pour finir, $\alpha_{p+1} = 0$ par non-nullité de $x_{p+1}$.

<!-- p. 11 -->
- À ce stade, le spectre de $u$ est fini, car $E$ est de dimension finie, donc toute famille libre de $E$ est finie. Notons $\lambda_1, \ldots, \lambda_p$ les valeurs propres distinctes de $u$ et montrons que $E_{\lambda_1}(u), \ldots, E_{\lambda_p}(u)$ sont en somme directe. Soient $x_1 \in E_{\lambda_1}(u), \ldots, x_p \in E_{\lambda_p}(u)$. Faisons l'hypothèse que $x_1 + \ldots + x_p = 0_E$ et montrons que $x_1 = \ldots = x_p = 0_E$. Or par l'absurde, si l'ensemble $I = \{i \in [[1,p]] | x_i \neq 0_E\}$ est non vide, la famille $(x_i)_{i \in I}$ est libre d'après le point précédent, mais également liée car $\sum_{i \in I} x_i = x_1 + \ldots + x_p = 0_E$ — contradiction. Comme voulu, $x_1 = \ldots = x_p = 0_E$.

### 3.2 ENDOMORPHISMES ET MATRICES CARRÉES DIAGONALISABLES

Définition-théorème (Endomorphisme/matrice carrée diagonalisable)

(i) Cas des endomorphismes : Soient E un K-espace vectoriel de dimension finie non nulle et  $u \in \mathcal{L}(E)$. On dit que u est diagonalisable si la matrice de u est diagonale dans une certaine base de E, i.e. si E possède une base constituée de vecteurs propres de u.

Concrètement, dire que  $\text{Mat}_{\mathcal{B}}(u) = \text{diag}(\lambda_1, \ldots, \lambda_n)$  dans une certaine base  $\mathcal{B} = (x_1, \ldots, x_n)$  de E avec  $\lambda_1, \ldots, \lambda_n \in K$, c'est dire que  $x_i$  est un vecteur propre de u associé à  $\lambda_i$  pour tout  $i \in [1, n]$. Le cas échéant,  $\text{sp}(u) = \{\lambda_1, \ldots, \lambda_n\}$.

(ii) Cas des matrices carrées : Soit  $A \in \mathcal{M}_n(\mathbb{K})$. On dit que A est diagonalisable (sur K) si l'endomorphisme de  $K^n$  qui lui est canoniquement associé est diagonalisable, i.e. si  $K^n$  possède une base constituée de vecteurs propres de A, ce qui revient aussi à dire que A est semblable à une matrice diagonale de  $\mathcal{M}_n(\mathbb{K})$.

Concrètement, si  $(X_1, \ldots, X_n)$  est une base de  $K^n$  constituée de vecteurs propres de A et si  $\lambda_1, \ldots, \lambda_n$  sont les valeurs propres associées, alors  $A = P \text{diag}(\lambda_1, \ldots, \lambda_n) P^{-1}$  en notant P la matrice de colonnes  $X_1, \ldots, X_n$.

Petit point technique. Montrer que $A$ est diagonalisable, c'est montrer qu'elle est semblable à une matrice diagonale sans forcément expliciter la matrice de passage $P$ sous-jacente. Diagonaliser $A$, en revanche, c'est montrer qu'elle est diagonalisable ET expliciter la matrice de passage $P$.

Démonstration

(i) Faisons l'hypothèse que E possède une base  $\mathcal{B}=(e_{1},\ldots,e_{n})$  constituée de vecteurs propres de u associés à des valeurs propres  $\lambda_{1},\ldots,\lambda_{n}$. Pourquoi est-il vrai que  $\mathrm{sp}(u)=\{\lambda_{1},\ldots,\lambda_{n}\}$ ? Pour tout  $\lambda\in K$ :

$\lambda\in\mathrm{sp}(u)\quad\Longleftrightarrow\quad\mathrm{Ker}(u-\lambda\mathrm{Id}_{E})\neq\{0_{E}\}\quad\Longleftrightarrow\quad\mathrm{Mat}_{\mathcal{B}}(u-\lambda\mathrm{Id}_{E})$  n'est pas inversible

$\Longleftrightarrow\quad\mathrm{diag}(\lambda_{1}-\lambda,\ldots,\lambda_{n}-\lambda)$  n'est pas inversible  $\Longleftrightarrow\quad\lambda\in\{\lambda_{1},\ldots,\lambda_{n}\}$.

(ii) Notons  $\widehat{A}$  l'endomorphisme de  $K^{n}$  canoniquement associé et  $B_{n}$  la base canonique de  $K^{n}$, et montrons que  $\widehat{A}$  est diagonalisable si et seulement si A est semblable à une matrice diagonale. Soit  $P\in\mathrm{GL}_{n}(\mathbb{K})$  de colonnes  $X_{1},\ldots,X_{n}$. Se donner P revient à se donner une base  $(X_{1},\ldots,X_{n})$  de  $K^{n}$. Par ailleurs,  $P=P_{\mathcal{B}_{n}}^{(X_{1},\ldots,X_{n})}$.

$(X_{1},\ldots,X_{n})$  est une base de vecteurs propres de A  $\Longleftrightarrow\quad\forall i\in[[1,n]],\quad\exists\lambda_{i}\in\mathbb{K},\quad\widehat{A}(X_{i})=\lambda_{i}X_{i}$ $\Longleftrightarrow\quad\exists\lambda_{1},\ldots,\lambda_{n}\in\mathbb{K},\quad\mathrm{Mat}_{(X_{1},\ldots,X_{n})}(\widehat{A})=\mathrm{diag}(\lambda_{1},\ldots,\lambda_{n})$ $\Longleftrightarrow\quad\exists\lambda_{1},\ldots,\lambda_{n}\in\mathbb{K},\quad P^{-1}\mathrm{Mat}_{\mathcal{B}_{n}}(\widehat{A})P=\mathrm{diag}(\lambda_{1},\ldots,\lambda_{n})$ $\Longleftrightarrow\quad\exists\lambda_{1},\ldots,\lambda_{n}\in\mathbb{K},\quad A=P\mathrm{diag}(\lambda_{1},\ldots,\lambda_{n})P^{-1}.$

Comme voulu,  $K^{n}$  possède une base constituée de vecteurs propres de A si et seulement si A est semblable à une matrice diagonale.

Théorème (Une condition suffisante de diagonalisabilité) Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si $A$ possède $n$ valeurs propres distinctes, alors $A$ est diagonalisable.

On dispose bien sûr d'un résultat analogue sur les endomorphismes.

✗ Attention ! La réciproque est fausse. La matrice diag(1, 1, 0) est diagonale, donc diagonalisable, mais son spectre ne contient que 2 valeurs propres et non pas 3.

Démonstration Par hypothèse, nous pouvons nous donner n vecteurs propres $X_{1},\ldots,X_{n}$ associées aux n valeurs propres distinctes $\lambda_{1},\ldots,\lambda_{n}$ de A. La famille $(X_{1},\ldots,X_{n})$ est libre d'après un résultat précédent, donc c'est une base de $K^{n}$ pour une raison de cardinal, et donc en effet A est diagonalisable.

<!-- p. 12 -->
Exemple L'endomorphisme $P \stackrel{\varphi}{\longmapsto} XP'$ de $K_{n}[X]$ est diagonalisable.

Démonstration Il nous suffit de montrer que $\varphi$ possède $n + 1$ valeurs propres distinctes. Or $\varphi(X^k) = kX^k$ pour tout $k \in [[0, n]]$, donc $X^k \in E_k(\varphi)$, donc $0, 1, \ldots, n$ sont valeurs propres de $\varphi$ — et ce sont les seules car $\varphi$ en possède au plus $\dim \mathbb{K}_n[X] = n + 1$.

Théorème (Quelques caractérisations de la diagonalisabilité) Soient $E$ un $\mathbb{K}$-espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$. Les assertions suivantes sont équivalentes:

(i) $u$ est diagonalisable.

(ii) $E = \sum_{\lambda \in \mathrm{sp}(u)} E_{\lambda}(u)$ (ou $\dim E = \sum_{\lambda \in \mathrm{sp}(u)} \dim E_{\lambda}(u)$, c'est pareil).

(iii) $u$ possède un polynôme annulateur scindé à racines simples.

(iv) Le polynôme $\prod_{\lambda \in \mathrm{sp}(u)} (X - \lambda)$ annule $u$.

On dispose bien sûr d'un résultat analogue sur les matrices carrées.

Démonstration L'implication (iv) $\Longrightarrow$ (iii) se passe commentaire.

(ii) $\Longrightarrow$ (i) Si $E = \sum_{\lambda \in \mathrm{sp}(u)} E_{\lambda}(u)$, alors en fait $E = \bigoplus_{\lambda \in \mathrm{sp}(u)} E_{\lambda}(u)$ comme nous l'avons vu, donc $E$ possède une base

constituée de vecteurs propres de u par concaténation, autrement dit u est diagonalisable.

(iii) $\Longrightarrow$ (ii) Si $u$ possède un polynôme annulateur scindé à racines simples, disons $a(X - \lambda_1)\ldots (X - \lambda_r)$ pour certains $a\in \mathbb{K}^*$ et $\lambda_1,\ldots ,\lambda_r\in \mathbb{K}$ distincts, alors $E = \mathrm{Ker}(u - \lambda_1\mathrm{Id}_E)\oplus \ldots \oplus \mathrm{Ker}(u - \lambda_r\mathrm{Id}_E)$ d'après le lemme de décomposition des noyaux car les polynômes $X - \lambda_{1},\ldots ,X - \lambda_{r}$ sont premiers entre eux deux à deux. Quitte à réordonner $\lambda_1,\ldots ,\lambda_r$, on peut supposer sans perte de généralité que $\mathrm{Ker}(u - \lambda_i\mathrm{Id}_E)\neq \{0_E\}$ pour tout $i\in [[1,p]]$ et $\mathrm{Ker}(u - \lambda_j\mathrm{Id}_E) = \{0_E\}$ pour tout $j\in [[p + 1,r]]$. Dans ces conditions, $\lambda_1,\ldots ,\lambda_p$ sont valeurs propres de $u$, mais pas $\lambda_{p + 1},\ldots ,\lambda_r$, et $E = \sum_{1\leqslant i\leqslant p}E_{\lambda_i}(u)\subset \sum_{\lambda \in \mathrm{sp}(u)}E_\lambda (u)\subset E$, donc $E = \sum_{\lambda \in \mathrm{sp}(u)}E_\lambda (u)$.

(i) $\Longrightarrow$ (iv) Si $u$ est diagonalisable, alors $\operatorname{Mat}_{\mathcal{B}}(u) = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$ pour une certaine base $\mathcal{B}$ de $E$ et certains $\lambda_1, \ldots, \lambda_n \in \operatorname{sp}(u)$, donc en notant $P$ le polynôme de l'assertion (iv):

$$
\operatorname{Mat}_{\mathscr {B}} \bigl (P (u) \bigr) = P \bigl (\operatorname{Mat}_{\mathscr {B}} (u) \bigr) = \operatorname{diag} \bigl (P (\lambda_{1}), \dots , P (\lambda_{n}) \bigr) = \operatorname{diag} (0, \dots , 0) = 0,
$$

donc $P(u) = 0_{\mathcal{L}(E)}$, donc $P$ annule $u$.

En pratique, nous avons déjà appris à diagonaliser les matrices. Pour diagonaliser $A \in \mathcal{M}_{n}(\mathbb{K})$, on détermine ses éléments propres en résolvant l'équation $AX = \lambda X$ d'inconnue $X \in \mathbb{K}^{n}$ pour tout $\lambda \in \mathbb{K}$, i.e. en calculant $\operatorname{Ker}(A - \lambda I_{n})$. Si la somme des dimensions obtenues vaut $n$, alors $A$ est diagonalisable.

La diagonalisation a de multiples applications, dont le très scolaire calcul des puissances d'une matrice. Les puissances d'une matrice diagonale étant faciles à calculer, on calcule aisément les puissances d'une matrice diagonalisable en commençant par la diagonaliser.

$$
\text { Example } \quad \text { On pose } A = \left( \begin{array}{ccc} - 1 & 3 & 3 \\ 3 & -1 & -3 \\ -3 & 3 & 5 \end{array} \right). \text { Pour tout } k \in \mathbb {N}: \quad A^{k} = \left( \begin{array}{ccc} (-1)^{k} & a_{k} & a_{k} \\ a_{k} & (-1)^{k} & -a_{k} \\ -a_{k} & a_{k} & 2^{k} + a_{k} \end{array} \right) \quad \text { où } a_{k} = 2^{k} - (-1)^{k}.
$$

Démonstration Nous avons calculé les sous-espaces propres de $A$ dans un exemple précédent. En l'occurrence, $E_{2}(A) = \operatorname{Vect}\bigl((1,1,0),(1,0,1)\bigr)$ et $E_{-1}(A) = \operatorname{Vect}\bigl((1,-1,1)\bigr)$, donc $\dim E_2(A) + \dim E_{-1}(A) = 2 + 1 = 3$, donc $A$ est diagonalisable.

## L18 p. 13, lignes 608-834
Les propositions suivantes sont équivalentes :

(i) x est un vecteur propre de u.

(ii)  $X = \text{Mat}_{\mathfrak{B}}(x)$  est un vecteur propre de A.

### 2. Diagonalisation

### 2.1. Endomorphisme diagonalisable

Définition : Endomorphisme diagonalisable

Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ de dimension finie $n$ ($n \in \mathbb{N}^*$). On dit que $u$ est diagonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

Remarque : Une telle base est constituée de vecteurs propres de u et n'est pas unique. On parle de base de diagonalisation.

Vocabulaire : « Diagonaliser un endomorphisme u » consiste à trouver une base de diagonalisation. C'est-à-dire une base de vecteurs propres de u. On l'obtient par réunion de bases de chacun des sous-espaces vectoriels propres.

Exemple 2.1.1.: Soit E un K-espace vectoriel de dimension finie n (∈ N\* $\{1\}$ ). Soit F et G deux sous-espaces vectoriels supplémentaires dans E de dimensions respectives m et n-m et k ∈ K.
Soit h l'homothétie vectorielle de rapport k, p le projecteur sur F parallèlement à G et s la symétrie vectorielle par rapport à F parallèlement à G. Justifier que h, p et s sont diagonalisables.

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

u est diagonalisable si et seulement s'il existe une base de E formée uniquement de vecteurs propres de u.

Démonstration à connaître par double implication

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

=> Supposons que u soit diagonalisable donc il existe une base  $B = (e_1, \ldots, e_n)$.

telle que:  $Mat_B(u) = diag(\lambda_1, \ldots, \lambda_n)$  avec  $\lambda_1, \ldots, \lambda_n \in K$  (pas forcément distincts)

Donc  $\forall i \in [|1, n|]$,  $u(e_i) = \lambda_i e_i$  donc  $\forall i \in [|1, n|]$,  $e_i$  est un vecteur propre de u.

<= Supposons qu'il existe une base  $B = (e_1, \ldots, e_n)$  avec  $e_1, \ldots, e_n$  vecteurs propres de u

Donc  $\forall i \in [|1, n|]$,  $\exists \lambda_i \in K$,  $u(e_i) = \lambda_i e_i$.

Donc  $Mat_B(u) = \begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_n \end{pmatrix}$  donc u est diagonalisable.

Théorème : Caractérisation 2 par les sous-espaces vectoriels propres

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

u est diagonalisable si et seulement si la somme (directe) des sous-espaces vectoriels propres de u est égale à E.

<!-- p. 14 -->
Autrement dit, $u$ est diagonalisable $\underline{ssi} E = \bigoplus_{\lambda \in Sp(u)}E_{\lambda}(u)$.

Démonstration par double implication
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

$$
B = (e_{1}, \dots , e_{n}).
$$

$\Longrightarrow$ Supposons que $u$ soit diagonalisable donc il existe une base $B=(e_1,\dots,e_n)$

$$
e_{1}, \ldots , e_{n}.
$$

avec $e_1,\dots,e_n$ vecteurs propres de $u$ telle que :

$$
M a t_{B} (u) = d i a g (\lambda_{1}, \dots , \lambda_{n})
$$

$$
\text { On a: } \forall i \in [ | 1, n | ], e_{i} \in \bigoplus E_{\lambda} (u)
$$

$\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$

$$
\underset {=} {\operatorname{Vect}} \left(e_{1}, \dots , e_{n}\right) \subset \bigoplus_{\lambda \in S p (u)} E_{\lambda} (u)
$$

Donc $\mathrm{Vect}(e_1,\dots,e_n)\subset\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$

$$
\overline {{E}} \subset \dots \textcircled {+} \underset {\lambda \in S p (u)} {E_{\lambda} (u)}.
$$

Donc $E\subset\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$

$$
(\bigoplus_{\lambda \in S p (u)} E_{\lambda} (u) \subset E)
$$

$$
\underset {\lambda \in S p (u)} {E_{\lambda} (u)} = E
$$

L'autre inclusion ($\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)\subset E$) est triviale donc $\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)=E$

$\Leftarrow$ Supposons que $\bigoplus_{\lambda \in Sp(u)} E_{\lambda}(u) = E$ Soit $B = (e_1, \ldots, e_n)$ une base adaptée à cette décomposition en somme directe. Donc chaque $e_i$ est un vecteur propre de u Alors (caractérisation 1) u est diagonalisable

Théorème : Caractérisation 3 par les dimensions des sous-espaces vectoriels propres
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
u est diagonalisable si et seulement si dim $E = \sum_{\lambda \in Sp(u)} \dim E_{\lambda}(u)$.

Démonstration

Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.

On sait que la somme des sev propres est directe donc $u$ diagonalisable

$$
\Longleftrightarrow \bigoplus_{\lambda \in S p (u)} E_{\lambda} (u) = E \quad \Longleftrightarrow \quad d i m E = \sum_{\lambda \in S p (u)} d i m E_{\lambda} (u)
$$

Théorème : Caractérisation 4 par le polynôme caractéristique
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
u est diagonalisable si et seulement si
• le polynôme caractéristique de u est scindé sur K.
et • si l'ordre de multiplicité de chaque valeur propre est égale à la dimension du sous-espace vectoriel propre associé.

Démonstration par double implication
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

$\Longrightarrow$ Supposons que $u$ est diagonalisable

$$
B = (e_{1}, \dots , e_{n})
$$

Soit $B=(e_1,\dots,e_n)$ une base de vecteurs propres de $u$, adaptée à la décomposition

$$
E_{\lambda_{i}} (u) \text { où } \lambda_{i}
$$

en somme directe selon les $E_{\lambda_i}(u)$ où $\lambda_i$ sont les valeurs propres, au nombre de $p$

$$
\chi_{u} (X) = \det (X i d_{E} - u) = \prod^{r} (X - \lambda_{i})^{d i m (E_{\lambda_{i} (u)})}
$$

$$
\chi_{u} (X)
$$

Donc $\chi_u(X)=\det(X\mathrm{id}_E-u)=\prod_{i=1}^{p}(X-\lambda_i)^{\dim E_{\lambda_i}(u)}$ (déterminant diagonal). Donc $\chi_u(X)$ est scindé sur $K$

$$
\lambda_{i} (m_{\lambda_{i}} (u)) \text { est } d i m (E_{\lambda_{i}. (u.)})
$$

l'ordre de multiplicité de $\lambda_i$ ($m_{\lambda_i}(u)$) est $\dim(E_{\lambda_i}(u))$

$\Longleftarrow$ Supposons que $\dots$ Donc on a: $\chi_u(X) = \prod_{i=1}^{p}(X - \lambda_i)^{dim(E_{\lambda_i(u)})}$ et $\cdot m_{\lambda_i(u)} = dim(E_{\lambda_i}(u))$ pour $i\in [|1,p|]$ $\mathsf{L}_{\to}$ avec $\sum_{i=1}^{p}m_{\lambda_i}(u)=n$

<!-- p. 15 -->
Ainsi $\sum_{i=1}^{p} m_{\lambda_i}(u) = n = dim E$ donc u est diagonalisable (caractérisation 3) $= \sum_{i=1}^{p} dim(E_{\lambda_i}(u))$

Théorème : Condition suffisante 1 de diagonalisabilité
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n. Si u admet n valeurs propres distinctes, alors u est diagonalisable.

### Démonstration

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

Supposons que u admet n valeurs propres distinctes $\lambda_{1},\ldots,\lambda_{n}$

Soit $e_1, \ldots, e_n$ n vecteurs propres respectivement associés.

Comme les valeurs propres sont distinctes alors $B = (e_{1}, \ldots, e_{n})$ est libre

or, dim E = n, alors B est une base de E, formée de vecteurs propres de u

Donc u est diagonalisable (caractérisation 1)

Théorème : Condition suffisante 2 de diagonalisabilité
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n. Si $\chi_{u}$ est scindé sur K et à racines simples, alors u est diagonalisable.

### Démonstration

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
Supposons que $\chi_{u}(X)$ est scindé et à racines simples
Alors $\chi_{u}(X)=\prod_{i=1}^{p}(X-\lambda_{i})^{1}$ p étant le nombre de valeurs propres distinctes
or $\deg(\chi_{u}(X))=n$ donc $\sum_{i=1}^{n}1=n$ Donc il y a p = n valeurs propre distinctes, donc u est diagonalisable

Remarque : Si un endomorphisme d'un R-espace vectoriel de dimension n admet n - 1 valeurs propres réelles, alors il en admet n.

### 2.2. Matrice diagonalisable

Définition : Matrice diagonalisable

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$.

On dit que  $A$  est diagonalisable si  $A$  est semblable à une matrice diagonale.

Autrement dit, s'il existe  $P \in \mathrm{GL}_{n}(\mathbf{K})$  et  $D$  diagonale, telles que  $A = PDP^{-1}$.

Remarque : Une autre définition équivalente est de dire que $A$ est diagonalisable si l'endomorphisme canoniquement associé à $A$ est lui-même diagonalisable.

Remarque : Si A est diagonalisable, alors les coefficients diagonaux sont nécessairement les valeurs propres de A, avec leur multiplicité.

Remarque : Soit $A$ une matrice diagonalisable de $\mathcal{M}_{n}(\boldsymbol{K})$. Notons $D = \operatorname{Diag}(\lambda_{1}; \ldots; \lambda_{n})$.

On a $P \in \mathrm{GL}_n(\mathbf{K})$ et $D$ diagonale, telles que $A = PDP^{-1}$ ou encore $AP = PD$.

Notons $P = (C_{1} \ldots C_{n})$.

Donc $AP = (AC_{1}\dots AC_{n})$ et $PD = (\lambda_{1}C_{1}\dots \lambda_{n}C_{n})$.

Donc, en identifiant les colonnes, on obtient : $\forall j\in[[1;n]],AC_{j}=\lambda_{j}C_{j}$.

On voit alors que les colonnes de P sont des vecteurs propres de la matrice A.

<!-- p. 16 -->
Astuce classique : Quand on est en présence d'une matrice que l'on cherche à diagonaliser, on calcule la somme des colonnes. Si on trouve un vecteur colonne du type $\lambda \times \begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}$, alors on peut conclure que $\lambda$ est valeur propre pour le

(de) vecteur propre

$$
\left( \begin{array}{c} 1 \\ \vdots \\ 1 \end{array} \right).

## L18 p. 16, lignes 847-889
Et si on obtient $\lambda\times(\vdots)=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé :

$$
A X = \lambda X \text { avec } X \neq 0.
$$

Exemple 2.2.1.: Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A = \begin{pmatrix} 1 & 0 & 3 \\ -1 & 4 & 1 \\ 2 & 0 & 2 \end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

Théorème : Caractérisations

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$. Les propositions suivantes sont équivalentes :

(i) A est diagonalisable.

(ii) L'endomorphisme de  $K^{n}$  canoniquement associé à A est diagonalisable.

(iii) Tout endomorphisme d'un K-espace vectoriel de dimension n dont la matrice dans une base est A, est diagonalisable.

(iv) Il existe une base de  $\mathcal{M}_{n,1}(\mathbf{K})$  formée de vecteurs propres de A.

(v) La somme (directe) des sous-espaces vectoriels propres de A est égale à  $\mathcal{M}_{n,1}(\mathbf{K})$.

(vi) La somme des dimensions des sous-espaces vectoriels propres de A est égale à n.

(vii) Le polynôme caractéristique de A est scindé sur K et l'ordre de multiplicité de chaque valeur propre de A est égal à la dimension du sous-espace vectoriel propre associé.

Théorème : Condition suffisante de diagonalisabilité

Soit $A \in \mathcal{M}_n(\mathbf{K})$.

Si le polynôme caractéristique de $A$ est scindé sur $\mathbf{K}$ et à racines simples, alors $A$ est diagonalisable.

Exemple 2.2.2.: Montrer que la matrice $A = \begin{pmatrix} 0 & 3 & -1 \\ 2 & 1 & -1 \\ 2 & -3 & 3 \end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.

Exemple 2.2.3. : De tête, déterminer les valeurs propres de

$$
A = \left( \begin{array}{ccc} 1 & 0 & 4 \\ -1 & 4 & 2 \\ 2 & 0 & 3 \end{array} \right).
$$

### 3. Trigonalisation

## L18 p. 23, lignes 1462-1556
$$
= (X - 1) \left| \begin{array}{l l} X - 1 & 2 \\ 0 & X + 1 \end{array} \right| = (X - 1) \left[ (X - 1) (X + 1) \right] = (X - 1)^{2} (X + 1)
$$

$$
d c S p (h) = \{1; - 1 \} e f m_{-1} (h) = 2 m_{1} (h) = 1
$$

$$
E \quad | K_{e v} \quad d i m E = n \in N^{*} \setminus \{1 \}
$$

$F$ et $G$ deux sev de $E$, $F\oplus G=E$, $\dim F=m\in[[1;n-1]]$, $\dim G=n-m$, $F\neq\{0_E\}$, $G\neq\{0_E\}$, $G\neq E$, $F\neq E$

$$
h: E \rightarrow E
$$

1. $h:E\to E$, $k\in K$

$$
h = K x i d_{E}
$$

$$
\text { Sait } B \text { une base quelconque de } E \quad \text { Mat }_{A} (h) = K I_{n} = \text { diag } (k, \ldots , k)
$$

$x\mapsto kx$

$$
\text { donc h est diagonalisable }
$$

$$
p: E \rightarrow E
$$

2. $p:E\to E$, $x\mapsto x_F$, $p$ projecteur sur $F$ (ensemble des vecteurs invariants de $p$) parallèlement à $G$

$$
\begin{array}{cc} = x_{F} + x_{G} \\ \in F & \in G \end{array}
$$

$$
\text { Soit } B_{F} \text { une base de } F: B_{F} = (f_{1}, \dots , f_{m})
$$

$$
\text { Sait } B_{5} \text { une base de } G: B_{5} = (g_{m + 1},.., g_{m})
$$

$$
\text { et } B = B_{F} \cup B_{G} \text { une base adaptée à la de - composition en somme directe }
$$

$$
\operatorname{Mat}_{0} (p) = \left( \begin{array}{cc} 1 \setminus 0 & 0 \\ 0 \setminus 1 & 0 \\ \hline 0 & 0 \setminus 0 \\ p (B_{F}) & p (B_{G}) \end{array} \right) \begin{array}{l} B_{F} \\ B_{G} \end{array}
$$

Rappel : $F=E_1(p)=\mathrm{Ker}(\mathrm{id}_E-p)$ et $G=E_0(p)=\mathrm{Ker}(p)$ donc $p$ est diagonalisable

3.

$$
s: E \rightarrow E
$$

$$
8: \text { Symétrie veckerielle par rapport à F // a G }
$$

$x\mapsto x_F-x_G$

$$
\operatorname{Mat}_{B} (s) = \left( \begin{array}{ccc} 1 & 0 \\ 0 & 1 & 0 \\ \hline 0 & 1 & 0 \\ & 0 & -1 \end{array} \right)_{B_{F}}^{B_{F}} = \operatorname{diag} (1, \dots , 1; \underbrace {1 , \dots ,-1})
$$

donc $s$ est diagonalisable

(colonnes de la matrice) $s(B_F)$ puis $s(B_G)$

$$
= \ker (-i d_{\varepsilon} - 8) = \ker (\Delta + i d_{\varepsilon})
$$

Rappel : $F=E_1(s)=\mathrm{Ker}(\mathrm{id}_E-s)=\mathrm{Ker}(s-\mathrm{id}_E)$ et $G=E_{-1}(s)=\mathrm{Ker}(-\mathrm{id}_E-s)$

<!-- p. 24 -->
$$
\text { Notens } A = \left( \begin{array}{l l l} 1 & 0 & 3 \\ -1 & 4 & 1 \\ 2 & 0 & 2 \end{array} \right), \text { Notens } A = (C_{1} C_{2} C_{3}) \text { on constate que } C_{1} + C_{2} + C_{3} = \left( \begin{array}{l} 4 \\ 4 \\ 4 \end{array} \right)
$$

$$
\text { donc } 4 \text { est valeurs propre et } (\frac {1}{7}) \text { est un vecteur propre associé à } 4.

## L18 p. 24, lignes 1618-1664
r g = 2 \text { danc } \quad \dim E_{-1} (A) = -1
$$

$$
\text { on } a 3 C_{1} + C_{2} = 2 C_{3}
$$

<!-- p. 25 -->
$$
A = \left( \begin{array}{l l l} 0 & 3 & -1 \\ 2 & 1 & -1 \\ 2 & -3 & 3 \end{array} \right)
$$

$$
\det (X I_{3} - A) = \left| \begin{array}{l l l} x & -3 & 1 \\ -2 & x - 1 & 1 \\ -2 & 3 & x - 3 \end{array} \right| = \left| \begin{array}{l l l} x & -3 & 1 \\ 0 & x - 4 & 4 - x \\ -2 & 3 & x - 3 \end{array} \right| = \left| \begin{array}{l l l} x & -2 & 1 \\ 0 & 0 & 4 - x \\ -2 & x & x - 3 \end{array} \right|
$$

$$
e_{2} = e_{2} - e_{3}
$$

du vecteur propre $e_2$

$$
= - (4 - x) \left| \begin{array}{l l} x & -2 \\ -2 & x \end{array} \right|
$$

$$
\begin{array}{r l} & = (x - 4) [ x^{2} - 4 ] \\ & = (x - 4) (x - 2) (x + 2) \end{array}
$$

$$
\rightarrow \text { scind\'e seu } \mathbb {R} \text { est a racine simple dc A est diagonalisable. }
$$

3 valeurs propres simples

$$
1 \leq \dim E_{2} (A) \leq m_{2} (A) \quad \text { or } \quad m_{-2} (A) = m_{2} (A) = m_{4} (A) = 1 \quad \text { and } \quad \dim E_{2} (A) = \dim E_{2} (A) = \dim E_{4} (A) = 1
$$

$$
A = \left( \begin{array}{l l} 0 & -1 \\ 1 & 2 \end{array} \right)
$$

$$
\det (x_{2} - A) = \left| \begin{array}{l l} x & 1 \\ -1 & x - 2 \end{array} \right| = x (x - 2) + 1
$$

## L19 p. 6, lignes 342-501
Exercice 3

Soit $A\in \mathcal{M}_n(\mathbb{K})$

(i) Comparer les polynômes caractéristiques de $A$ et $2A$. Que dire si $A$ et $2A$ sont semblables?

(ii) On suppose que $A \in \mathrm{GL}_n(\mathbb{K})$. Comparer les polynômes caractéristiques de $A$ et $A^{-1}$, de $A$ et $\operatorname{Com}(A)$.

### II | Diagonalisation d'un endomorphisme

Par la suite, u désignera toujours un endomorphisme du K-espace vectoriel E de dimension finie n.

L'endomorphisme u est dit diagonalisable s'il existe une base de E dans laquelle sa matrice est diagonale.

Définition 6.19 : Diagonalisabilité d'un endomorphisme — L'endomorphisme $u$ est dit diagonalisable s'il existe une base de $E$ dans laquelle sa matrice est diagonale.

Dans une telle base, la matrice de $u$ est de la forme $\begin{bmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{bmatrix}$ avec $\lambda_i$ valeur propre de $u$.

Diagonaliser un endomorphisme, c'est déterminer une base de $E$ constituée de vecteurs propres de $u$.

Quelques remarques :

- Les $\lambda_{i}$ apparaissent dans la matrice précédente autant de fois que leur ordre de multiplicité.

- La matrice de $u$ dans une base quelconque est alors semblable à une matrice diagonale.

<!-- p. 7 -->
### Exemples

| id $_{E}$ est diagonalisable; un projecteur est diagonalisable.

Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

Définition 6.20 : Diagonalisabilité d'une matrice — Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

Rappel : Deux matrices semblables ont même trace, même déterminant et même polynôme caractéristique donc mêmes valeurs propres.

Attention, une matrice (ou un endomorphisme) n'est pas toujours diagonalisable! De plus, l'ensemble des matrices (ou des endomorphismes) diagonalisables n'est pas stable par addition, ni par composition.

### Exemple

Soit $M=\begin{bmatrix}0&1\\ 0&0\end{bmatrix}$. Clairement, $\mathrm{Sp}(M)=\{0\}$. Si M était diagonalisable, $M=P\times\begin{bmatrix}0&0\\ 0&0\end{bmatrix}\times P^{-1}=\begin{bmatrix}0&0\\ 0&0\end{bmatrix}$. Absurde!

Remarquons par ailleurs que $E_{0}(M)=\operatorname{Vect}\left(\begin{bmatrix}1\\ 0\end{bmatrix}\right)$.

À quelle condition un endomorphisme est-il diagonalisable? De façon grossière, il faut et il suffit qu'il admette suffisamment de vecteurs propres pour pouvoir former une base de E et ainsi construire une matrice diagonale. C'est exactement ce qu'expriment les théorèmes suivants. Mais rappelons auparavant que :

$$
E = \bigoplus_{i = 1}^{p} F_{i} \quad \stackrel {\mathrm{def.}} {\Longleftrightarrow} \quad \forall x \in E \quad \exists ! (x_{1}, \ldots , x_{p}) \in F_{1} \times \dots \times F_{p} \quad x = x_{1} + \dots + x_{p}
$$

$\stackrel{\mathrm{prop}}{\Longleftrightarrow}$ la concatenation de bases de $F_{1},\ldots ,F_{p}$ est une base de $E$

$$
\stackrel {\text {prop}} {\Longleftrightarrow} \sum_{i = 1}^{p} F_{i} \text {est directe et dim} (E) = \sum_{i = 1}^{p} \dim (F_{i})
$$

Théorème 6.21 : Condition nécessaire et suffisante de diagonalisabilité (1)

L'endomorphisme $u$ est diagonalisable si et seulement si $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}$.

### Démonstration

Raisonnons par double implication :

$\Longleftarrow$ Soit $(e_{1},\ldots,e_{n})$ une base de E obtenue par concatenation de bases des sous-espaces $E_{\lambda}$.

$$
u (e_{i}) = \lambda_{i} e_{i}
$$

Par définition, $u(e_i)=\lambda_ie_i$ donc la matrice représentative de $u$ dans cette base est diagonale.

$\Longrightarrow$ Réciproquement, si $(e_1,\ldots ,e_n)$ est une base de vecteurs propres de $u$, tout vecteur de $E$ s'écrit bien comme combinaison linéaire d'éléments des sous-espaces propres $E_{\lambda_i}$. Par ailleurs, cette décomposition est unique puisque ces sous-espaces sont en somme directe (cf. section I).

Corollaire 6.22

L'endomorphisme $u$ est diagonalisable si et seulement si $\dim(E) = \sum_{\lambda \in \mathrm{Sp}(u)} \dim(E_{\lambda})$.

- Théorème 6.23 : Condition nécessaire et suffisante de diagonalisabilité (2)
L'endomorphisme $u$ est diagonalisable ssi $\chi_u$ est scindé et pour tout $\lambda \in \mathrm{Sp}(u)$, $\dim E_{\lambda} = m(\lambda)$.

<!-- p. 8 -->
### Démonstration

Raisonnons là encore par double implication.

$\Longrightarrow$ Notons $\alpha_{i}$ la dimension de $E_{\lambda_{i}}$. La matrice de u dans une base de diagonalisation est de la forme :

$$
M = \left[ \begin{array}{ccc} \lambda_{1} I_{\alpha_{1}} & & \\ & \ddots & \\ & & \lambda_{p} I_{\alpha_{p}} \end{array} \right]
$$

Ainsi, $\chi_{u} = \chi_{M} = (X - \lambda_{1})^{\alpha_{1}} \times \cdots \times (X - \lambda_{p})^{\alpha_{p}}$. Le polynôme caractéristique de $u$ est donc scindé et l'ordre de multiplicité de $\lambda_{i}$ vaut $\dim(E_{\lambda_{i}})$ et ceci, quel que soit $i \in [[1, p]]$.

Supposons que $\chi_u$ est scindé et que $m(\lambda) = \dim(E_\lambda)$ pour toute valeur propre $\lambda$. On a alors :

$$
\dim (E) = \deg (\chi_{u})_{\text { scindé }} = \sum_{\lambda \in \operatorname{Sp} (u)} m (\lambda) = \sum_{\lambda \in \operatorname{Sp} (u)} \dim (E_{\lambda})
$$

Corollaire 6.24

Si $\chi_{u}$ n'est pas scindé, $u$ n'est pas diagonalisable.

Théorème 6.25 : Condition suffisante de diagonalisabilité

Si $\chi_{u}$ est scindé et n'admet que des racines simples, alors u est diagonalisable.

### Démonstration

En effet, si $\lambda$ est valeur propre simple de $u$ alors $\dim E_{\lambda} = 1 = m(\lambda)$.

Pour les $\frac{5}{2}$, rappelons comme résultat supplémentaire que toute matrice symétrique réelle est diagonalisable au moyen d'une matrice de passage orthogonale.

Plan de diagonalisation — (hors cas particulier)

① Étude de la diagonalisabilité de u.

- On détermine $\chi_{u}$.

- Si $\chi_{u}$ n'est pas scindé, $u$ n'est pas diagonalisable. Dans $\mathbb{C}$, $\chi_{u}$ est toujours scindé.

- Si $\chi_{u}$ est scindé, on compare $\dim E_{\lambda}$ et $m(\lambda)$. À ce stade, il n'est pas utile de déterminer une base de $E_{\lambda}$. On remarquera que $\dim E_{\lambda} = n - \mathrm{rg}(M - \lambda I_n)$. (théorème du rang)

② Diagonalisation de $u$ lorsque c'est possible.

On détermine une base de $E_{\lambda}$ pour chaque valeur propre en résolvant l'équation $MX = \lambda X$ et on concatène les bases obtenues.

### Exemples

Les matrices suivantes sont-elles diagonalisables? Si oui, les diagonaliser.

$$
A = \left[ \begin{array}{ccc} 5 & 1 & -1 \\ 2 & 4 & -2 \\ 1 & -1 & 3 \end{array} \right]; \quad B = \left[ \begin{array}{ccc} 8 & -1 & 2 \\ 7 & 0 & 2 \\ -18 & 3 & -4 \end{array} \right]; \quad C = \left[ \begin{array}{ccc} 0 & 1 & 0 \\ -1 & 0 & 1 \\ 0 & -1 & 0 \end{array} \right]
$$

$\chi_A = (X - 2)(X - 4)(X - 6)$, $A$ diagonalisable. $\chi_B = (X - 2)(X - 1)^2$ et $\dim E_1 = 1$ donc $B$ n'est pas diagonalisable. $\chi_C = X(X^2 + 2)$, $C$ diagonalisable dans $\mathcal{M}_3(\mathbb{C})$ mais pas dans $\mathcal{M}_3(\mathbb{R})$.

Pour finir, on notera que diagonaliser un endomorphisme revient à l'exprimer comme une combinaison linéaire de projecteurs.

### Exercice 4

Soient $u \in \mathcal{L}(E)$ diagonalisable et $\lambda \in \mathrm{Sp}(u)$. On note $p_{\lambda}$ le projecteur spectral associé à $\lambda$, i.e. la projection sur $E_{\lambda}(u)$ parallèlement à la somme des autres sous-espaces propres. Montrer que $p_{\lambda}$ est un polynôme en $u$.

### Exercice 5

Trouver le spectre d'une matrice compagnon et une condition nécessaire et suffisante de diagonalisabilité.

<!-- p. 9 -->
### III | Trigonalisation d'un endomorphisme

### 1 - Définition

Définition 6.26 : Trigonalisabilité

## L20 p. 4, lignes 142-301
3. Si $A = (a_{i,j})_{1 \leq i,j \leq n}$ est triangulaire alors $\chi_A(X) = \prod_{i=1}^{n}(X - a_{i,i})$ et $\operatorname{Sp}(A) = \{a_{1,1}, \ldots, a_{n,n}\}$.

Propriété 2. (cas des matrices semblables) Si A et B sont des matrices semblables alors elles ont le même polynôme caractéristique et donc les mêmes valeurs propres avec mêmes multiplicités.

Exercice 5. Montrer que $A = \left( \begin{array}{rrr}3 & -1 & 1\\ 2 & 0 & 1\\ 1 & -1 & 2 \end{array} \right)$ et $B = \left( \begin{array}{rrr}1 & 0 & 0\\ 0 & 2 & 1\\ 0 & 0 & 2 \end{array} \right)$ sont semblables.

⚠️ Deux matrices ayant le même polynôme caractéristique ne sont pas nécessairement semblables.

### 2 Réduction d'un endomorphisme

### 2.1 Diagonalisation d'un endomorphisme

Définition 4. (endomorphisme diagonalisable)

On dit que $f$ est diagonalisable ssi il existe une base $\mathcal{B}$ de $E$ telle que $\text{Mat}_{\mathcal{B}}(f)$ est diagonale.

Autrement dit, $f$ est diagonalisable ssi il existe une base $\mathcal{B}$ de $E$ de vecteurs propres de $f$.

Remarque : Si $\operatorname{Mat}_{\mathcal{B}}(f) = \operatorname{diag}(\lambda_{1}, \cdots, \lambda_{n})$, alors les $\lambda_{i}$ sont les valeurs propres de f comptées avec multiplicité et B est une base de E de vecteurs propres de f associés à $\lambda_{1}, \cdots, \lambda_{n}$ respectivement.

<!-- p. 5 -->
Application : (cas des homothéties, projecteurs et symétries vectorielles, à savoir)

- Toute base $\mathcal{B}$ de $E$ est une base de diagonalisation de l'homothétie $h_{\lambda}$ :

$$
\mathrm{Mat}_{\mathcal {B}} (h_{\lambda}) = \lambda I_{n} = \mathrm{diag} (\lambda , \dots , \lambda) \quad \mathrm{et} \quad \chi_{h_{\lambda}} (X) = (X - \lambda)^{n},
$$

$$
\operatorname{donc} \operatorname{Sp} (h_{\lambda}) = \{\lambda \}, E_{\lambda} (h_{\lambda}) = E \text {et} m_{\lambda} = n = \dim (E).
$$

- Si $\mathcal{B}$ est une base adaptée à la décomposition $E = F \oplus G$, $\dim(E) = n$ et $\dim(F) = r$, alors

1. le projecteur $p$ sur $F$ parallèlement à $G$ est diagonalisable dans la base $\mathcal{B}$ et on a :

$$
\operatorname{Mat}_{\mathcal {B}} (p) = \operatorname{diag} (\underbrace {1 , \cdots , 1}_{r \text {valeurs}}, \underbrace {0 , \cdots , 0}_{n - r \text {valeurs}}) \quad \mathrm{et} \quad \chi_{p} (X) = (X - 1)^{r} X^{n - r},
$$

$$
\operatorname{donc} \operatorname{Sp} (p) = \{0, 1 \}, E_{1} (p) = F, E_{0} (p) = G, m_{1} = r = \dim (F) \text {et} m_{0} = n - r = \dim (G);
$$

2. la symétrie $s$ par rapport à $F$ parallèlement à $G$ est diagonalisable dans la base $\mathcal{B}$ et on a :

$$
\mathrm{Mat}_{\mathcal {B}} (s) = \mathrm{diag} (\underbrace {1 , \cdots , 1}_{r \mathrm{valeurs}}, \underbrace {-1 , \cdots ,-1}_{n - r \mathrm{valeurs}}) \quad \mathrm{et} \quad \chi_{s} (X) = (X - 1)^{r} (X + 1)^{n - r},
$$

$$
\operatorname{donc} \operatorname{Sp} (s) = \{-1, 1 \}, E_{1} (s) = F, E_{-1} (s) = G, m_{1} = r = \dim (F) \text { et } m_{-1} = n - r = \dim (G).
$$

### Exercice 6. Soit $A \in \mathcal{M}_n(\mathbb{R})$ de trace non nulle. Pour $M \in \mathcal{M}_n(\mathbb{R})$, $u(M) = tr(M)A - tr(A)M$.

Montrer que $u \in \mathcal{L}(\mathcal{M}_{n}(\mathbb{R}))$, déterminer ses éléments propres et justifier que $u$ est diagonalisable.

### Théorème 5. (conditions nécessaires et suffisantes de diagonalisabilité)

Si f admet exactement k valeurs propres distinctes $\lambda_{1},\cdots,\lambda_{k}$, alors on a :

f est diagonalisable ssi $E = E_{\lambda_{1}}(f) \oplus \cdots \oplus E_{\lambda_{k}}(f)$

$$
s s i \dim (E) = \dim (E_{\lambda_{1}} (f)) + \dots + \dim (E_{\lambda_{k}} (f))
$$

$ssi \chi_{f}(X) \text{ est } scindé \text{ et } \forall i \in [1, k], \dim(E_{\lambda_{i}}(f)) = m_{\lambda_{i}}.$

### Corollaire 2. (condition nécessaire de diagonalisabilité)

Si f est diagonalisable alors $\chi_f(X)$ est scindé (produit de polynômes de degré 1).

Autrement dit, si $\chi_f(X)$ n'est pas scindé alors f n'est pas diagonalisable.

<!-- p. 6 -->
Corollaire 3. (condition suffisante de diagonalisabilité)

Si $\chi_f(X)$ est scindé à racines simples alors $f$ est diagonalisable.

Autrement dit, si f admet $n = \dim(E)$ valeurs propres distinctes alors f est diagonalisable.

Définition 5. (matrice carrée diagonalisable) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$.

A est dite diagonalisable dans K ssi A est semblable à une matrice diagonale de $\mathcal{M}_{n}(\mathbb{K})$ :

il existe $P \in \mathcal{M}_n(\mathbb{K})$ invertible et $D \in \mathcal{M}_n(\mathbb{K})$ diagonale telles que $A = PDP^{-1}$.

Remarque : A est diagonalisable ssi $f \in \mathcal{L}(\mathbb{K}^{n})$ canoniquement associé à A est diagonalisable. Dans ce cas, les coefficients diagonaux de $D = \text{diag}(\lambda_{1}, \cdots, \lambda_{n})$ semblable à A sont les valeurs propres de A comptées avec multiplicité et les colonnes $(C_{1}, \cdots, C_{n})$ de P forment une base de $K^{n}$ de vecteurs propres de A associés à $\lambda_{1}, \cdots, \lambda_{n}$ respectivement. Les résultats concernant la diagonalisabilité de f s'appliquent naturellement à A.

Exercice 7. Les matrices suivantes sont-elles diagonalisables dans $\mathbb{R}$ ? Sont-elles semblables?

$$
A = \left( \begin{array}{ccc} 5 & -4 & 2 \\ 4 & -3 & 2 \\ 2 & -2 & 2 \end{array} \right),
$$

$$
B = \left( \begin{array}{ccc} 1 & -1 & 1 \\ -2 & 1 & 1 \\ -2 & 0 & 2 \end{array} \right).
$$

Application : (quelques cas particuliers, à savoir)

1. $\operatorname{Si} \operatorname{rg}(A) = 1$ et $\operatorname{tr}(A) = \lambda \neq 0$ alors on a:

A est diagonalisable de valeurs propres 0 de multiplicité n - 1 et $\lambda$ de multiplicité 1.

2. Si A admet une unique valeur propre $\lambda$ alors on a : A est diagonalisable ssi $A = \lambda I_{n}$.

3. Si A est diagonalisable alors $A^{k}$ ( $k \in N$ ), $A^{T}$ et $A^{-1}$ (si A invertible) le sont aussi.

Exercice 8. Les matrices suivantes sont-elles diagonalisables dans R ? Si oui, les diagonaliser.

$$
N = \left( \begin{array}{cc} 0 & 1 \\ 0 & 0 \end{array} \right),
$$

$$
M = \left( \begin{array}{ccc} 0 & 1 & 0 \\ -1 & 0 & 1 \\ 0 & -1 & 0 \end{array} \right)
$$

$$
J = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{array} \right),
$$

$$
K = \left( \begin{array}{ccc} 6 & 5 & 5 \\ 5 & 6 & 5 \\ 5 & 5 & 6 \end{array} \right).
$$

<!-- p. 7 -->
Point méthode : Pour diagonaliser une matrice, on peut :

1. Calculer et factoriser le polynôme caractéristique $\chi_A(X)$ :

si $\chi_A(X)$ n'est pas scindé : $A$ n'est pas diagonalisable;

2. Si $\chi_A(X)$ est scindé à racines simples : $A$ est diagonalisable;

on cherche un vecteur propre associé à chaque valeur propre $\lambda$ en résolvant $AX = \lambda X$;

on forme ainsi la matrice $P$ avec une base de vecteurs propres; $D = P^{-1}AP$ est diagonale de coefficients diagonaux les valeurs propres associées aux colonnes de $P$ respectivement;

3. Si $\chi_A(X)$ est scindé et il existe $\lambda \in \mathrm{Sp}(A)$ tel que $\dim(E_{\lambda}(A)) = n - \mathrm{rg}(\lambda I_n - A) \neq m_{\lambda}$ :

$A$ n'est pas diagonalisable;

4. Si $\chi_A(X)$ est scindé et $\forall \lambda \in \mathrm{Sp}(A)$, $\dim(E_{\lambda}(A)) = n - \mathrm{rg}(\lambda I_n - A) = m_{\lambda}$ :

$A$ est diagonalisable; on cherche une base de chaque $E_{\lambda}(A)$ en résolvant $AX = \lambda X$;

comme en 2., on forme $P$ par concatenation des bases des $E_{\lambda}(A)$, $\lambda \in \mathrm{Sp}(A)$; on conclut.

5. Si $A = PDP^{-1}$, avec $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^k P^{-1}$,

avec $D^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k)$; ainsi $A^k$ est diagonalisable dans la même base que $A$.

### 2.2 Trigonalisation d'un endomorphisme

Définition 6. (endomorphisme trigonalisable)

## L21 p. 10, lignes 527-553
1. Calculer le polynôme caractéristique des matrices suivantes, et en déduire leurs valeurs propres : $A = \begin{pmatrix} 2 & 3 \\ 7 & 4 \end{pmatrix}, B = \begin{pmatrix} -6 & 3 & -7 \\ 5 & 0 & 5 \\ 5 & -1 & 6 \end{pmatrix}, C = \begin{pmatrix} -3 & -1 & 0 & 0 \\ 1 & -3 & 0 & 0 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 5 & 2 \end{pmatrix}.$

2. Calculer, à la main, les coefficients du polynôme caractéristique d'une matrice A de taille $3 \times 3 : A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$.

3. Trouver plusieurs matrices de taille $2 \times 2$ dont la somme des valeurs propres fait 6 et le produit des valeurs propres fait 2.

4. Trouver une matrice, ni diagonale ni triangulaire, dont le polynôme caractéristique est $(X-1)^{2}(X^{2}+X+1)$. Trouver une matrice, ni diagonale ni triangulaire, dont l'ensemble des valeurs propres est $\{0,1,-1,i,-i\}$.

### 3. Diagonaliser à la main

Nous avons vu qu'une matrice A et une matrice semblable $P^{-1}AP$ ont le même polynôme caractéristique, donc les mêmes valeurs propres. Nous allons voir un critère simple (mais pas le plus général) pour obtenir une matrice $P^{-1}AP$ qui est diagonale, les coefficients diagonaux étant les valeurs propres de A.

### 3.1. Matrice diagonalisable

Définition 3.

Soit $A \in M_n(\mathbb{K})$. On dit que $A$ est diagonalisable sur $\mathbb{K}$ s'il existe une matrice $P \in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit une matrice diagonale.

Il y a beaucoup d'intérêt à se ramener à une matrice diagonale. Voici juste une application.

Exemple 14.

Soient

$$
A = \left( \begin{array}{cc} 1 & 2 \\ 3 & -4 \end{array} \right) \qquad P = \left( \begin{array}{cc} 1 & 1 \\ -3 & \frac {1}{2} \end{array} \right) \qquad P^{-1} = \left( \begin{array}{cc} \frac {1}{7} & -\frac {2}{7} \\ \frac {6}{7} & \frac {2}{7} \end{array} \right).
$$

## L21 p. 10, lignes 567-720
$$

D'où

$$
A^{k} = \left( \begin{array}{cc} \frac {6}{7} \times 2^{k} + \frac {1}{7} \times (-5)^{k} & \frac {2}{7} \times 2^{k} - \frac {2}{7} \times (-5)^{k} \\ \frac {3}{7} \times 2^{k} - \frac {3}{7} \times (-5)^{k} & \frac {1}{7} \times 2^{k} + \frac {6}{7} \times (-5)^{k} \end{array} \right).
$$

### 3.2. Un critère pour diagonaliser

Comment trouver cette matrice P qui permet de diagonaliser?

Nous allons donner une méthode sous l'hypothèse que la matrice admette n valeurs propres distinctes. Nous verrons des critères plus puissants dans les chapitres suivants.

<!-- p. 11 -->
### Proposition 6.

Soit $A \in M_{n}(\mathbb{K})$ une matrice. Supposons que $A$ admette $n$ valeurs propres distinctes $\lambda_{1}, \ldots, \lambda_{n} \in \mathbb{K}$. Soient $X_{1}, \ldots, X_{n}$ des vecteurs propres associés. Alors :

- La matrice A est diagonalisable.

- Si on note $P$ la matrice dont les vecteurs colonnes sont les $(X_1, \ldots, X_n)$, alors $D = P^{-1}AP$ est la matrice diagonale formée des valeurs propres de $A$.

Démonstration.

- Par le théorème 1, la famille $(X_{1},\ldots ,X_{n})$ est une famille libre, car les valeurs propres sont distinctes. Comme cette famille possède $n$ éléments, c'est une base de $\mathbb{K}^n$.

- La matrice $P$ est inversible car ses vecteurs colonnes forment une base de $\mathbb{K}^n$. On pose $D = P^{-1}AP$.

- Notons $(Y_{1},\ldots ,Y_{n})$ la base canonique de $\mathbb{K}^n:Y_i = \left( \begin{array}{c}\vdots \\ 0\\ 1\\ 0\\ \vdots \end{array} \right)$ (où le 1 est en position $i$ ). On remarque que la multiplication $MY_{i}$ renvoie la $i$ -ème colonne de la matrice $M$. En particulier, $PY_{i} = X_{i}$ et donc $Y_{i} = P^{-1}X_{i}$. Calculons $DY_{i}$ pour chaque $1\leqslant i\leqslant n$ :

$$
\begin{array}{r l} & D Y_{i} = (P^{-1} A P) Y_{i} = (P^{-1} A) P Y_{i} \\ & \qquad = (P^{-1} A) X_{i} = P^{-1} (A X_{i}) \\ & \qquad = P^{-1} (\lambda_{i} X_{i}) = \lambda_{i} P^{-1} X_{i} \\ & \qquad = \lambda_{i} Y_{i} \end{array}
$$

Nous avons utilisé le fait que $X_{i}$ est un vecteur propre associé à la valeur propre $\lambda_{i}$. Ainsi on vient de prouver que la i-ème colonne de D, qui est $DY_{i}$, est aussi $\lambda_{i}Y_{i}=\begin{pmatrix}\vdots\\0\\\lambda_{i}\\0\\\vdots\end{pmatrix}$.

La matrice D est donc bien la matrice diagonale dont les coefficients sont les $\lambda_{i}$ :

$$
D = \left( \begin{array}{cccc} \lambda_{1} & 0 & \dots & 0 \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right)
$$

### 3.3. Méthode pour diagonaliser

Soit $A \in M_{n}(\mathbb{K})$ une matrice carrée $n \times n$. Pour essayer de la diagonaliser :

1. On calcule d'abord son polynôme caractéristique $\chi_{A}(X)$.

2. On cherche les racines de $\chi_{A}(X)$ : ce sont les valeurs propres de A.

On suppose ici que l'on a trouvé n valeurs propres distinctes : $\lambda_{1},\ldots,\lambda_{n}$.

3. Pour chaque valeur propre $\lambda_{i}$ de A, on cherche un vecteur propre $X_{i}$.

4. Soit P la matrice dont les vecteurs colonnes sont les $(X_{1},\ldots,X_{n})$. Alors $D = P^{-1}AP$ est la matrice diagonale :

$$
D = \left( \begin{array}{cccc} \lambda_{1} & 0 & \dots & 0 \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right)
$$

<!-- p. 12 -->
### 3.4. Exemples

Exemple 15.

Diagonalisons la matrice

$$
A = \left( \begin{array}{cc} 4 & -2 \\ 1 & 1 \end{array} \right).
$$

1. Pour cela, on détermine ses valeurs propres :

$$
\det (A - \lambda I) = \left| \begin{array}{cc} 4 - \lambda & -2 \\ 1 & 1 - \lambda \end{array} \right| = (4 - \lambda) (1 - \lambda) + 2 = \lambda^{2} - 5 \lambda + 6 = (\lambda - 2) (\lambda - 3).
$$

2. Ainsi, la matrice $A$ admet deux valeurs propres distinctes, qui sont $\lambda_1 = 2$ et $\lambda_2 = 3$. Par la proposition 6, elle est diagonalisable.

3. Déterminons une base de vecteurs propres. Tout d'abord pour $\lambda_{1}=2$ :

$$
\left( \begin{array}{cc} 4 & -2 \\ 1 & 1 \end{array} \right) \binom{x}{y} = \binom{2 x}{2 y} \Longleftrightarrow x = y,
$$

d'où le vecteur propre $X_{1}=\left(\begin{matrix}1\\ 1\end{matrix}\right)$ associé à la valeur propre $\lambda_{1}=2$. Pour la valeur propre $\lambda_{2}=3$ :

$$
\left( \begin{array}{cc} 4 & -2 \\ 1 & 1 \end{array} \right) \binom{x}{y} = \binom{3 x}{3 y} \Longleftrightarrow x = 2 y,
$$

d'où le vecteur propre $X_{2}=\left(\begin{array}{c}2\\1\end{array}\right)$ associé à la valeur propre $\lambda_{2}=3$.

4. Dans la base $(X_{1}, X_{2})$, la matrice s'écrit

$$
D = \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right).
$$

Plus précisément $D = P^{-1}AP$, où

$$
P = \left( \begin{array}{cc} 1 & 2 \\ 1 & 1 \end{array} \right) \quad \text { et } \quad P^{-1} = \left( \begin{array}{cc} - 1 & 2 \\ 1 & -1 \end{array} \right).
$$

Exemple 16.

Soit

$$
A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 5 & -4 & 0 \\ 6 & -6 & 2 \end{array} \right).
$$

Démontrons que A est diagonalisable et trouvons une matrice P telle que $P^{-1}AP$ soit diagonale.

1. Commençons par calculer le polynôme caractéristique de A :

$$
\chi_{A} (X) = \left| \begin{array}{ccc} 1 - X & 0 & 0 \\ 5 & -4 - X & 0 \\ 6 & -6 & 2 - X \end{array} \right| = - (X - 1) (X + 4) (X - 2)
$$

2. Les racines du polynôme caractéristique, et donc les valeurs propres de A, sont les réels $\lambda_{1}=1$, $\lambda_{2}=-4$ et $\lambda_{3}=2$. Il y a trois valeurs propres distinctes, et donc par la proposition 6, la matrice est diagonalisable.

3. Déterminons des vecteurs propres associés. Par exemple, pour $\lambda_{2} = -4$ :

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 5 & -4 & 0 \\ 6 & -6 & 2 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} - 4 x \\ -4 y \\ -4 z \end{array} \right) \Longleftrightarrow \left\{ \begin{array}{r c l} 5 x & = & 0 \\ 5 x & = & 0 \\ 6 x - 6 y + 6 z & = & 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{r c l} x & = & 0 \\ y & = & z \end{array} \right.
$$

L'ensemble des solutions est donc $\left\{\binom{0}{t}\mid t\in\mathbb{R}\right\}$. D'où le vecteur propre $X_{2}=\binom{0}{1}$ associé à la valeur propre $\lambda_{2}=-4$.

<!-- p. 13 -->
De même, on trouve $X_{1}$ (associé à $\lambda_{1}=1$ ) et $X_{3}$ (associé à $\lambda_{3}=2$ ):

$$
X_{1} = \left( \begin{array}{c} 1 \\ 1 \\ 0 \end{array} \right) \qquad X_{2} = \left( \begin{array}{c} 0 \\ 1 \\ 1 \end{array} \right) \qquad X_{3} = \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right)
$$

4. La base $(X_{1}, X_{2}, X_{3})$ diagonalise la matrice A, c'est-à-dire $D = P^{-1}AP$ avec

$$
D = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & -4 & 0 \\ 0 & 0 & 2 \end{array} \right) \quad \text {et} \quad P = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{array} \right) \quad P^{-1} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & -1 & 1 \end{array} \right).
$$

### Mini-exercices.

1. Soit $A=\begin{pmatrix}-4\ 5\ 0\\0\ 1\ 0\\-7\ 7\ 3\end{pmatrix}$. Calculer les valeurs propres de A. Trouver un vecteur propre pour chaque valeur propre. Trouver une matrice P telle que $D=P^{-1}AP$ soit une matrice diagonale. Calculer $P^{-1}$. Calculer $D^{k}\ (k\in\mathbb{N})$. En déduire $A^{k}$.

2. Même exercice avec $A=\begin{pmatrix}1&-2&0&0\\-1&1&0&0\\0&0&1&-3\\0&0&-3&1\end{pmatrix}$.

3. Dans le cas d'une matrice $A \in M_n(\mathbb{K})$ ayant $n$ valeurs propres distinctes, donner une nouvelle preuve des assertions : « La somme des valeurs propres vaut tr $A$. » et « Le produit des valeurs propres vaut det $A$. »

4. Soit $T$ une matrice triangulaire, non diagonale, dont les coefficients sur la diagonale sont tous 1. Montrer qu'elle n'est pas diagonalisable. Indications : (a) Quelles sont les valeurs propres de $T$ ? (b) Si $T$ était diagonalisable en une matrice $D$, que vaudrait $D$ ? (c) À quoi pourrait être semblable cette matrice $D$ ?

## L22 p. 9, lignes 529-669
$$
\begin{array}{r l} A Z = \lambda Z & \Longrightarrow A (X + \mathrm{i} Y) = (a + \mathrm{i} b) (X + \mathrm{i} Y) \\ & \Longrightarrow A X + \mathrm{i} A Y = (a X - b Y) + \mathrm{i} (b X + a Y) \\ & \Longrightarrow \left\{ \begin{array}{l l} A X & = a X - b Y \\ A Y & = b X + a Y \end{array} \right. \end{array}
$$

<!-- p. 10 -->
En particulier, AX et AY appartiennent à Vect(X, Y), donc le sous-espace (réel) Vect(X, Y) est stable par A. Or X ou Y n'est pas nul, donc Vect(X, Y) est de dimension 1 ou 2.

### Exemple 10.

Soit $f$ un endomorphisme de $E$. Si $E$ est de dimension $n$ et si le polynôme caractéristique $\chi_{f}(X) \in \mathbb{K}[X]$ admet $n$ racines distinctes dans $\mathbb{K}$, alors il existe une base de $E$ formée de vecteurs propres de $f$.

Démonstration. Soient $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$ les $n$ racines distinctes de $\chi_f(X)$. Ce sont aussi $n$ valeurs propres de $f$. Soient $\nu_1, \ldots, \nu_n$ des vecteurs propres associés. Par le corollaire 1, la famille $(\nu_1, \ldots, \nu_n)$ est une famille libre de $E$. C'est donc une famille libre à $n$ éléments dans un espace vectoriel de dimension $n$ : cela implique que $(\nu_1, \ldots, \nu_n)$ est une base de $E$.

### Mini-exercices.

1. Calculer le polynôme caractéristique d'une matrice triangulaire.

2. Trouver une application linéaire $f: \mathbb{R}^{2} \to \mathbb{R}^{2}$ qui n'admet aucune valeur propre réelle. Montrer que les valeurs propres complexes d'un tel endomorphisme $f$ seront toujours conjuguées.

3. Calculer le polynôme caractéristique de $A = \begin{pmatrix} -1 & \alpha + 1 & 0 \\ 1 & \alpha & 1 \\ 3 & -\alpha - 1 & 2 \end{pmatrix}$ en fonction de $\alpha \in \mathbb{R}$. Montrer que $-1$ est valeur propre et en déduire les autres valeurs propres. Quelle est la multiplicité de chaque valeur propre ? Trouver un vecteur propre pour chaque valeur propre.

4. Soit E un C-espace vectoriel de dimension n. Soit $f : E \to E$ un endomorphisme tel que $f^{n}$ soit l'application nulle (c'est-à-dire, pour tout $x \in E$, $f \circ f \circ \cdots \circ f(x) = 0$ ). Si $\lambda$ est une valeur propre de f, que peut valoir $\lambda$ ? En déduire le polynôme caractéristique de f.

### 3. Diagonalisation

Dans le chapitre « Valeurs propres, vecteurs propres », nous avions énoncé un critère qui permet de diagonaliser certaines matrices. Ici nous allons énoncer un critère plus fort : nous trouvons des conditions qui sont exactement équivalentes à ce qu'une matrice soit diagonalisable.

### 3.1. Endomorphisme diagonalisable

### Définition 6.

On dit qu'un endomorphisme $f:E\to E$ est diagonalisable s'il existe une base de $E$ formée de vecteurs propres de $f$.

### Rappelons que :

### Définition 7.

Soit $A$ une matrice de $M_{n}(\mathbb{K})$. On dit que $A$ est diagonalisable sur $\mathbb{K}$ s'il existe une matrice $P \in M_{n}(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit diagonale.

Bien sûr, les deux définitions sont cohérentes :

### Proposition 5.

Si A est la matrice de f dans une base B quelconque alors :

<!-- p. 11 -->
f diagonalisable ⇔ A diagonalisable

Cette proposition est facile, mais il faut bien comprendre ce lien.

### Démonstration.

- $\Longrightarrow$. Soit $f$ un endomorphisme diagonalisable.

— Si D est la matrice de f dans la base $(v_{1},\ldots,v_{n})$ formée de vecteurs propres, alors D est une matrice diagonale. En effet, comme $f(v_{i})=\lambda_{i}v_{i}$, la matrice D est diagonale et le i-ème coefficient de la diagonale est $\lambda_{i}$.

— Si A est la matrice de f dans une base B quelconque, alors A est semblable à la matrice D ci-dessus. Il existe donc P inversible telle que $D = P^{-1}AP$ soit diagonale.

- $\Longleftarrow$. Soit $A$ une matrice diagonalisable.

L'endomorphisme $f$, considéré comme une application $f: \mathbb{K}^{n} \to \mathbb{K}^{n}$, s'écrit $f(X) = AX$ où les coordonnées de $X$ s'expriment dans la base canonique $(Y_{1}, \ldots, Y_{n})$ :

$$
Y_{1} = \left( \begin{array}{c} 1 \\ 0 \\ 0 \\ \vdots \end{array} \right) \qquad Y_{2} = \left( \begin{array}{c} 0 \\ 1 \\ 0 \\ \vdots \end{array} \right) \qquad \dots
$$

Soit $P$ une matrice telle que $D = P^{-1}AP$ soit une matrice diagonale. Notons $\lambda_1, \ldots, \lambda_n$ les coefficients de la diagonale. Notons $(X_1, \ldots, X_n)$ les vecteurs colonnes de $P$. Ils s'obtiennent aussi comme $X_i = PY_i$. Montrons que $X_i$ est un vecteur propre de $f$, associé à la valeur propre $\lambda_i$ :

$$
f (X_{i}) = A X_{i} = (P D P^{-1}) (P Y_{i}) = P D Y_{i} = P (\lambda_{i} Y_{i}) = \lambda_{i} (P Y_{i}) = \lambda_{i} X_{i}.
$$

Comme P est inversible, alors $(X_{1},\ldots,X_{n})$ est une base de vecteurs propres.

### Exemple 11 (Projection).

On suppose que $E = F \oplus G$ avec $F$ et $G$ deux sous-espaces vectoriels de $E$. N'importe quel $v \in E$ se décompose de façon unique en $v = x + y$ avec $x \in F$, $y \in G$. La projection sur $F$ suivant $G$ est l'endomorphisme de $E$ défini par :

$$
\begin{array}{cccc} p: & E & \longrightarrow & E \\ & \nu = x + y & \longmapsto & x \end{array}
$$

- Pour $v = x \in F$, on a $p(x) = x$ ; ces $x$ sont les vecteurs propres pour la valeur propre 1 :

$$
F = \operatorname{Ker} (p - \mathrm{id}_{E}) = E_{1} (p).
$$

- Pour $v = y \in G$, on a $p(y) = 0$ ; ces $y$ sont les vecteurs propres pour la valeur propre 0 :

$$
G = \mathrm{Ker} p = E_{0} (p).
$$

- Comme $E = F \oplus G$, alors l'union d'une base de vecteurs propres de $E_1(p)$ et d'une base de vecteurs propres de $E_0(p)$ forme une base de vecteurs propres de $E$.

- Conclusion : $p$ est diagonalisable.

Exemple 12 (Réflexion).

On suppose encore que $E = F \oplus G$. On définit la réflexion par rapport à F suivant G par :

$$
\begin{array}{cccc} r: & E & \longrightarrow & E \\ & v = x + y & \longmapsto & x - y \end{array}
$$

De façon semblable à l'exemple précédent, on montre que r est diagonalisable avec

$$
F = \operatorname{Ker} (r - \mathrm{id}_{E}) = E_{1} (r) \qquad \text {et} \qquad G = \operatorname{Ker} (r + \mathrm{id}_{E}) = E_{-1} (r).
$$

<!-- p. 12 -->
### Proposition 6.

Si f est un endomorphisme de E et si on note $\lambda_{1},\ldots,\lambda_{r}$ ses valeurs propres distinctes alors :

$$
f \text { est diagonalisable } \iff E = \operatorname{Ker} (f - \lambda_{1} \operatorname{id}_{E}) \oplus \dots \oplus \operatorname{Ker} (f - \lambda_{r} \operatorname{id}_{E}).
$$

Autrement dit, f est diagonalisable si et seulement si E est somme directe des sous-espaces propres de f.

Notons que, dans les deux exemples précédents (la projection et la symétrie), l'espace vectoriel E est bien la somme directe des deux seuls sous-espaces propres.

### Démonstration.

- $\Longrightarrow$. Par le théorème 1, les sous-espaces propres de $f$ sont en somme directe. Notons $F = E_{\lambda_1} \oplus \cdots \oplus E_{\lambda_r}$. Comme $f$ est supposé diagonalisable, alors il existe une base de $E$ formée de vecteurs propres de $f$. Mais ces vecteurs propres sont aussi des éléments de $F$. Ainsi $F$ contient une base de $E$. On en conclut que $E = F = E_{\lambda_1} \oplus \cdots \oplus E_{\lambda_r}$.

- $\Longleftarrow$. Par hypothèse, les sous-espaces propres sont en somme directe dans $E$. On choisit une base pour chacun des sous-espaces propres $E_{\lambda} = \operatorname{Ker}(f - \lambda \operatorname{id}_E)$. Les vecteurs de chacune de ces bases sont des vecteurs propres de $f$. L'union de ces bases est une base de $E$ formée de vecteurs propres de $f$, donc $f$ est diagonalisable.

### 3.2. Rappels sur les polynômes

Rappelons quelques définitions. Soit $P(X)\in\mathbb{K}[X]$ un polynôme.

- $\lambda \in \mathbb{K}$ est racine de $P$ si $P(\lambda) = 0$.

## L22 p. 13, lignes 752-943
Proposition 7.

Soient $f$ un endomorphisme de $E$ et $\chi_f$ son polynôme caractéristique. Soit $\lambda$ une valeur propre de $f$, de multiplicité $m(\lambda)$ comme racine de $\chi_f$, et soit $E_\lambda$ le sous-espace propre associé. Alors on a

$$
1 \leqslant \dim E_{\lambda} \leqslant m (\lambda).
$$

Énonçons maintenant le théorème principal de ce chapitre. C'est un critère pour savoir si un endomorphisme – ou une matrice – est diagonalisable. Contrairement aux critères précédents, il s'agit ici d'une équivalence.

Théorème 2.

Soit $f:E\to E$ un endomorphisme. Alors :

$$
\begin{array}{r l r} {f \text {est diagonalisable sur} \mathbb {K}} & {\iff} & {\left\{ \begin{array}{l l} i) \chi_{f} (X) \text {est scind\'e sur} \mathbb {K} \\ e t \\ i i) \text {pour toute valeur propre} \lambda \text {de} f, \\ m (\lambda) = \dim \mathrm{Ker} (f - \lambda \mathrm{id}_{E}). \end{array} \right.} \end{array}
$$

<!-- p. 14 -->
Voici une autre reformulation pour mieux comprendre ce théorème.

Soit $f: E \to E$. L'endomorphisme $f$ est diagonalisable si et seulement si le polynôme caractéristique de $f$, $\chi_{f}(X)$, est scindé sur $\mathbb{K}$ et si, pour chacune des racines $\lambda$, la multiplicité de $\lambda$ est égale à la dimension du sous-espace propre $E_{\lambda} = \operatorname{Ker}(f - \lambda \operatorname{id}_{E})$.

Bien évidemment, il faut savoir transcrire ce théorème en termes de matrices : Soit $A \in M_{n}(K)$. Alors :

$$
A \text { est diagonalisable sur } \mathbb {K} \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} \text { i) } \chi_{A} (X) \text { est scind\'e sur } \mathbb {K} \\ \text { et } \\ \text { ii) } \text { pour toute valeur propre } \lambda \text { de } A, \\ m (\lambda) = \dim \operatorname{Ker} (A - \lambda I_{n}). \end{array} \right.
$$

Corollaire 2.

Si le polynôme $\chi_{f}(X)$ (resp. $\chi_{A}(X)$ ) est scindé et si les racines sont simples, alors f (resp. A) est diagonalisable.

En effet, dans ce cas, la multiplicité $m(\lambda)$ vaut 1 pour chaque valeur. Par la proposition 7, on a $1 \leqslant \dim E_{\lambda} \leqslant m(\lambda)$, donc la dimension de chaque sous-espace propre est aussi 1. Par le théorème 2, l'endomorphisme (ou la matrice) est diagonalisable.

### 3.4. Exemples

Exemple 16.

Toute matrice réelle $2 \times 2$ symétrique $A = \left( \begin{array}{cc} a & b \\ b & d \end{array} \right)$ est diagonalisable sur R.

La trace vaut $\operatorname{tr} A = a + d$, le déterminant vaut $\det A = ad - b^2$. On utilise la formule de la proposition 4 pour en déduire, sans calculs, que le polynôme caractéristique est :

$$
\chi_{A} (X) = X^{2} - \operatorname{tr} (A) X + \det (A) = X^{2} - (a + d) X + a d - b^{2}.
$$

Sans les calculer, montrons que $\chi_A(X)$ admet deux racines réelles. On calcule le discriminant de l'équation du second degré donnée par $\chi_A(X) = 0$ :

$$
\Delta = (a + d)^{2} - 4 (a d - b^{2}) = a^{2} + d^{2} - 2 a d + 4 b^{2} = (a - d)^{2} + 4 b^{2}.\tag{3}
$$

(3)

Cela prouve que $\Delta \geqslant 0$. Ainsi les deux racines $\lambda_{1}$ et $\lambda_{2}$ du polynôme caractéristique sont réelles. Conclusion :

- Si $\Delta > 0$ alors ces deux racines sont réelles et distinctes. Ainsi $\chi_A(X) = (X - \lambda_1)(X - \lambda_2)$ est scindé à racines simples, donc la matrice $A$ est diagonalisable.

- Si $\Delta = 0$ alors, par l'équation (3), on a $(a - d)^2 = 0$ et $b^2 = 0$. Donc $a = d$ et $b = 0$. La matrice $A$ est une matrice diagonale (donc diagonalisable!).

Exemple 17.

La matrice de permutation circulaire

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & 1 \\ 1 & 0 & \dots & \dots & 0 \\ 0 & 1 & \ddots & & \vdots \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \dots & 0 & 1 & 0 \end{array} \right) \in M_{n} (\mathbb {C})
$$

est diagonalisable sur $\mathbb{C}$.

<!-- p. 15 -->
En effet :

- son polynôme caractéristique est $\chi_A(X) = (-1)^n (X^n - 1)$ (voir le chapitre « Valeurs propres, vecteurs propres », section « Matrice compagnon »),

- les valeurs propres sont les racines $n$ -ièmes de l'unité :

$$
1, e^{\mathrm{i} \frac {2 \pi}{n}}, \dots , e^{\mathrm{i} \frac {2 (n - 1) \pi}{n}}
$$

- les racines sont simples,

- le polynôme caractéristique est bien sûr scindé sur $\mathbb{C}$,

- par le corollaire 2, la matrice A est donc diagonalisable.

Exercice : Trouver une base de vecteurs propres.

Exemple 18.

Soit $n \geqslant 2$. Soit la matrice

$$
A = \left( \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & \ddots & \ddots & 0 \\ \vdots & & & \ddots & 1 \\ 0 & \dots & \dots & \dots & 0 \end{array} \right) \in M_{n} (\mathbb {K})
$$

définie par des 1 au-dessus de la diagonale. Cette matrice n'est jamais diagonalisable ! En effet :

- Le polynôme caractéristique de $A$ est $\chi_A(X) = (-1)^n X^n$ (la matrice est triangulaire, de diagonale nulle). Donc $\lambda = 0$ est la seule valeur propre et $m(0) = n$.

- Par contre, $E_0 = \text{Ker}(A - \lambda I_n) = \text{Ker}A$ est de dimension $\dim \text{Ker}A < n$ car $A$ n'est pas la matrice nulle.

- Comme $\dim E_0 < m(0)$ alors, par le théorème 2, $A$ n'est pas diagonalisable.

### 3.5. Diagonaliser

Diagonaliser une matrice $A \in M_{n}(\mathbb{K})$ signifie trouver, si elles existent, $P \in M_{n}(\mathbb{K})$ invertible et $D \in M_{n}(\mathbb{K})$ diagonale telles que

$$
A = P D P^{-1}.
$$

Soit $A \in M_{n}(\mathbb{K})$ une matrice carrée $n \times n$. Pour la diagonaliser :

1. On calcule d'abord son polynôme caractéristique $\chi_{A}(X)$.

2. On cherche les racines de $\chi_A(X)$ : ce sont les valeurs propres de $A$. Si $\chi_A(X)$ n'est pas scindé sur $\mathbb{K}$, alors $A$ n'est pas diagonalisable.

3. Pour chaque valeur propre $\lambda$ de $A$, on cherche une base de $\operatorname{Ker}(A - \lambda I_n)$, c'est-à-dire on cherche une base de l'espace des solutions du système

$$
A X = \lambda X.
$$

4. Si, pour toute valeur propre $\lambda$ de $A$, $\dim \operatorname{Ker}(A - \lambda I_n) = m(\lambda)$, alors $A$ est diagonalisable. Sinon elle n'est pas diagonalisable.

5. Dans le cas diagonalisable, la réunion des bases des sous-espaces propres forme une base de vecteurs propres. Ainsi, si P est la matrice dont les vecteurs colonnes sont ces vecteurs propres, alors $D = P^{-1}AP$ est une matrice diagonale dont les éléments diagonaux sont les valeurs propres $\lambda$ de A, chacune apparaissant $m(\lambda)$ fois.

<!-- p. 16 -->
On renvoie une dernière fois au chapitre « Valeurs propres, vecteurs propres » pour des exemples de diagonalisation.

Exemple 19.

Soit

$$
A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & -1 & 2 \end{array} \right).
$$

Démontrons que A est diagonalisable sur R et trouvons une matrice P telle que $P^{-1}AP$ soit diagonale.

1. Commençons par calculer le polynôme caractéristique de $A$ :

$$
\chi_{A} (X) = \det (A - X I_{3}) = \left| \begin{array}{ccc} 1 - X & 0 & 0 \\ 0 & 1 - X & 0 \\ 1 & -1 & 2 - X \end{array} \right| = (1 - X)^{2} (2 - X)
$$

2. Les racines du polynôme caractéristique sont les réels 1 avec la multiplicité $m(1) = 2$, et 2 avec la multiplicité $m(2) = 1$. On remarque de plus que le polynôme est scindé sur $\mathbb{R}$.

3. Déterminons les sous-espaces propres associés.

- Soit $E_1$ le sous-espace propre associé à la valeur propre double $1: E_1 = \text{Ker}(A - I_3) = \{X \in \mathbb{R}^3 \mid A \cdot X = X\}$. Si on note $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$ alors :

$$
X \in E_{1} \iff A X = X \iff \left\{ \begin{array}{r c l} x & = & x \\ y & = & y \\ x - y + 2 z & = & z \end{array} \right. \iff x - y + z = 0
$$

$E_{1} = \left\{\binom{x}{-x + y}\mid x\in \mathbb{R},y\in \mathbb{R}\right\}$ est donc un plan vectoriel dont, par exemple, les vecteurs $X_{1} = \left( \begin{array}{c}1\\ 0\\ -1 \end{array} \right)$ et $X_{2} = \left( \begin{array}{c}0\\ 1\\ 1 \end{array} \right)$ forment une base.

- Soit $E_2$ le sous-espace propre associé à la valeur propre simple $2: E_2 = \text{Ker}(A - 2I_3) = \{X \in \mathbb{R}^3 \mid A \cdot X = 2X\}$. Alors :

$$
X \in E_{2} \iff A X = 2 X \iff \left\{ \begin{array}{r c l} x & = & 2 x \\ y & = & 2 y \\ x - y + 2 z & = & 2 z \end{array} \right. \iff x = 0 \text {et} y = 0
$$

$E_{2}=\left\{\binom{0}{0_{z}}\mid z\in\mathbb{R}\right\}$ est donc une droite vectorielle, dont le vecteur $X_{3}=\begin{pmatrix}0\\0\\1\end{pmatrix}$ est une base.

4. Les dimensions des sous-espaces propres sont égales aux multiplicités des valeurs propres correspondantes : $\dim E_{1}=2=m(1)$, $\dim E_{2}=1=m(2)$. La matrice A est donc diagonalisable.

5. Dans la base $(X_{1}, X_{2}, X_{3})$, l'endomorphisme représenté par A (dans la base canonique) a pour matrice

$$
D = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{array} \right).
$$

Autrement dit, si on note P la matrice de passage dont les vecteurs colonnes sont $X_{1}$, $X_{2}$ et $X_{3}$, c'est-à-dire

$$
P = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{array} \right),
$$

alors $P^{-1}AP = D$.

<!-- p. 17 -->
### 3.6. Preuves

Il nous reste à prouver la proposition 7 et le théorème 2 de la section 3.3. Rappelons l'énoncé de la proposition 7.

Proposition (Proposition 7).

## L22 p. 17, lignes 956-1017
En effet, pour chaque $1 \leqslant i \leqslant p$, on a $f(e_i) = \lambda e_i$. Maintenant, en calculant le déterminant d'une matrice triangulaire par blocs :

$$
\det (A - X I_{n}) = \det ((\lambda - X) I_{p}) \cdot \det (B - X I_{n - p}) = (\lambda - X)^{p} \det (B - X I_{n - p}).
$$

Cela prouve que $(\lambda-X)^{p}$ divise $\chi_{f}(X)$ et donc, par définition de la multiplicité d'une racine, on a $m(\lambda) \geqslant p$.

Passons à la preuve du théorème 2.

Théorème (Théorème 2).

Soit $f:E\to E$ un endomorphisme. Alors :

$$
f \text {est diagonalisable sur} \mathbb {K} \quad \Longleftrightarrow \quad \left\{ \begin{array}{l l} i) \chi_{f} (X) \text {est scind\'e sur} \mathbb {K} \\ e t \\ i i) \text {pour toute valeur propre} \lambda \text {de} f, \\ m (\lambda) = \dim \operatorname{Ker} (f - \lambda \mathrm{id}_{E}). \end{array} \right.
$$

Démonstration.

- $\Longrightarrow$. Supposons $f$ diagonalisable et notons $\lambda_1, \ldots, \lambda_r$ ses valeurs propres et $m(\lambda_1), \ldots, m(\lambda_r)$ leurs multiplicités respectives dans $\chi_f(X)$. Comme $f$ est diagonalisable, alors il existe une base $\mathcal{B}$ dans laquelle la matrice de $f$ est une matrice diagonale $D$. Notons $n_i$ le nombre de fois où $\lambda_i$ apparaît dans la diagonale de $D$. On a alors

$$
\chi_{f} (X) = \chi_{D} (X) = \prod_{i = 1}^{r} (\lambda_{i} - X)^{n_{i}}.
$$

Cela prouve que $\chi_{f}(X)$ est scindé sur $\mathbb{K}$ et que $m(\lambda_{i}) = n_{i}$ pour tout $1 \leqslant i \leqslant r$.

Comme $D$ est diagonale, pour tout $1 \leqslant i \leqslant r$, il existe $n_i$ vecteurs $v$ de la base $\mathcal{B}$ de $E$ tels que $f(v) = \lambda_i v$. Il existe donc $n_i$ vecteurs linéairement indépendants dans $E_{\lambda_i}$, d'où dim $E_{\lambda_i} \geqslant n_i$. Mais on sait que $n_i = m(\lambda_i)$, donc dim $E_{\lambda_i} \geqslant m(\lambda_i)$. Enfin, on a démontré dans la proposition 7 que dim $E_{\lambda_i} \leqslant m(\lambda_i)$, d'où l'égalité.

- $\Longleftarrow$. On suppose que $\chi_f(X)$ est scindé sur $\mathbb{K}$ et que, pour toute racine $\lambda_i$ (avec $1 \leqslant i \leqslant r$ ), on a $\dim E_{\lambda_i} = m(\lambda_i)$. En particulier, on a

$$
\chi_{f} (X) = \prod_{i = 1}^{r} (\lambda_{i} - X)^{m (\lambda_{i})}.
$$

<!-- p. 18 -->
Notons $F = E_{\lambda_{1}} + \cdots + E_{\lambda_{r}}$. On sait que les sous-espaces propres sont en somme directe d'après le théorème 1, donc $F = E_{\lambda_{1}} \oplus \cdots \oplus E_{\lambda_{r}}$. Ainsi, par la proposition 2, $\dim F = \sum_{i=1}^{r} \dim E_{\lambda_{i}} = \sum_{i=1}^{r} m(\lambda_{i}) = \deg \chi_{f} = \dim E$. On en conclut que $F \subset E$ et $\dim F = \dim E$, d'où F = E. Pour chaque $1 \leqslant i \leqslant r$, on note $B_{i}$ une base de $E_{\lambda_{i}}$. Soit $B = \bigcup_{i=1}^{r} B_{i}$. Alors B est une base de E (puisque c'est une base de F). Les vecteurs de $E_{\lambda_{i}}$ sont des vecteurs propres. Ainsi, il existe une base de E formée de vecteurs propres de f, ce qui prouve que f est diagonalisable.

### Mini-exercices.

1. Montrer que si $\lambda$ est racine simple du polynôme caractéristique alors $\dim E_{\lambda} = 1$. Que peut-on dire pour une racine double?

2. Soit $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$. Calculer le polynôme caractéristique de A. En déduire les valeurs propres. Déterminer une base de chaque sous-espace propre. La matrice A est-elle diagonalisable? Généraliser au cas d'une matrice de taille $n \times n$ dont tous les coefficients sont 1.

3. Soit

$$
A = \left( \begin{array}{ccccc} 1 & 1 & 0 & \dots & 0 \\ 0 & 1 & 1 & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ \vdots & & \ddots & \ddots & 1 \\ 0 & \dots & \dots & 0 & 1 \end{array} \right) \in M_{n} (\mathbb {R}).
$$

Calculer le polynôme caractéristique de A, ses valeurs propres, leur multiplicité et la dimension des sous-espaces propres. A est-elle diagonalisable ?

4. Soit $f$ un endomorphisme d'un $\mathbb{K}$ -espace vectoriel $E$. On suppose qu'il existe un sous-espace $F$ de $E$ laissé stable par $f$. Notons $\chi_{f|F}$ le polynôme caractéristique de la restriction à $F$. Montrer alors que $\chi_{f|F}(X)$ divise $\chi_f(X)$ dans $\mathbb{K}[X]$. Indication : s'inspirer de la preuve de la proposition 7.

Auteurs du chapitre

D'après un cours de Sandra Delaunay et un cours d'Alexis Tchoudjem.

Revu et augmenté par Arnaud Bodin.

## L23 p. 4, lignes 150-240
Théorème 3.8 — Soit λ une valeur propre de u. L'ordre de multiplicité de λ est supérieur ou égal à la dimension du sous-espace propre associé :

$$
\boxed {1 \leqslant \dim (E_{\lambda} (u)) \leqslant m_{\lambda} (u)}
$$

Commentaire ▷ Si λ est une valeur propre simple de $\chi_{u}$, c'est-à-dire de multiplicité égale à 1, l'espace propre associé est une droite vectorielle.

### Diagonalisation

### ◆ Endomorphisme diagonalisable

Définition : L'endomorphisme u d'un K-espace vectoriel E de dimension finie est dit diagonalisable lorsqu'il existe une base de E dans laquelle sa matrice est diagonale.

Commentaires ▷ Une telle base est constituée de vecteurs propres de u, et n'est pas unique. On parle de base de diagonalisation de u.

$\triangleright$ Diagonaliser $u$ consiste à déterminer une base de diagonalisation de $u$. Elle s'obtient (lorsque $u$ est diagonalisable) par concatenation de bases de chaque sous-espace propre de $u$.

Théorème 3.9 — Soit $u$ un endomorphisme d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension finie. Les propositions suivantes sont équivalentes :

(i) u est diagonalisable;

(ii) il existe une base de E formée de vecteurs propres de u ;

(iii) la somme des sous-espaces propres de $u$ est égale à $E$ ;

(iv) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $u$ est égal à la dimension du sous-espace propre associé.

Proposition 3.10 — Soit $u$ un endomorphisme d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension finie. Si le polynôme caractéristique de $u$ est scindé à racines simples, alors $u$ est diagonalisable.

### ◆ Projecteur et symétrie

Théorème 3.11 — Soit E un K-espace vectoriel de dimension finie et p un projecteur de E différent de idE et de l'endomorphisme nul. Alors p est diagonalisable et Sp(p) = {0,1}.

Commentaire ▷ On rappelle qu'un projecteur p de E est un endomorphisme vérifiant $p^{2}=p$.

<!-- p. 5 -->
```txt
Théorème 3.12 — Soit E un K-espace vectoriel de dimension finie et s une symétrie de E différente de ±idE. Alors s est diagonalisable et Sp(s) = {-1,1}.

Commentaire ▷ On rappelle qu'une symétrie de E est un endomorphisme vérifiant s² = idE.

◆ Matrice diagonalisable

Définition : Une matrice A de M_n(K) est diagonalisable lorsqu'elle est semblable à une matrice diagonale.

Commentaires ▷ Une matrice A de M_n(K) est diagonalisable s'il existe une matrice P de GL_n(K) telle que la matrice D = P⁻¹AP soit diagonale. Désignons par C₁, ..., Cₙ les colonnes de la matrice P et posons D = diag (λ₁, ..., λₙ). La relation D = P⁻¹AP est équivalente à AP = PD et donc à:

∀j ∈ [[1,n]], AC_j = λ_j C_j.

Les colonnes de la matrice P sont des vecteurs propres de la matrice A.

▷ Diagonaliser une matrice A (lorsque cela est possible) consiste à déterminer une matrice inversible P telle que la matrice P⁻¹AP soit diagonale.

▷ On dit que la matrice A ∈ M_n(R) est diagonalisable sur R (resp. sur C) s'il existe une matrice P inversible à coefficients réels (resp. complexes) telle que P⁻¹AP soit diagonale.

Théorème 3.13 — Soit A ∈ M_n(K). Les propositions suivantes sont équivalentes.

(i) A est diagonalisable;

(ii) l'endomorphisme de K^n canoniquement associé à A est diagonalisable;

(iii) tout endomorphisme d'un K-espace vectoriel de dimension n dont la matrice dans une base est A, est diagonalisable.

Le théorème 3.9 s'applique également aux matrices.

Théorème 3.14 — Soit A une matrice de M_n(K). Les propositions suivantes sont équivalentes :

(i) A est diagonalisable;

(ii) il existe une base de M_{n,1}(K) formée de vecteurs propres de A ;

(iii) la somme des sous-espaces propres de A est égale à M_{n,1}(K) ;

(iv) le polynôme caractéristique de A est scindé sur K et l'ordre de multiplicité de chaque valeur propre de A est égal à la dimension du sous-espace propre associé.

Proposition 3.15 — Soit A une matrice de M_n(K). Si le polynôme caractéristique de A est scindé à racines simples, alors A est diagonalisable.

◆ Matrices symétriques réelles

Théorème 3.16 (théorème spectral) — Toute matrice symétrique à coefficients réels est diagonalisable.

Commentaire ▷ Ce théorème ne s'applique pas aux matrices symétriques à coefficients complexes.
```

<!-- p. 6 -->
(sup)

(inf)

```txt

## L23 p. 11, lignes 479-631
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
```

Mise en œuvre : de l'exercice 3.11 à l'exercice 3.17, de l'exercice 3.25 à l'exercice 3.29.

Example 3.6 - La matrice $A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 2 & -1 \\ -1 & 1 & 2 \end{pmatrix}$ est-elle diagonalisable sur $\mathbb{R}$ ?

▷ On détermine le polynôme caractéristique de A :

$$
\chi_{A} (X) = (X - 2) \left| \begin{array}{ccc} 1 & -1 & -1 \\ 1 & X - 2 & 1 \\ 1 & -1 & X - 2 \end{array} \right|
$$

$$
C_{1} \longleftarrow C_{1} + C_{2} + C_{3}
$$

$$
\chi_{A} (X) = (X - 2) \left| \begin{array}{ccc} 1 & -1 & -1 \\ 0 & X - 1 & 2 \\ 0 & 0 & X - 1 \end{array} \right|
$$

$$
L_{i} \longleftarrow L_{i} - L_{1}
$$

$$
\chi_{A} (X) = (X - 2) (X - 1)^{2}.
$$

$\chi_{A}$ est scindé sur R. Les valeurs propres de A sont 2 et 1 de multiplicité respective 1 et 2.
▷ Puisque 2 est de multiplicité 1, on sait que $\dim E_{2}(A)=1$ (théorème 3.8).

<!-- p. 12 -->
▷ Recherche de la dimension de $E_{1}(A)=\ker(A-I_{3})$. On a :

$$
\operatorname{rg} (A - I_{3}) = \operatorname{rg} \left( \begin{array}{ccc} - 1 & 1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{array} \right) = \operatorname{rg} \left( \begin{array}{ccc} - 1 & 1 & 1 \\ 0 & 2 & 0 \\ 0 & 0 & 0 \end{array} \right) = 2. \quad \binom {L_{2} \leftarrow L_{2} + L_{1}} {L_{3} \leftarrow L_{3} - L_{1}}
$$

D'après le théorème du rang, on a : $\dim\left(\ker(A-I_{3})\right)=3-2=1\neq m_{1}(A)=2$.

▷ La matrice A n'est pas diagonalisable.

### Comment diagonaliser une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$

Méthode 3.6 — On doit déterminer une matrice inversible P telle que la matrice  $P^{-1}AP$  soit diagonale, pour cela :

▶ on détermine une base de chaque sous-espace propre de A ;

▶ on obtient ainsi une base de  $\mathcal{M}_{n,1}(\mathbb{K})$,  $(X_{1},\ldots,X_{n})$, formée de vecteurs propres de A ;

▶ on définit P comme étant la matrice de  $\mathcal{M}_{n}(\mathbb{K})$  ayant pour  $j^{ième}$  colonne  $X_{j}$.

▶ On a alors :  $P^{-1}AP = diag(\lambda_{1},\ldots,\lambda_{n})$, si  $X_{i}$  est associé à la valeur propre  $\lambda_{i}$.

Mise en œuvre : exercice 3.11, exercice 3.12, exercice 3.17, exercice 3.25 et exercice 3.26.

Example 3.7 - Justifier que la matrice $A = \begin{pmatrix} 5 & 2 & 4 \\ 12 & 3 & 8 \\ -12 & -4 & -9 \end{pmatrix}$ est diagonalisable, puis la diagonaliser.

▷ On détermine le polynôme caractéristique de A :

$$
\chi_{A} (X) = \left| \begin{array}{ccc} X - 5 & -2 & -4 \\ -12 & X - 3 & -8 \\ 12 & 4 & X + 9 \end{array} \right|
$$

$$
L_{3} \longleftarrow L_{3} + L_{2}
$$

$$
\chi_{A} (X) = (X + 1) \left| \begin{array}{ccc} X - 5 & -2 & -4 \\ -12 & X - 3 & -8 \\ 0 & 1 & 1 \end{array} \right|
$$

$$
C_{2} \leftarrow C_{2} - C_{3}
$$

$$
\chi_{A} (X) = (X + 1) \left| \begin{array}{ccc} X - 5 & 2 & -4 \\ -12 & X + 5 & -8 \\ 0 & 0 & 1 \end{array} \right|
$$

$$
\chi_{A} (X) = (X + 1) ((X - 5) (X + 5) + 2 4) = (X + 1) \left(X^{2} - 1\right)
$$

$$
\chi_{A} (X) = (X - 1) (X + 1)^{2}.
$$

$\triangleright \chi_A$ est scindé sur $\mathbb{R}$. Les valeurs propres de $A$ sont 1 et $-1$ avec: $m_1(A) = 1$ et $m_{-1}(A) = 2$.

▷ Puisque $m_{1}(A)=1$, on sait que $E_{1}(A)$ est de dimension 1 (théorème 3.8).

▷ Recherche de la dimension de $E_{-1}(A) = \ker(A + I_{3})$. On a

$$
\operatorname{rg} (A + I_{3}) = \operatorname{rg} \left( \begin{array}{ccc} 6 & 2 & 4 \\ 12 & 4 & 8 \\ -12 & -4 & -8 \end{array} \right) = 1;
$$

<!-- p. 13 -->
en effet toutes les colonnes sont proportionnelles.

D'après le théorème du rang, on a : dim $E_{-1}(A) = 3 - 1 = 2$.

▷ Le théorème 3.14 nous permet d'affirmer que la matrice A est diagonalisable.

▷ Recherche d'une base de $E_{-1}(A)$. On a :

$$
X = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \in E_{-1} (A) \quad \Longleftrightarrow \quad (A + I_{3}) X = 0 \quad \Longleftrightarrow \quad 3 x + y + 2 z = 0.
$$

Les matrices $X_{1}$ et $X_{2}$ définies par

$$
X_{1} = \left( \begin{array}{c} 1 \\ -3 \\ 0 \end{array} \right) \quad \text {et} \quad X_{2} = \left( \begin{array}{c} 0 \\ 2 \\ -1 \end{array} \right)
$$

appartiennent à $E_{-1}(A)$ et sont linéairement indépendantes : $(X_1, X_2)$ est une base de $E_{-1}(A)$. $\triangleright$ Recherche d'une base de $E_1(A)$. On a :

$$
X = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \in E_{1} (A) \quad \Longleftrightarrow \quad (A - I_{3}) X = 0 \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} 2 x + y + 2 z = 0 \\ 6 x + y + 4 z = 0 \\ -6 x - 2 y - 5 z = 0 \end{array} \right.
$$

$$
\stackrel {L_{3} \leftarrow L_{3} + L_{2}} {\Longleftrightarrow} \quad \left\{ \begin{array}{c} 2 x + y + 2 z = 0 \\ 6 x + y + 4 z = 0 \\ y + z = 0 \end{array} \right. \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} 2 x + z = 0 \\ y + z = 0 \end{array} \right..
$$

Le vecteur $X_{3}=\begin{pmatrix}1\\2\\-2\end{pmatrix}$ dirige la droite $E_{1}(A)$.

▷ Soit $P = \begin{pmatrix} 1 & 0 & 1 \\ -3 & 2 & 2 \\ 0 & -1 & -2 \end{pmatrix}$, on sait que P est inversible et vérifie : $P^{-1}AP = \text{diag}(-1, -1, 1)$.

- Comment prouver qu'une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est trigonalisable

Méthode 3.7 — On applique le théorème 3.20, pour cela :

▶ on calcule le polynôme caractéristique de A ;

▶ on vérifie qu'il est scindé sur K.

## L24 p. 18, lignes 876-1128
$$
X^{2} - 2 X \cos \theta + 1.
$$

Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

<!-- p. 19 -->
### III Diagonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions et premières propriétés

Définition 7

- L'endomorphisme $u$ est dit diagonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

Une telle base s'appelle une base de diagonalisation de u.

- La matrice $A$ est dite diagonalisable si elle est semblable à une matrice diagonale, c'est-à-dire s'il existe $D$ diagonale et $P$ inversible telles que $A = PDP^{-1}$.

Reformulation Autrement dit, u est diagonalisable si, et seulement s'il existe une base de E constituée de vecteurs propres de u.

Proposition 23

Soit A une matrice représentant un endomorphisme u.

Alors A est diagonalisable si, et seulement si, u est diagonalisable.

Démonstration. Supposons que $A$ soit la matrice de $u$ dans une certaine base $\mathcal{B}$ de $E$.

- Si $u$ est diagonalisable, il existe une base $\mathcal{B}'$ de $E$ dans laquelle la matrice $D$ de $u$ est diagonale et donc les matrices $A$ et $D$ sont semblables comme matrices d'un même endomorphisme.

- Supposons $A$ diagonalisable et prenons une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$. Considérons alors la base $\mathcal{B}'$ de $E$ telle que $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') = P$. Les formules de changement de base nous disent que la matrice de $u$ dans $\mathcal{B}'$ est $P^{-1}AP$, c'est-à-dire $D$. Donc $u$ est diagonalisable.

### Çorollaire 24

La matrice A est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est diagonalisable.

### Terminologie

- Diagonaliser un endomorphisme $u$ de $E$ signifie trouver une base de $E$ dans laquelle la matrice de $u$ est diagonale, c'est-à-dire une base de $E$ constituée de vecteurs propres pour $u$.

- Diagonaliser une matrice signifie diagonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$.

Ex. 23. Une matrice est diagonalisable si, et seulement si, sa transposée est diagonalisable. En effet, si A est diagonalisable, il existe P invertible et D diagonale telles que $A = PDP^{-1}$. Alors, les égalités $A^{T} = (P^{-1})^{T}D^{T}P^{T} = (P^{T})^{-1}D^{T}P^{T}$ montrent que $A^{T}$ est semblable à la matrice diagonale $D^{T} = D$, donc est également diagonalisable.

La réciproque s'obtient en appliquant ce qui précède à la matrice $A^{T}$.

<!-- p. 20 -->
Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ diagonalisable et $(E_{1}, \ldots, E_{n})$ une base de $K^{n}$ constituée de vecteurs propres de A associés aux valeurs propres $\lambda_{1}, \ldots, \lambda_{n}$. Si l'on pose P la matrice dont les colonnes sont $E_{1}, \ldots, E_{n}$, alors :

$$
A = P D P^{-1} \quad \text { où } \quad D = \operatorname{Diag} \left(\lambda_{1}, \dots , \lambda_{n}\right).
$$

Ex. 24. Diagonalisons la matrice $A = \begin{pmatrix} 1 & 2 \\ -1 & 4 \end{pmatrix}$. Son polynôme caractéristique est :

$$
\chi_{A} = X^{2} - \operatorname{tr} (A) X + \det (A) = X^{2} - 5 X + 6 = (X - 2) (X - 3) \quad \text {donc} \quad \operatorname{Sp} (A) = \{2, 3 \}.
$$

- Comme les colonnes de $A - 2I_2 = \begin{pmatrix} -1 & 2 \\ -1 & 2 \end{pmatrix}$ vérifient la relation linéaire $2C_1 + C_2 = 0$, un vecteur propre associé à la valeur propre 2 est $U = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

- De même $A - 3I_2 = \begin{pmatrix} -2 & 2 \\ -1 & 1 \end{pmatrix}$, et $V = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est un vecteur propre associé à la valeur propre 3.

La famille $(U,V)$ est libre puisque ce sont des vecteurs propres associés à des valeurs propres différentes, donc $A = PDP^{-1}$, avec $D = \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right)$ et $P = \left( \begin{array}{cc} 2 & 1 \\ 1 & 1 \end{array} \right)$.

Proposition 25

Si $E$ est de dimension $n$ et si $u \in \mathcal{L}(E)$ possède $n$ valeurs propres distinctes, alors $u$ est diagonalisable et chaque sous-espace propre est de dimension 1.

De même, si $A \in \mathcal{M}_{n}(\mathbb{K})$ possède n valeurs propres distinctes, alors A est diagonalisable et chaque sous-espace propre est de dimension 1.

.Démonstration page 124.

Ex. 25. La matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 4 & 5\\ 0 & 0 & 6 \end{array} \right)$ est diagonalisable. En effet, son polynôme caractéris-

tique est $(X-1)(X-4)(X-6)$, donc A admet trois valeurs propres distinctes.

Attention Il ne s'agit bien que d'une condition suffisante pour que u soit diagonalisable. La proposition suivante donne une caractérisation qui peut être utile dans le cas où le nombre de valeurs propres est strictement inférieur à la dimension de E.

Proposition 26

Les propriétés suivantes sont équivalentes :

(i) l'endomorphisme $u$ est diagonalisable,

$(ii)\bigoplus_{\lambda \in \mathrm{Sp}(u)}E_{\lambda}(u) = E,$

(iii) $\sum_{\lambda \in \mathrm{Sp}(u)}\dim E_{\lambda}(u) = \dim E.$

-Démonstration page 124.

<!-- p. 21 -->
### Çorollaire 27

Il y a équivalence entre :

(i) la matrice A est diagonalisable,

(ii) $\bigoplus_{\lambda \in \mathrm{Sp}(A)}E_{\lambda}(A) = \mathbb{K}^{n},$

Exo 3.15

(iii) $\sum_{\lambda \in \mathrm{Sp}(A)}\dim E_{\lambda}(A) = n.$

Ex. 26. Un projecteur p de E est diagonalisable.

- Si $p = 0$ ou $p = \mathrm{Id}_E$, c'est immédiat.

- Sinon, on sait que $\operatorname{Sp}(p) = \{0,1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

Ex. 27. Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda \operatorname{Id}_E$.

De même, lorsque $A \in \mathcal{M}_n(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda \operatorname{Id}_{\mathbb{K}^n}$, c'est-à-dire si, et seulement si, $A = \lambda I_n$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

### Ex. 30. Considérons la matrice complexe $A = \left( \begin{array}{cccc}0 & 1 & 0 & 0\\ 1 & k & 1 & 1\\ 0 & 1 & 0 & 0\\ 0 & 1 & 0 & 0 \end{array} \right)$

Notons $u$ l'endomorphisme de $\mathbb{C}^{4}$ associé à la matrice $A$ dans la base canonique $(e_{1}, e_{2}, e_{3}, e_{4})$. Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_{2}, e_{0})$, où $e_{0} = e_{1} + ke_{2} + e_{3} + e_{4}$. Dans une base de $\mathbb{C}^{4}$ obtenue en complétant $(e_{2}, e_{0})$, l'endomorphisme $u$ a pour matrice :

$$
M = \left( \begin{array}{cc} 0 & 3 \\ 1 & k \end{array} \bigg | \begin{array}{c} * \\ \hline 0 \end{array} \right),
$$

donc le polynôme caractéristique de $u$ est $X^{2}(X^{2}-kX-3)$.

<!-- p. 22 -->
### Chapitre 3. Réduction des endomorphismes

Le sous-espace propre associé à la valeur propre 0 est de dimension 4 - 2 = 2 puisque u est de rang 2.

- Si $k^2 + 12 \neq 0$, le trinôme $X^2 - kX - 3$ a deux racines $\lambda_1$ et $\lambda_2$ distinctes non nulles. Les sous-espaces propres associés étant de dimension supérieure ou égale à 1, la matrice $A$ est diagonalisable puisque la somme des dimensions des sous-espaces propres est supérieure ou égale à 4.

- Si $k^2 + 12 = 0$, i.e. si $k = \pm 2i\sqrt{3}$, le trinôme $X^2 - kX - 3$ a une seule racine $\lambda = \frac{k}{2}$. Le sous-espace propre est obtenu en résolvant :

$$
\left\{ \begin{array}{r c l} - \lambda x + y & = 0 \\ x + (k - \lambda) y + z + t = 0 \\ y - \lambda z & = 0 \\ y & -\lambda t = 0. \end{array} \right.
$$

Il est de dimension 1, engendré par $\left( \begin{array}{c}1\\ \lambda \\ 1\\ 1 \end{array} \right)$. La dimension de la somme des sous-espaces propres valant 3, la matrice $A$ n'est pas diagonalisable.

Remarque Si E est somme de sous-espaces vectoriels stables $E_{1},\ldots,E_{p}$ sur chacun desquels u induit une homothétie, alors u est diagonalisable.

En effet, en prenant dans chaque $E_{i}$ des vecteurs en constituant une base, on obtient une famille génératrice de E, constituée de vecteurs propres, de laquelle on peut extraire une base de E.

Ex. 31. Si $p$ est un projecteur de $E$, on sait que l'on a $E = E_0(p) \oplus E_1(p)$, avec $p_{E_0(p)} = 0$ et $p_{E_1(p)} = \mathrm{Id}_{E_1(p)}$, donc $p$ est diagonalisable.

De même, toute symétrie $s$ de $E$ est diagonalisable puisque $E = E_{1}(s) \oplus E_{-1}(s)$.

Ex. 32. Soit $f \in \mathcal{L}\big(\mathcal{M}_n(\mathbb{IK})\big)$ défini par $f(A) = A + \mathrm{tr}(A)I_n$.

- Considérons l'hyperplan $H$ noyau de la forme linéaire trace. On a immédiatement $f|_{H} = \mathrm{Id}_{H}$

- D'autre part, $f(I_n) = (n + 1)I_n$, donc la droite $D = \mathrm{Vect}(I_n)$ est stable par l'endomorphisme $f$ et $f|_D = (n + 1)\mathrm{Id}_D$.

Comme $\mathcal{M}_{n}(\mathbb{K}) = D + H$, l'endomorphisme $f$ est diagonalisable.

### 2 Utilisation du polynôme caractéristique

Les valeurs propres étant les racines du polynôme caractéristique, la proposition 25 de la page 110 se réécrit :

Proposition 28

Si le polynôme caractéristique de u (respectivement de A) est scindé à racines simples, alors u (respectivement A) est diagonalisable.

Terminologie Un polynôme scindé à racines simples est dit aussi simplement scindé.

<!-- p. 23 -->
Attention Il faut bien noter que le résultat précédent ne fournit qu'une condition suffisante pour que u soit diagonalisable comme le montre, par exemple, le cas d'une homothétie.

Le théorème qui suit donne une condition nécessaire et suffisante.

Théorème 29

Pour que $u$ soit diagonalisable, il faut et il suffit qu'il vérifie les deux conditions suivantes :

- son polynôme caractéristique $\chi_{u}$ est scindé sur $\mathbb{K}$ ;

- pour toute valeur propre de $u$, la dimension du sous-espace propre associé est égale à l'ordre de multiplicité de cette valeur propre, c'est-à-dire :

$$
\forall \lambda \in \operatorname{Sp} (u) \quad \dim E_{\lambda} (u) = m (\lambda).
$$

On a le même résultat pour une matrice $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 124

Principe de démonstration. On écrit $\chi_{u}=Q\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine

dans $\mathbb{K}$ et l'on utilise le fait que $\dim E_{\lambda}(u) \leqslant m(\lambda)$, pour tout $\lambda \in \mathrm{Sp}(u)$.

Remarque Si $\lambda$ est valeur propre simple, on a toujours $\dim E_{\lambda}(u) = m(\lambda)$ car :

$$
E_{\lambda} (u) \neq \{0 \} \quad \text { et } \quad \dim E_{\lambda} (u) \leqslant m (\lambda) = 1.
$$

Dans la caractérisation précédente, on peut donc se limiter aux sous-espaces propres associés à des valeurs propres multiples.

Point méthode Pour savoir si un endomorphisme u est diagonalisable, on peut calculer son polynôme caractéristique.

- S'il n'est pas scindé, alors $u$ n'est pas diagonalisable.

- Sinon, pour toute valeur propre multiple, on compare $\dim E_{\lambda}(u)$ et $m(\lambda)$ (par exemple en calculant le rang de $u - \lambda \mathrm{Id}_E$ ).

$\sqrt{\text{Ex. 33. Soit } A = \left( \begin{array}{ccc}1 & a & b\\ 0 & 1 & c\\ 0 & 0 & -1 \end{array} \right)\in \mathcal{M}_3(\mathbb{IK})$. Donnons une condition nécessaire et suffisante

portant sur $(a,b,c)\in \mathbb{K}^3$ pour que la matrice $A$ soit diagonalisable.

On a $\chi_{A}=(X-1)^{2}(X+1)$ ; ainsi $\chi_{A}$ est scindé, -1 est valeur propre simple et 1 est valeur propre double. La matrice A est diagonalisable si, et seulement si, $\dim E_{1}(A)=2$.

En appliquant le théorème du rang, cela équivaut à $\operatorname{rg}(A - I_3) = \dim(\mathbb{K}^3) - 2 = 1$.

Comme $A-I_{3}=\left(\begin{array}{ccc}0 & a & b \\ 0 & 0 & c \\ 0 & 0 & -2\end{array}\right)$, on a $\operatorname{rg}(A-I_{3})=1$ si, et seulement si, la deuxième colonne

est proportionnelle à la dernière, ce qui équivaut à a = 0.

<!-- p. 24 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

## L24 p. 24, lignes 1166-1196
Çorollaire 31

L'endomorphisme $u$ est diagonalisable si, et seulement si, son polynôme minimal est scindé à racines simples.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

<!-- p. 25 -->
Proposition 32

Soit $u \in \mathcal{L}(E)$ diagonalisable et $F$ un sous-espace vectoriel de $E$ stable par $u$. L'endomorphisme induit par $u$ sur $F$ est alors diagonalisable.

Démonstration. D'après le théorème 30, $u$ admet un polynôme annulateur $P$ scindé à racines simples. Il est clair que $P(u_{F}) = 0$, donc, d'après le même théorème, $u_{F}$ est diagonalisable. $\square$

Ex. 38. Retrouvons que si la matrice $M = \left( \begin{array}{cc} A & C \\ 0 & B \end{array} \right)$ de l'exemple 37 de la page ci-contre est diagonalisable, alors A et B sont diagonalisables.

- La matrice $A \in \mathcal{M}_{p}(\mathbb{IK})$ représente l'endomorphisme induit, sur le sous-espace vectoriel engendré par les $p$ premiers vecteurs de la base canonique, par l'endomorphisme canoniquement associé à $M$. Donc, par la proposition 32, elle est diagonalisable.

- Pour $B$, ce n'est pas aussi facile car elle n'est pas directement la matrice d'un endomorphisme induit. Mais on peut faire le même raisonnement que précédemment avec la transposée $M^T = \left( \begin{array}{cc} A^T & 0 \\ C^T & B^T \end{array} \right)$ pour montrer que $B^T$ est diagonalisable et utiliser le résultat de l'exemple 35 de la page ci-contre.

### IV Trigonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions

## L25 p. 6, lignes 121-168
Théorème 4.25.— Dimension d'un sous-espace propre et ordre de multiplicité —. Soit $\lambda$ une valeur propre de $u$, $E_{\lambda}$ son sous-espace propre associé et $m_{\lambda}$ son ordre de multiplicité (dans le polynôme caractéristique). Alors : $1 \leqslant \dim E_{\lambda} \leqslant m_{\lambda}$.

Corollaire 4.26.— Si $\lambda$ est une valeur propre simple (c'est-à-dire de multiplicité 1) de $u$, alors l'espace propre $E_{\lambda}$ attaché à $\lambda$ est de dimension 1.

Proposition 4.27.— $\chi_{u} = X^{n} - \mathrm{Tr}(u)X^{n - 1} + \ldots +(-1)^{n}\mathrm{Det}(u)$. En particulier si $n = 2$, le calcul est immédiat: $\chi_u = X^2 -\mathrm{Tr}(u)X + \mathrm{Det}(u)$.

Théorème 4.28.— Théorème de Cayley-Hamilton —. Le polynôme caractéristique de $u$ est un polynôme annulateur de $u$. En particulier le polynôme minimal divise le polynôme caractéristique.

### Endomorphismes diagonalisables

Dans ce paragraphe, $E$ désigne un $\mathbb{K}$ -espace vectoriel de dimension finie.

Définition : L'endomorphisme u est diagonalisable lorsqu'il existe une base de E dans laquelle la matrice de u est diagonale.

Théorème 4.29.— La matrice de u dans une base est diagonale si, et seulement si, cette base est formée de vecteurs propres de u.
u est diagonalisable si, et seulement si, il existe une base de E formée de vecteurs propres de u.

Théorème 4.30.— L'endomorphisme u est diagonalisable si, et seulement si, E est somme directe de ses sous-espaces vectoriels propres.

<!-- p. 7 -->
Remarques : • Si cette condition $E = \bigoplus_{\lambda \in \mathsf{Sp}(u)} E_{\lambda}(u)$ est remplie, notant, pour chaque $\lambda \in \mathsf{Sp}(u)$, $p_{\lambda}$ le projecteur sur le sous-espace propre $E_{\lambda}(u)$ associée à cette décomposition en somme directe, on a: $u = \sum_{\lambda \in \mathsf{Sp}(u)} \lambda p_{\lambda}$.
• Réciproquement, s'il existe des sous-espaces vectoriels $F_{1}, F_{2}, \cdots, F_{p}$, stables par u, sur lesquels u induit des homothéties et tels que $E = \bigoplus_{i=1}^{p} F_{i}$, alors u est diagonalisable.

Proposition 4.31.— u est diagonalisable si, et seulement si, la somme des dimensions des sous-espaces propres est la dimension de E.

Théorème 4.32.— u est diagonalisable si, et seulement si : le polynôme caractéristique de u est scindé et pour chaque valeur propre λ, la dimension du sous-espace propre associé est égale à l'ordre de multiplicité de λ dans le polynôme caractéristique.

Corollaire 4.33.— Si le polynôme caractéristique de $u$ est scindé à racines simples, $u$ est diagonalisable.

Remarque : Ce résultat est une condition suffisante et, en aucun cas, une condition nécessaire de diagonalisabilité d'un endomorphisme (voir le théorème 4.32).

Théorème 4.34.— L'endomorphisme $u$ est diagonalisable si, et seulement si, il annule un polynôme scindé à racines simples.

Corollaire 4.35.— L'endomorphisme u est diagonalisable si, et seulement si, son polynôme minimal est scindé à racines simples.

Corollaire 4.36.— L'endomorphisme u est diagonalisable si, et seulement si, il annule $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$.

Remarque : Le polynôme minimal d'un endomorphisme diagonalisable est $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$.

Corollaire 4.37.— Si u est un endomorphisme diagonalisable, pour tout sous-espace vectoriel F de E stable par u, l'endomorphisme $\hat{u}$ de F induit par u sur F est aussi diagonalisable.

### Endomorphismes trigonalisables

Dans ce paragraphe, E désigne un K-espace vectoriel de dimension finie.

<!-- p. 8 -->
Proposition 4.38.— Endomorphismes nilpotents —. Soit E un K-espace vectoriel de dimension n non nulle. Soit  $u \in \mathcal{L}(E)$. Les conditions suivantes sont équivalentes:

## L25 p. 8, lignes 209-225
Théorème 4.43.— Soit F un sous-espace vectoriel de E stable par  $u \in \mathcal{L}(E)$. Soit  $\hat{u}$  l'endomorphisme induit par u sur F.

Le polynôme minimal (resp. caractéristique) de  $\hat{u}$  divise le polynôme minimal (resp. caractéristique) de u.

Toute valeur propre de  $\hat{u}$  est une valeur propre de u et l'espace propre associé est l'intersection de celui de u avec  $F : \text{Ker}(\hat{u} - \lambda \text{id}_F) = F \cap \text{Ker}(u - \lambda \text{id}_E)$.

<!-- p. 9 -->
Théorème 4.44.— Si u est diagonalisable (resp. trigonalisable), alors  $\hat{u}$  est diagonalisable (resp. trigonalisable).

Proposition 4.45.— Soit E un espace vectoriel de dimension finie et une famille  $(E_{1}, E_{2}, \ldots, E_{p})$  de sous-espaces vectoriels dont E est somme directe. On suppose que l'endomorphisme u stabilise chacun des sous-espaces  $E_{j}$. On note, pour  $j \in [1, p]$,  $\hat{u}_{j}$  l'endomorphisme induit par u sur  $E_{j}$. Alors :

1) Le polynôme minimal de u est le PPCM des polynômes minimaux respectifs des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

2) Le polynôme caractéristique de u est le produit des polynômes caractéristiques des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

### Matrices semblables

## L25 p. 10, lignes 279-301
Proposition 4.50. — Deux matrices semblables ont les mêmes valeurs propres, le même polynôme minimal et le même polynôme caractéristique.

$$
M \in \mathcal {M}_{n} (\mathbb {K})
$$

Remarque : Si $\mathbb K$ est un sous-corps de $\mathbb K'$ et si $M\in\mathcal M_n(\mathbb K)$, le spectre de $M$ dans $\mathbb K$ est contenu dans le spectre de $M$ dans $\mathbb K'$. En particulier toute matrice carrée réelle $A$ peut être considérée comme une matrice complexe ; le spectre de $A$ dans $\mathbb R$ est contenu dans le spectre de $A$ dans $\mathbb C$.

Définition : Une matrice est diagonalisable (resp. trigonalisable) lorsqu'elle est semblable à une matrice diagonale (resp. triangulaire supérieure).

$$
M = P D P^{-1}
$$

Remarque : Si $M$ est diagonalisable, alors elle s'écrit sous la forme $M=PDP^{-1}$, où $D$ est diagonale avec les valeurs propres sur la diagonale et où $P$ est la matrice de passage de la base canonique vers une base de vecteurs propres de $M$. Il est important de noter que l'ordre choisi pour les vecteurs propres en tant que colonnes de $P$ détermine celui des valeurs propres associées sur la diagonale de $D$.

Proposition 4.51. — Pour qu'une matrice carrée soit trigonalisable, il faut et il suffit qu'elle annule un polynôme scindé.

Proposition 4.52. — Une matrice carrée est trigonalisable si, et seulement si, son polynôme caractéristique (resp. minimal) est scindé.

Corollaire 4.53. — Toute matrice carrée à coefficients complexes est trigonalisable.

Proposition 4.54.— Toute matrice carrée dont le polynôme caractéristique (resp. minimal) est scindé est semblable à une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire supérieur et à termes diagonaux égaux.

## L25 p. 12, lignes 361-404
Méthode 4.3.— Pour déterminer le polynôme minimal, on peut :

- Calculer les puissances successives et trouver une relation entre elles. (Rappel : le polynôme minimal divise tous les polynômes annulateurs).

- Chercher le polynôme minimal parmi les diviseurs du polynôme caractéristique (cf. le théorème de Cayley-Hamilton), et en se souvenant que les deux polynômes ont les mêmes racines.

Remarque : Soit $M \in \mathcal{M}_{n}(\mathbb{K})$. Si le polynôme caractéristique a $n$ racines distinctes, la matrice est diagonalisable et le polynôme caractéristique est égal au polynôme minimal.

Exemple : Soit $n \in \mathbb{N}^*$. Déterminer le polynôme minimal de l'endomorphisme $\psi$ de $\mathbb{R}_n[X]$ défini par : $P(X) \mapsto P(2 - X)$.

On calcule $\psi(\psi(P(X))) = \psi(P(2 - X)) = P(2 - (2 - X)) = P(X)$. On en déduit que $\psi \circ \psi = \mathrm{id}$. Or $\psi \neq \mathrm{id}$ et $\psi \neq -\mathrm{id}$, donc le polynôme minimal de $\psi$ est $X^2 - 1$.

Exemple : Quel est le polynôme minimal de $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ ?

<!-- p. 13 -->
Par un calcul facile : $A^{2}=\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix}$. On a donc : $A^{2}=3A$.

Donc le polynôme minimal de $A$ divise $X^{2}-3X=X(X-3)$. Comme $A\neq0$ et $A\neq3I_{3}$, on en déduit que le polynôme minimal est $X^{2}-3X$.

Exemple : Déterminer le polynôme minimal de $A = \begin{pmatrix} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne $\chi_A = (X - 1)^3$. Le polynôme minimal de $A$ est donc de la forme $(X - 1)^k$ avec $1 \leqslant k \leqslant 3$. On élimine tout de suite $X - 1$ (car sinon $A$ serait la matrice identité). Considérons alors $A - I_3 = \begin{pmatrix} 1 & -3 & -1 \\ 1 & -3 & -1 \\ -2 & 6 & 2 \end{pmatrix}$. Le calcul de $(A - I_3)^2$ donne la matrice nulle : donc le polynôme minimal de $A$ est $(X - 1)^2$.

nulle ; donc le polynôme minimal de A est $(X - 1)^{2}$.

(Si on avait trouvé $(A - I_{3})^{2} \neq 0$, on aurait pu conclure que le polynôme minimal est $(X - 1)^{3}$ ).

Exemple : Déterminer le polynôme minimal de $A = \begin{pmatrix} 7 & 3 & -4 \\ -6 & -2 & 5 \\ 4 & 2 & -1 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne : $\chi_A = (X - 1)^2(X - 2)$. Le polynôme minimal $\Pi_A$ de $A$ est donc soit $(X - 1)(X - 2)$, soit $(X - 1)^2(X - 2)$. Or $\Pi_A = (X - 1)(X - 2)$ si, et seulement si, $\Pi_A$ est scindé à racines simples, ce qui équivaut à ce que la dimension de chaque sous-espace propre soit égale à la multiplicité de la valeur propre associée.

Comme 2 est de multiplicité 1, l'espace propre associé à 2 est nécessairement de dimension 1. Il suffit donc de calculer la dimension de l'espace propre associé à 1.

Le système $\left\{\begin{array}{ccccc}7x & +3y & -4z & = & x \\ -6x & -2y & +5z & = & y \\ 4x & +2y & -z & = & z\end{array}\right.$ équivaut à : $\left\{\begin{array}{ccccc}6x & +3y & -4z & = & 0 \\ -6x & -3y & +5z & = & 0 \\ 4x & +2y & -2z & = & 0\end{array}\right.$

Ce système est clairement de rang 2, puisque les équations ne sont pas proportionnelles. On en déduit que l'espace propre est de dimension 1 (en fait c'est la droite dirigée par $(1, -2, 0)$, mais il est inutile de le calculer). La matrice $A$ n'est donc pas diagonalisable. Son polynôme minimal étant scindé, il n'est pas à racines simples. Finalement, le polynôme minimal de $A$ est :

$$
\Pi_{A} = \chi_{A} = (X - 1)^{2} (X - 2).
$$

### Comment utiliser un polynôme annulateur

Il est très utile de connaître un polynôme annulateur non nul d'une matrice A. Cela permet de justifier l'utilisation d'un résultat du cours (par exemple, s'il est scindé, A est trigonalisable), mais aussi de faciliter certaines tâches calculatoires.

## L25 p. 16, lignes 603-671
Mise en œuvre : de l'exercice 4.6 à l'exercice 4.13.

Example : Déterminer les éléments propres de $A = \begin{pmatrix} a & 0 & \cdots & 0 & b \\ 0 & a & \cdots & b & 0 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & b & \cdots & a & 0 \\ b & 0 & \cdots & 0 & a \end{pmatrix} \in \mathcal{M}_{2p}(\mathbb{K})$.

Soit $u$ l'endomorphisme de $\mathbb{K}^{2p}$ canoniquement associé à $A$. On constate que: $\forall i \in [[1, p]]$, $u(e_i) = ae_i + be_{2p-i}$ et $u(e_{2p-i}) = be_i + ae_{2p-i}$.

$\forall i \in [1, p]$, $u(e_i) = ae_i + be_{2p-i}$ et $u(e_{2p-i}) = be_i + ae_{2p-i}$. Pour tout $i \in [1, p]$, le sous-espace vectoriel $F_i = \mathsf{Vect}(e_i, e_{2p-i})$ est stable par $u$. L'endomorphisme $u_i$ induit par $u$ sur $F_i$ est représenté dans la base $(e_i, e_{2p-i})$ par la matrice $A_i = \begin{pmatrix} a & b \\ b & a \end{pmatrix}$. $a + b$ est une valeur propre de $u_i$, un vecteur propre associé étant $e_i + e_{2p-i}$. En utilisant la trace de $A_i$, on constate que $a - b$ est l'autre valeur propre, un vecteur propre associé étant $e_i - e_{2p-i}$. Ce sont aussi des éléments propres de $u$ et on peut conclure: $a + b$ et $a - b$ sont les deux seules valeurs propres de $u$, $E_{a+b}(A) = \mathsf{Vect}((e_i + e_{2p-i})_{1 \leqslant i \leqslant p})$ et $E_{a-b}(A) = \mathsf{Vect}((e_i - e_{2p-i})_{1 \leqslant i \leqslant p})$.

- Comment montrer qu'un endomorphisme ou une matrice est diagonalisable

Méthode 4.8.— Il ressort du cours six conditions nécessaires et suffisantes (définition 4 et propositions 4.30, 4.31, 4.29, 4.32, 4.34) et une condition suffisante (proposition 4.33) qu'il faut, bien entendu, connaître par cœur. Ultérieurement (théorème 8.42), on verra que les matrices symétriques réelles sont diagonalisables dans une base orthonormée de vecteurs propres.

Mise en œuvre : de l'exercice 4.14 à l'exercice 4.20.

<!-- p. 17 -->
Exemple : Soit deux réels a et b distincts. Trouver l'ensemble S des triplets $(x,y,z)$ de $R^{3}$ tels que

la matrice $A = \left( \begin{array}{cccc}a & x & y & z\\ 0 & b & z & -y\\ 0 & 0 & a & x\\ 0 & 0 & 0 & b \end{array} \right)$ soit diagonalisable.

a et b sont les deux seules valeurs propres et elles sont toutes les deux d'ordre 2. A, dont le polynôme caractéristique est clairement scindé, est diagonalisable si, et seulement si, les sous-espaces propres correspondants sont de dimension 2 (proposition 4.32).

Le seul problème étant de déterminer les dimensions de $\mathsf{Ker}(A - aI_4)$ et $\mathsf{Ker}(A - bI_4)$, on peut étudier le rang des matrices $A - aI_4$ et $A - bI_4$, puis utiliser le théorème du rang.

$A - aI_{4} = \left( \begin{array}{cccc}0 & x & y & z\\ 0 & b - a & z & -y\\ 0 & 0 & 0 & x\\ 0 & 0 & 0 & b - a \end{array} \right)$ est de rang au moins 2 puisque ses seconde et dernière colonnes ne sont pas colinéaires. Elle sera de rang exactement 2 si, et seulement si, la seconde et la troisième sont colinéaires, donc si, et seulement si : $xz - y(b - a) = 0$.

$A - bI_{4} = \left( \begin{array}{cccc}a - b & x & y & z\\ 0 & 0 & z & -y\\ 0 & 0 & a - b & x\\ 0 & 0 & 0 & 0 \end{array} \right)$ est de rang au moins 2 puisque ses première et troisième lignes ne sont pas colinéaires. Elle sera de rang exactement 2 si, et seulement si, la seconde et la troisième lignes sont colinéaires, donc si, et seulement si : $xz + y(a - b) = 0$.

Finalement, A est diagonalisable si, et seulement si, $xz - y(b - a) = 0$.

Exemple : Montrer que, si M est une matrice de $\mathcal{M}_{n}(\mathbb{R})$ de rang 1, alors : $M^{2} = (\mathrm{Tr}M)M$.

En déduire une condition nécessaire et suffisante pour qu'une matrice de rang 1 soit diagonalisable.

Si $M = (m_{ij}) \in \mathcal{M}_n(\mathbb{R})$ est une matrice de rang 1, alors toutes ses colonnes sont colinéaires à un même vecteur non nul $\begin{pmatrix} \lambda_1 \\ \lambda_2 \\ \vdots \\ \lambda_n \end{pmatrix} \in \mathcal{M}_{n,1}(\mathbb{R})$. Au moins une de ses colonnes doit être non nulle, sinon $M$ n'est pas de rang 1. Il existe donc deux $n$ -uplets non nuls $(a_i)_{1 \leqslant i \leqslant n}$ et $(\lambda_j)_{1 \leqslant j \leqslant n}$ tels que: $\forall (i,j) \in [[1,n]]^2$, $m_{ij} = \lambda_i a_j$.

Si $M^2 = (c_{ij})$, alors $c_{ij} = \sum_{k=1}^{n} m_{ik} m_{kj} = \sum_{k=1}^{n} \lambda_i a_k \lambda_k a_j = (\sum_{k=1}^{n} \lambda_k a_k) \lambda_i a_j$, d'où le résultat attendu.

$X^{2}-(\mathrm{Tr}\;M)X$ est ainsi un polynôme annulateur de $M$.

$\triangleright$ Si Tr $M$ est non nulle, il est scindé à racines simples, donc $M$ est diagonalisable (proposition 4.34). $\triangleright$ Si Tr $M$ est nulle, alors $X^2$ est un polynôme annulateur de $M$ qui a donc au plus une valeur propre : 0. Si elle n'en a pas, elle n'est pas diagonalisable. Si 0 est la seule et si $M$ était diagonalisable, elle serait semblable à la matrice nulle, donc elle-même nulle. Or, étant de rang 1, elle ne peut pas l'être.

En conclusion : une matrice de rang 1 est diagonalisable si, et seulement si, sa trace est non nulle.

<!-- p. 18 -->
Méthode 4.9.— De nombreux exercices se résolvent en réduisant une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, c'est-à-dire en trouvant une matrice $B$ semblable à $A$ qui soit diagonale, ou à défaut triangulaire supérieure. Il est bien sûr nécessaire que le polynôme caractéristique soit scindé. On note $u$ l'endomorphisme de $\mathbb{K}^{n}$ canoniquement associé à $A$.

- On recherche les éléments propres de la matrice $A$ (on a vu ci-dessus que ceci ne passe pas forcément par le calcul du polynôme caractéristique).

- Si $A$ est diagonalisable:

▷ en réunissant des bases de chaque sous-espace propre, on obtient une base de $K^{n}$ formée de vecteurs propres de A et la matrice de passage P de la base canonique à cette base;

$\triangleright D = P^{-1}AP$ est, sans qu'on ait besoin de réaliser effectivement le calcul, une matrice diagonale dont les éléments diagonaux sont les valeurs propres de $A$ rangées dans le même ordre que le sont les vecteurs propres associés dans les colonnes de la matrice $P$.

- Si elle est seulement trigonalisable, l'énoncé donne, en général, une matrice triangulaire $B$ à laquelle $A$ doit être semblable. La base de $\mathbb{K}^{n}$ dans laquelle $B$ représente $u$ comporte surtout des vecteurs propres que l'on complète par des vecteurs satisfaisants. Là encore, la diagonale de $B$ est formée avec valeurs propres de $A$.

Mise en œuvre : de l'exercice 4.9 à l'exercice 4.12, exercice 4.20.

Exemple : Réduire la matrice $A = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 4 & 0 \\ -4 & 8 & 3 \end{pmatrix}$.

On calcule le polynôme caractéristique en développant le déterminant caractéristique par rapport à la troisième colonne. On obtient : $\chi_A = X(X - 3)(X - 5)$. Les valeurs propres sont donc 0, 3 et 5. Les sous-espaces propres sont dirigés respectivement par $u_0 = (6, -3, 16)$, $u_3 = (0, 0, 1)$ et $u_5 = (1, 2, 6)$. Les sous-espaces propres étant en somme directe, $\mathcal{B} = (u_0, u_3, u_5)$ est une base de $\mathbb{R}^3$. Si $P = \begin{pmatrix} 6 & 0 & 1 \\ -3 & 0 & 2 \\ 16 & 1 & 6 \end{pmatrix}$, on a : $P^{-1}AP = D = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{pmatrix}$.

Example : Montrer que la matrice $A = \begin{pmatrix} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{pmatrix}$ est semblable à $T = \begin{pmatrix} 1 & 0 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne $\chi_A = (X - 1)^3$. Le sous-espace propre associé est le plan $P$ d'équation $x - 3y - z = 0$. Choisissons $u_1 = (1,0,1)$ et $u_2 = (3,1,0)$ dans ce plan. Il est clair qu'ils sont linéairement indépendants.

Il reste à trouver un vecteur $u_{3}=(x,y,z)$ tel que $\mathcal{B}=(u_{1},u_{2},u_{3})$ soit une base de $\mathbb{R}^{3}$ et vérifiant :

<!-- p. 19 -->

## L26 p. 4, lignes 155-218
$$

$$
1 \leq d (\lambda) \leq m (\lambda) \leq n.
$$

√ Si une valeur propre est simple, alors son sep est de dimension 1.

### [S3.7] Endomorphisme diagonalisable

Si $f$ est un endomorphisme d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie $n \in \mathbf{N}^*$, alors les propositions suivantes sont équivalentes :

(i) f est diagonalisable;

(ii) il existe une base de E dans laquelle la matrice de f est diagonale;

(iii) il existe une base de E constituée de vecteurs propres de f;

(iv) la somme des dimensions des sep est égale à la dimension de E;

(v) le polynôme caractéristique de f est scindé, et, pour toute valeur propre de f, la multiplicité est égale à la dimension du sous-espace propre associé.

En résumé :

$$
\begin{array}{r l} {f \mathrm{est~diagonalisable}} & {\Longleftrightarrow \sum_{\lambda \in \mathrm{Sp} (f)} d (\lambda) = n} \\ & {\Longleftrightarrow \chi_{f} \mathrm{est~scindé~et} \forall \lambda \in \mathrm{Sp} (f), m (\lambda) = d (\lambda).} \end{array}
$$

### [S3.8] Matrice diagonalisable

Une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$ est diagonalisable si, et seulement si, l'endomorphisme $f$ de $\mathbf{K}^{n}$ canoniquement associé à $A$ est diagonalisable, cela signifie qu'il existe une matrice diagonale $D$ constituée des valeurs propres de $f$ et $P \in \mathcal{GL}_{n}(\mathbf{K})$ la matrice de passage de la base canonique $\mathcal{B}$ de $\mathbf{K}^{n}$ à une base $\mathcal{B}'$ de $\mathbf{K}^{n}$ constituée de vecteurs propres de $f$ telles que :

$$
\mathcal {M} \mathrm{at}_{\mathcal {B}} (f) = A = P D P^{-1} \quad \text { avec } D = \mathcal {M} \mathrm{at}_{\mathcal {B}^{\prime}} (f);
$$

autrement dit, $A$ est semblable à une matrice diagonale.

√ Il n'y a ni unicité de la matrice de passage ni unicité de la matrice diagonale semblable.

<!-- p. 5 -->
### [S3.9] Condition suffisante de diagonalisabilité

- Un endomorphisme $f$ d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie $n \in \mathbf{N}^*$ est diagonalisable si $\chi_f$ est scindé à racines simples. Dans ce cas, ses sous-espaces propres sont des droites vectorielles.

- Une matrice $A \in \mathcal{M}_n(\mathbf{K})$ est diagonalisable si $\chi_A$ est scindé et a toutes ses racines simples; chaque sous-espace propre est une droite vectorielle.

### [S3.10] Théorème spectral

- Si $f$ est un endomorphisme symétrique d'un espace euclidien $E$, $f$ est diagonalisable dans une base orthonormale.

- Si $A \in \mathcal{M}_n(\mathbf{R})$ est une matrice symétrique, alors elle est diagonalisable dans une base orthonormale, c'est-à-dire :

il existe $P \in \mathcal{O}_n(\mathbf{R})$ telle que $D = P^{-1}AP$ est une matrice diagonale.

Puisque P est une matrice orthogonale, sa matrice inverse $P^{-1}$ est égale sa matrice transposée $P^{T}$ (notée aussi ${}^{t}P$ ) et la relation liant A et D peut s'écrire sous la forme $P^{T}AP = D$.

### [S3.11] Endomorphisme trigonalisable

- Un endomorphisme $f$ d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie $n \in \mathbf{N}^*$ est trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $f$ est triangulaire supérieure.

- Une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$ est trigonalisable si $A$ est semblable à une matrice triangulaire supérieure.

√ Un endomorphisme d'un espace vectoriel E de dimension finie est trigonalisable si, et seulement si, sa matrice dans une base quelconque de E est trigonalisable.

## L27 p. 1, lignes 55-294
- CNS de diagonalisabilité par existence d'un polynôme annulateur scindé simple

- Théorème de Cayley et Hamilton.

© Dunod. Toute reproduction non autorisée est un délit

<!-- p. 2 -->
### Les méthodes à retenir

### Méthode

Pour étudier la diagonalisabilité d'une matrice carrée A et éventuellement la diagonaliser, dans un exemple numérique pouvant comporter des paramètres

### Exemple

La matrice $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 3 \end{pmatrix}$ est-elle diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$, et, si oui, la diagonaliser.

Essayer de former le polynôme caractéristique $\chi_{A}$, en déduire les valeurs propres de A, et, pour chaque valeur propre $\lambda$ de A, déterminer une base de SEP $(A,\lambda)$. Lors du calcul de $\chi_{A}$, essayer de factoriser au maximum.

La matrice carrée A est diagonalisable dans $\mathbf{M}_{n}(K)$ si et seulement si : $\chi_{A}$ est scindé sur K et, pour chaque valeur propre $\lambda$ de A, dim SEP (A, $\lambda$ ) est égale à l'ordre de multiplicité de $\lambda$ dans $\chi_{A}$. Dans ce cas, on aura alors $A = PDP^{-1}$, où D est la matrice diagonale des valeurs propres de A, dans un ordre arbitraire, et P est la matrice obtenue en mettant côte à côte les vecteurs d'une base de vecteurs propres de A associés, dans l'ordre, aux valeurs propres.

Se rappeler aussi le théorème spectral, vu dans un autre chapitre : toute matrice symétrique réelle est diagonalisable dans $\mathbf{M}_{n}(\mathbb{R})$.

→ Exercices 4.1 à 4.5, 4.8, 4.16, 4.17

La matrice A est triangulaire (supérieure) donc les vp de A se lisent sur la diagonale de A, d'où $\mathrm{Sp}_{\mathbb{R}}(A)=\{1,2,3\}$.

Puisque A est carrée d'ordre 3 et que A admet trois vp deux à deux distinctes, on conclut, d'après la condition suffisante du cours, que A est diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$ et que chaque SEP est de dimension 1.

Déterminons les SEP de A.

On a, pour tout $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix} \in \mathbf{M}_{3,1}(\mathbb{R})$ :

$$
\bullet \quad X \in \operatorname{SEP} (A, 1) \Longleftrightarrow A X = X \Longleftrightarrow \left\{ \begin{array}{l} x + y + z = x \\ 2 y + 2 z = y \Longleftrightarrow \left\{ \begin{array}{l} y = 0 \\ z = 0 \end{array} \right. \\ 3 z = z \end{array} \right.
$$

donc SEP $(A,1)$ admet $(V_{1})$ pour base, où $V_{1} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$

$$
\bullet \quad X \in \operatorname{SEP} (A, 2) \Longleftrightarrow A X = 2 X \Longleftrightarrow \left\{ \begin{array}{l} x + y + z = 2 x \\ 2 y + 2 z = 2 y \Longleftrightarrow \left\{ \begin{array}{l} x = y \\ z = 0 \end{array} \right. \\ 3 z = 2 z \end{array} \right.
$$

donc SEP $(A,2)$ admet pour base $(V_{2})$, où $V_{2} = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$

$$
\bullet \quad X \in \operatorname{SEP} (A, 3) \Longleftrightarrow A X = 3 X \Longleftrightarrow \left\{ \begin{array}{l} x + y + z = 3 x \\ 2 y + 2 z = 3 y \Longleftrightarrow \left\{ \begin{array}{l} 2 x = 3 z \\ y = 2 z \end{array} \right. \\ 3 z = 3 z \end{array} \right.
$$

donc SEP $(A,3)$ admet pour base $(V_{3})$, où $V_{3} = \begin{pmatrix} 3 \\ 4 \\ 2 \end{pmatrix}$.

<!-- p. 3 -->
### Exemple

La matrice $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ est-elle diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$ ?

### Exemple

La matrice $A = \begin{pmatrix} -4 & 6 & -3 \\ -1 & 3 & -1 \\ 4 & -4 & 3 \end{pmatrix}$ est-elle diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$ et, si oui, la diagonaliser.

D'après le cours, on a donc la diagonalisation $A = PDP^{-1}$, où :

$$
P = \left( \begin{array}{ccc} 1 & 1 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 2 \end{array} \right), \quad D = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{array} \right).
$$

On peut contrôler le résultat obtenu, en remarquant d'abord que P est bien inversible car P est triangulaire (supérieure) à termes diagonaux tous non nuls, et en vérifiant que les produits matriciels AP et PD sont bien égaux.

La matrice $A$ est triangulaire (supérieure), donc les vp de $A$ se lisent sur la diagonale de $A$, d'où $\mathrm{Sp}_{\mathbb{R}}(A) = \{1\}$. Si $A$ était diagonalisable dans $\mathbf{M}_3(\mathbb{R})$, il existerait $P \in \mathbf{GL}_3(\mathbb{R})$ telle que $A = P\mathrm{I}_3P^{-1} = \mathrm{I}_3$, contradiction.

On conclut que $A$ n'est pas diagonalisable dans $\mathbf{M}_3(\mathbb{R})$.

Pour déterminer les vp de A, formons le polynôme caractéristique de A :

$$
\chi_{A} (\lambda) = \left| \begin{array}{ccc} - 4 - \lambda & 6 & -3 \\ -1 & 3 - \lambda & -1 \\ 4 & -4 & 3 - \lambda \end{array} \right| \underset {C_{1} \leftarrow C_{1} + C_{2}} {=} \left| \begin{array}{ccc} 2 - \lambda & 6 & -3 \\ 2 - \lambda & 3 - \lambda & -1 \\ 0 & -4 & 3 - \lambda \end{array} \right|
$$

$$
\underset {L_{2} \longleftarrow L_{2} - L_{1}} {=} \left| \begin{array}{ccc} 2 - \lambda & 6 & -3 \\ 0 & -3 - \lambda & 2 \\ 0 & -4 & 3 - \lambda \end{array} \right| = (2 - \lambda) \left| \begin{array}{cc} - 3 - \lambda & 2 \\ -4 & 3 - \lambda \end{array} \right|
$$

$$
= (2 - \lambda) ((-3 - \lambda) (3 - \lambda) + 8) = (2 - \lambda) (\lambda^{2} - 1) = (2 - \lambda) (\lambda - 1) (\lambda + 1),
$$

donc $\operatorname{Sp}_{\mathbb{R}}(A) = \{-1, 1, 2\}$.

Puisque A est carrée d'ordre 3 et que A admet trois vp deux à deux distinctes, on conclut, d'après la condition suffisante du cours, que A est diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$ et que chaque SEP est de dimension 1. On peut contrôler la somme des vp. En effet, puisque $\chi_{A}$ est scindé sur R, la somme des vp, qui est égale à 2, doit être égale à la trace de A, qui est bien égale à 2.

On a, pour tout $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix} \in \mathbf{M}_{3,1}(\mathbb{R})$ :

$$
\bullet X \in \operatorname{SEP} (A,-1) \iff A X = -X
$$

$$
\Longleftrightarrow \left\{ \begin{array}{l} - 4 x + 6 y - 3 z = -x \\ -x + 3 y - z = -y \\ 4 x - 4 y + 3 z = -z \end{array} \Longleftrightarrow \left\{ \begin{array}{l} x - 2 y + z = 0 \\ x + 4 y + z = 0 \\ x - y + z = 0 \end{array} \Longleftrightarrow \left\{ \begin{array}{l} x = -z \\ y = 0 \end{array} \right. \right. \right.
$$

donc SEP $(A, -1)$ admet $(V_{1})$ pour base, où $V_{1} = \left( \begin{array}{c}1\\ 0\\ -1 \end{array} \right)$

$$
\bullet X \in \operatorname{SEP} (A, 1) \iff A X = X
$$

$$
\Longleftrightarrow \left\{ \begin{array}{l} - 4 x + 6 y - 3 z = x \\ -x + 3 y - z = y \\ 4 x - 4 y + 3 z = z \end{array} \Longleftrightarrow \left\{ \begin{array}{l} z = -x + 2 y \\ -2 x = 0 \\ 2 x = 0 \end{array} \Longleftrightarrow \left\{ \begin{array}{l} x = 0 \\ z = 2 y \end{array} \right. \right. \right.
$$

donc SEP $(A,1)$ admet $(V_{2})$ pour base, où $V_{2} = \begin{pmatrix} 0\\ 1\\ 2 \end{pmatrix}$

© Dunod. Toute reproduction non autorisée est un délit

<!-- p. 4 -->
### Exemple

La matrice $A = \begin{pmatrix} 3 & -6 & -2 \\ 0 & 1 & 0 \\ 4 & -12 & -3 \end{pmatrix}$ est-elle diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$ et, si oui, la diagonaliser.

$$
\bullet X \in \operatorname{SEP} (A, 2) \iff A X = 2 X
$$

$$
\Longleftrightarrow \left\{ \begin{array}{l} - 4 x + 6 y - 3 z = 2 x \\ -x + 3 y - z = 2 y \\ 4 x - 4 y + 3 z = 2 z \end{array} \Longleftrightarrow \left\{ \begin{array}{l} - 6 x + 6 y - 3 z = 0 \\ -x + y - z = 0 \\ 4 x - 4 y + z = 0 \end{array} \Longleftrightarrow \left\{ \begin{array}{l} x = y \\ z = 0 \end{array} \right. \right. \right.
$$

donc SEP $(A,2)$ admet $(V_{3})$ pour base, où $V_{3} = \left( \begin{array}{c}1\\ 1\\ 0 \end{array} \right)$.

On conclut, à la diagonalisation $A = PDP^{-1}$, où :

$$
P = \left( \begin{array}{ccc} 1 & 0 & 1 \\ 0 & 1 & 1 \\ -1 & 2 & 0 \end{array} \right), \quad D = \left( \begin{array}{ccc} - 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{array} \right).
$$

On peut contrôler le résultat obtenu, en remarquant d'abord que P est bien inversible et en vérifiant que les produits matriciels AP et PD sont bien égaux.

Pour calculer les vp de A, formons le polynôme caractéristique de A, en développant par rapport à $L_{2}$ :

$$
\chi_{A} (\lambda) = \left| \begin{array}{ccc} 3 - \lambda & -6 & -2 \\ 0 & 1 - \lambda & 0 \\ 4 & -12 & -3 - \lambda \end{array} \right| = (1 - \lambda) \left| \begin{array}{cc} 3 - \lambda & -2 \\ 4 & -3 - \lambda \end{array} \right|
$$

$$
= (1 - \lambda) ((3 - \lambda) (-3 - \lambda) + 8) = (1 - \lambda) (\lambda^{2} - 1) = - (\lambda + 1) (\lambda - 1)^{2},
$$

donc les vp de A sont -1 (d'ordre 1) et 1 (d'ordre 2).

On peut contrôler la somme des vp. En effet, puisque $\chi_{A}$ est scindé sur R, la somme des vp (en comptant les ordres de multiplicité), qui est égale à 1, doit être égale à la trace de A, qui est bien égale à 1.

On a, pour tout $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix} \in \mathbf{M}_{3,1}(\mathbb{R})$ :

$$
\begin{array}{r l} \bullet X \in \operatorname{SEP} (A,-1) & \Longleftrightarrow A X = -X \\ & \Longleftrightarrow \left\{ \begin{array}{l} 3 x - 6 y - 2 z = -x \\ y = -y \\ 4 x - 12 y - 3 z = -z \end{array} \right. \quad \Longleftrightarrow \left\{ \begin{array}{l} y = 0 \\ z = 2 x \end{array} \right. \end{array}
$$

donc SEP $(A, -1)$ admet $(V_{1})$ pour base, où $V_{1} = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$

$$
\begin{array}{r l} \bullet X \in \operatorname{SEP} (A, 1) & \Longleftrightarrow A X = X \\ & \Longleftrightarrow \left\{ \begin{array}{l} 3 x - 6 y - 2 z = x \\ y = y \\ 4 x - 12 y - 3 z = z \end{array} \right. \quad \Longleftrightarrow x = 3 y + z \end{array}
$$

donc SEP $(A,1)$ admet $(V_{2},V_{3})$ pour base, où, par exemple :

$$
V_{2} = \left( \begin{array}{c} 3 \\ 1 \\ 0 \end{array} \right), V_{3} = \left( \begin{array}{c} 1 \\ 0 \\ 1 \end{array} \right).
$$

Puisque $\chi_{A}$ est scindé sur R et que, pour chaque vp de A, la dimension du SEP est égale à l'ordre de multiplicité, on conclut, d'après le cours, que A est diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$.

<!-- p. 5 -->
### Exemple

La matrice $A = \begin{pmatrix} 3 & -1 & 1 \\ 0 & 2 & 2 \\ -1 & 1 & 3 \end{pmatrix}$ elle diagonalisable dans $\mathbf{M}_3(\mathbb{R})$ ?

est-

### Exemple

La matrice $A = \begin{pmatrix} 1 & -2 \\ 3 & 1 \end{pmatrix}$ est-elle diagonalisable dans $\mathbf{M}_2(\mathbb{R})$ ? dans $\mathbf{M}_2(\mathbb{C})$ ?

Finalement, une diagonalisation de $A$ est $A = PDP^{-1}$, où :

$$
P = \left( \begin{array}{ccc} 1 & 3 & 1 \\ 0 & 1 & 0 \\ 2 & 0 & 1 \end{array} \right), \quad D = \left( \begin{array}{ccc} - 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

Pour déterminer les vp de $A$, formons le polynôme caractéristique de $A$ :

$$
\chi_{A} (\lambda) = \left| \begin{array}{ccc} 3 - \lambda & -1 & 1 \\ 0 & 2 - \lambda & 2 \\ -1 & 1 & 3 - \lambda \end{array} \right| \underset {C_{1} \leftarrow C_{1} + C_{2}} {=} \left| \begin{array}{ccc} 2 - \lambda & -1 & 1 \\ 2 - \lambda & 2 - \lambda & 2 \\ 0 & 1 & 3 - \lambda \end{array} \right|
$$

$$
\begin{array}{c} =_{l_{2} \longleftarrow L_{2} - L_{1}} \left| \begin{array}{ccc} 2 - \lambda & -1 & 1 \\ 0 & 3 - \lambda & 1 \\ 0 & 1 & 3 - \lambda \end{array} \right| = (2 - \lambda) \left| \begin{array}{cc} 3 - \lambda & 1 \\ 1 & 3 - \lambda \end{array} \right| \\ = (2 - \lambda) \big ((3 - \lambda)^{2} - 1 \big) = - (\lambda - 2)^{2} (\lambda - 4), \end{array}
$$

donc les vp de $A$ sont 2 (d'ordre 2) et 4 (d'ordre 1).

On peut contrôler la somme des vp. En effet, puisque $\chi_{A}$ est scindé sur R, la somme des vp (en comptant les ordres de multiplicité), qui est égale à 8, doit être égale à la trace de A, qui est bien égale à 8.

On a, pour tout $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix} \in \mathbf{M}_{3,1}(\mathbb{R})$ :

$X\in \mathrm{SEP}(A,2)\iff AX = 2X$

$$
\Longleftrightarrow \left\{ \begin{array}{l} 3 x - y + z = 2 x \\ 2 y + 2 z = 2 y \\ -x + y + 3 z = 2 z \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} x - y + z = 0 \\ z = 0 \\ -x + y + z = 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} x = y \\ z = 0 \end{array} \right.
$$

donc SEP $(A,2)$ est de dimension 1.

Puisque, pour l'une des vp de A, la dimension du SEP n'est pas égale à l'ordre de multiplicité, on conclut que A n'est pas diagonalisable dans $\mathbf{M}_{3}(\mathbb{R})$.

Remarquons qu'il est inutile de déterminer l'autre SEP.

Formons le polynôme caractéristique de $A$ :

$$
\chi_{A} (\lambda) = \left| \begin{array}{cc} 1 - \lambda & -2 \\ 3 & 1 - \lambda \end{array} \right| = (1 - \lambda)^{2} + 6.
$$

1) Puisque : $\forall \lambda \in \mathbb{R}$, $\chi_A(\lambda) > 0$, le polynôme $\chi_A$ n'a pas de zéro réel, donc la matrice $A$ n'est pas diagonalisable dans $\mathbf{M}_2(\mathbb{R})$.

$$
2) \text { On a : } \chi_{A} (\lambda) = (1 - \lambda + \mathrm{i} \sqrt {6}) (1 - \lambda - \mathrm{i} \sqrt {6}),
$$

donc A admet deux vp complexes distinctes.

Puisque $A$ est carrée d'ordre 2 et que $A$ admet deux vp distinctes, on conclut que $A$ est diagonalisable dans $\mathbf{M}_{2}(\mathbb{C})$.

© Dunod. Toute reproduction non autorisée est un délit

<!-- p. 6 -->
### Méthode

Pour étudier la diagonalisabilité d'une matrice carrée $A$

## L28 p. 17, lignes 849-1101
$$
X^{2} - 2 X \cos \theta + 1.
$$

Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

<!-- p. 18 -->
### III Diagonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions et premières propriétés

Définition 7

- L'endomorphisme $u$ est dit diagonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

Une telle base s'appelle une base de diagonalisation de u.

- La matrice $A$ est dite diagonalisable si elle est semblable à une matrice diagonale, c'est-à-dire s'il existe $D$ diagonale et $P$ inversible telles que $A = PDP^{-1}$.

Reformulation Autrement dit, u est diagonalisable si, et seulement s'il existe une base de E constituée de vecteurs propres de u.

Proposition 23

Soit A une matrice représentant un endomorphisme u.

Alors A est diagonalisable si, et seulement si, u est diagonalisable.

Démonstration. Supposons que $A$ soit la matrice de $u$ dans une certaine base $\mathcal{B}$ de $E$.

- Si $u$ est diagonalisable, il existe une base $\mathcal{B}'$ de $E$ dans laquelle la matrice $D$ de $u$ est diagonale et donc les matrices $A$ et $D$ sont semblables comme matrices d'un même endomorphisme.

- Supposons $A$ diagonalisable et prenons une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$. Considérons alors la base $\mathcal{B}'$ de $E$ telle que $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') = P$. Les formules de changement de base nous disent que la matrice de $u$ dans $\mathcal{B}'$ est $P^{-1}AP$, c'est-à-dire $D$. Donc $u$ est diagonalisable.

### Çorollaire 24

La matrice A est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est diagonalisable.

### Terminologie

- Diagonaliser un endomorphisme $u$ de $E$ signifie trouver une base de $E$ dans laquelle la matrice de $u$ est diagonale, c'est-à-dire une base de $E$ constituée de vecteurs propres pour $u$.

- Diagonaliser une matrice signifie diagonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$.

Ex. 23. Une matrice est diagonalisable si, et seulement si, sa transposée est diagonalisable. En effet, si A est diagonalisable, il existe P inversible et D diagonale telles que $A = PDP^{-1}$. Alors, les égalités $A^{T} = (P^{-1})^{T}D^{T}P^{T} = (P^{T})^{-1}D^{T}P^{T}$ montrent que $A^{T}$ est semblable à la matrice diagonale $D^{T} = D$, donc est également diagonalisable.

La réciproque s'obtient en appliquant ce qui précède à la matrice $A^{T}$.

<!-- p. 19 -->
Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ diagonalisable et $(E_{1}, \ldots, E_{n})$ une base de $K^{n}$ constituée de vecteurs propres de A associés aux valeurs propres $\lambda_{1}, \ldots, \lambda_{n}$. Si l'on pose P la matrice dont les colonnes sont $E_{1}, \ldots, E_{n}$, alors :

$$
A = P D P^{-1} \quad \text { o u } \quad D = \operatorname{Diag} \left(\lambda_{1}, \dots , \lambda_{n}\right).
$$

Ex. 24. Diagonalisons la matrice $A = \begin{pmatrix} 1 & 2 \\ -1 & 4 \end{pmatrix}$. Son polynôme caractéristique est :

$$
\chi_{A} = X^{2} - \operatorname{tr} (A) X + \det (A) = X^{2} - 5 X + 6 = (X - 2) (X - 3) \quad \text {donc} \quad \operatorname{Sp} (A) = \{2, 3 \}.
$$

- Comme les colonnes de $A - 2I_2 = \begin{pmatrix} -1 & 2 \\ -1 & 2 \end{pmatrix}$ vérifient la relation linéaire $2C_1 + C_2 = 0$, un vecteur propre associé à la valeur propre 2 est $U = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

- De même $A - 3I_2 = \begin{pmatrix} -2 & 2 \\ -1 & 1 \end{pmatrix}$, et $V = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est un vecteur propre associé à la valeur propre 3.

La famille $(U,V)$ est libre puisque ce sont des vecteurs propres associés à des valeurs propres différentes, donc $A = PDP^{-1}$, avec $D = \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right)$ et $P = \left( \begin{array}{cc} 2 & 1 \\ 1 & 1 \end{array} \right)$.

Proposition 25

Si $E$ est de dimension $n$ et si $u \in \mathcal{L}(E)$ possède $n$ valeurs propres distinctes, alors $u$ est diagonalisable et chaque sous-espace propre est de dimension 1.

De même, si $A \in \mathcal{M}_{n}(\mathbb{K})$ possède n valeurs propres distinctes, alors A est diagonalisable et chaque sous-espace propre est de dimension 1.

.Démonstration page 124.

Ex. 25. La matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 4 & 5\\ 0 & 0 & 6 \end{array} \right)$ est diagonalisable. En effet, son polynôme caractéris-

tique est $(X-1)(X-4)(X-6)$, donc A admet trois valeurs propres distinctes.

Attention Il ne s'agit bien que d'une condition suffisante pour que u soit diagonalisable. La proposition suivante donne une caractérisation qui peut être utile dans le cas où le nombre de valeurs propres est strictement inférieur à la dimension de E.

Proposition 26

Les propriétés suivantes sont équivalentes :

(i) l'endomorphisme $u$ est diagonalisable,

$(ii)\bigoplus_{\lambda \in \mathrm{Sp}(u)}E_{\lambda}(u) = E,$

(iii) $\sum_{\lambda \in \mathrm{Sp}(u)}\dim E_{\lambda}(u) = \dim E.$

-Démonstration page 124.

<!-- p. 20 -->
### Çorollaire 27

Il y a équivalence entre :

(i) la matrice A est diagonalisable,

(ii) $\bigoplus_{\lambda \in \mathrm{Sp}(A)}E_{\lambda}(A) = \mathbb{K}^{n},$

Exo 3.15

(iii) $\sum_{\lambda \in \mathrm{Sp}(A)}\dim E_{\lambda}(A) = n.$

Ex. 26. Un projecteur p de E est diagonalisable.

- Si $p = 0$ ou $p = \mathrm{Id}_E$, c'est immédiat.

- Sinon, on sait que $\operatorname{Sp}(p) = \{0,1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

Ex. 27. Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda \operatorname{Id}_E$.

De même, lorsque $A \in \mathcal{M}_{n}(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda I_{Id_{K^{n}}}$, c'est-à-dire si, et seulement si, $A = \lambda I_{n}$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

### Ex. 30. Considérons la matrice complexe $A = \left( \begin{array}{cccc}0 & 1 & 0 & 0\\ 1 & k & 1 & 1\\ 0 & 1 & 0 & 0\\ 0 & 1 & 0 & 0 \end{array} \right)$

Notons $u$ l'endomorphisme de $\mathbb{C}^{4}$ associé à la matrice $A$ dans la base canonique $(e_{1}, e_{2}, e_{3}, e_{4})$. Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_{2}, e_{0})$, où $e_{0} = e_{1} + ke_{2} + e_{3} + e_{4}$. Dans une base de $\mathbb{C}^{4}$ obtenue en complétant $(e_{2}, e_{0})$, l'endomorphisme $u$ a pour matrice :

$$
M = \left( \begin{array}{cc} 0 & 3 \\ 1 & k \end{array} \middle | \begin{array}{c} * \\ \hline 0 \end{array} \right),
$$

donc le polynôme caractéristique de $u$ est $X^{2}(X^{2}-kX-3)$.

<!-- p. 21 -->
### Chapitre 3. Réduction des endomorphismes

Le sous-espace propre associé à la valeur propre 0 est de dimension $4 - 2 = 2$ puisque $u$ est de rang 2.

- Si $k^2 + 12 \neq 0$, le trinôme $X^2 - kX - 3$ a deux racines $\lambda_1$ et $\lambda_2$ distinctes non nulles. Les sous-espaces propres associés étant de dimension supérieure ou égale à 1, la matrice $A$ est diagonalisable puisque la somme des dimensions des sous-espaces propres est supérieure ou égale à 4.

- Si $k^2 + 12 = 0$, i.e. si $k = \pm 2i\sqrt{3}$, le trinôme $X^2 - kX - 3$ a une seule racine $\lambda = \frac{k}{2}$. Le sous-espace propre est obtenu en résolvant :

$$
\left\{ \begin{array}{r c l} - \lambda x + y & = 0 \\ x + (k - \lambda) y + z + t = 0 \\ y - \lambda z & = 0 \\ y & -\lambda t = 0. \end{array} \right.
$$

Il est de dimension 1, engendré par $\left( \begin{array}{c}1\\ \lambda \\ 1\\ 1 \end{array} \right)$. La dimension de la somme des sous-espaces propres valant 3, la matrice $A$ n'est pas diagonalisable.

Remarque Si E est somme de sous-espaces vectoriels stables $E_{1},\ldots,E_{p}$ sur chacun desquels u induit une homothétie, alors u est diagonalisable.

En effet, en prenant dans chaque $E_{i}$ des vecteurs en constituant une base, on obtient une famille génératrice de E, constituée de vecteurs propres, de laquelle on peut extraire une base de E.

Ex. 31. Si $p$ est un projecteur de $E$, on sait que l'on a $E = E_0(p) \oplus E_1(p)$, avec $p_{E_0(p)} = 0$ et $p_{E_1(p)} = \mathrm{Id}_{E_1(p)}$, donc $p$ est diagonalisable.

De même, toute symétrie $s$ de $E$ est diagonalisable puisque $E = E_{1}(s) \oplus E_{-1}(s)$.

Ex. 32. Soit $f \in \mathcal{L}\big(\mathcal{M}_n(\mathbb{IK})\big)$ défini par $f(A) = A + \mathrm{tr}(A)I_n$.

- Considérons l'hyperplan $H$ noyau de la forme linéaire trace. On a immédiatement $f|_{H} = \mathrm{Id}_{H}$

- D'autre part, $f(I_n) = (n + 1)I_n$, donc la droite $D = \mathrm{Vect}(I_n)$ est stable par l'endomorphisme $f$ et $f|_D = (n + 1)\mathrm{Id}_D$.

Comme $\mathcal{M}_{n}(\mathbb{K}) = D + H$, l'endomorphisme $f$ est diagonalisable.

### 2 Utilisation du polynôme caractéristique

Les valeurs propres étant les racines du polynôme caractéristique, la proposition 25 de la page 110 se réécrit :

Proposition 28

Si le polynôme caractéristique de u (respectivement de A) est scindé à racines simples, alors u (respectivement A) est diagonalisable.

Terminologie Un polynôme scindé à racines simples est dit aussi simplement scindé.

<!-- p. 22 -->
Attention Il faut bien noter que le résultat précédent ne fournit qu'une condition suffisante pour que u soit diagonalisable comme le montre, par exemple, le cas d'une homothétie.

Le théorème qui suit donne une condition nécessaire et suffisante.

Théorème 29

Pour que $u$ soit diagonalisable, il faut et il suffit qu'il vérifie les deux conditions suivantes :

- son polynôme caractéristique $\chi_{u}$ est scindé sur $\mathbb{K}$ ;

- pour toute valeur propre de $u$, la dimension du sous-espace propre associé est égale à l'ordre de multiplicité de cette valeur propre, c'est-à-dire :

$$
\forall \lambda \in \operatorname{Sp} (u) \quad \dim E_{\lambda} (u) = m (\lambda).
$$

On a le même résultat pour une matrice $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 124

Principe de démonstration. On écrit $\chi_{u}=Q\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine

dans $\mathbb{K}$ et l'on utilise le fait que $\dim E_{\lambda}(u) \leqslant m(\lambda)$, pour tout $\lambda \in \mathrm{Sp}(u)$.

Remarque Si $\lambda$ est valeur propre simple, on a toujours $\dim E_{\lambda}(u) = m(\lambda)$ car :

$$
E_{\lambda} (u) \neq \{0 \} \quad \text { et } \quad \dim E_{\lambda} (u) \leqslant m (\lambda) = 1.
$$

Dans la caractérisation précédente, on peut donc se limiter aux sous-espaces propres associés à des valeurs propres multiples.

Point méthode Pour savoir si un endomorphisme u est diagonalisable, on peut calculer son polynôme caractéristique.

- S'il n'est pas scindé, alors $u$ n'est pas diagonalisable.

- Sinon, pour toute valeur propre multiple, on compare $\dim E_{\lambda}(u)$ et $m(\lambda)$ (par exemple en calculant le rang de $u - \lambda \mathrm{Id}_E$ ).

$\sqrt{\text{Ex. 33. Soit } A = \left( \begin{array}{ccc}1 & a & b\\ 0 & 1 & c\\ 0 & 0 & -1 \end{array} \right)\in \mathcal{M}_3(\mathbb{IK})$. Donnons une condition nécessaire et suffisante

portant sur $(a,b,c)\in \mathbb{K}^3$ pour que la matrice $A$ soit diagonalisable.

On a $\chi_{A}=(X-1)^{2}(X+1)$ ; ainsi $\chi_{A}$ est scindé, -1 est valeur propre simple et 1 est valeur propre double. La matrice A est diagonalisable si, et seulement si, $\dim E_{1}(A)=2$.

En appliquant le théorème du rang, cela équivaut à $\operatorname{rg}(A - I_3) = \dim(\mathbb{K}^3) - 2 = 1$.

Comme $A-I_{3}=\left(\begin{array}{ccc}0 & a & b \\ 0 & 0 & c \\ 0 & 0 & -2\end{array}\right)$, on a $\operatorname{rg}(A-I_{3})=1$ si, et seulement si, la deuxième colonne

est proportionnelle à la dernière, ce qui équivaut à a = 0.

<!-- p. 23 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

## L28 p. 23, lignes 1139-1169
Çorollaire 31

L'endomorphisme $u$ est diagonalisable si, et seulement si, son polynôme minimal est scindé à racines simples.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

<!-- p. 24 -->
Proposition 32

Soit $u \in \mathcal{L}(E)$ diagonalisable et F un sous-espace vectoriel de E stable par u. L'endomorphisme induit par u sur F est alors diagonalisable.

Démonstration. D'après le théorème 30, $u$ admet un polynôme annulateur $P$ scindé à racines simples. Il est clair que $P(u_{F}) = 0$, donc, d'après le même théorème, $u_{F}$ est diagonalisable.

Ex. 38. Retrouvons que si la matrice $M = \left( \begin{array}{cc} A & C \\ 0 & B \end{array} \right)$ de l'exemple 37 de la page ci-contre est diagonalisable, alors A et B sont diagonalisables.

- La matrice $A \in \mathcal{M}_{p}(\mathbb{IK})$ représente l'endomorphisme induit, sur le sous-espace vectoriel engendré par les $p$ premiers vecteurs de la base canonique, par l'endomorphisme canoniquement associé à $M$. Donc, par la proposition 32, elle est diagonalisable.

- Pour $B$, ce n'est pas aussi facile car elle n'est pas directement la matrice d'un endomorphisme induit. Mais on peut faire le même raisonnement que précédemment avec la transposée $M^T = \left( \begin{array}{cc} A^T & 0 \\ C^T & B^T \end{array} \right)$ pour montrer que $B^T$ est diagonalisable et utiliser le résultat de l'exemple 35 de la page ci-contre.

### IV Trigonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions

## L28 p. 28, lignes 1411-1451
Proposition 19 Soit p la dimension de F et $\mathcal{B} = (e_{1}, \ldots, e_{n})$ une base de E adaptée à F, c'est-à-dire telle que $\mathcal{B}_{\mathcal{F}} = (e_{1}, \ldots, e_{p})$ soit une base de F.

La matrice de u dans B est alors de la forme $\left(\begin{array}{cc}A & B \\ 0 & D\end{array}\right)$, où A est la matrice de $u_{F}$ dans la base $B_{F}$. Le polynôme caractéristique de u, égal à $\chi_{A}\chi_{D}$ (cf. exemple 15 de la page 102), est donc divisible par le polynôme caractéristique $\chi_{A}$ de $u_{F}$.

<!-- p. 33 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 25 Supposons que u possède n valeurs propres $\lambda_{1},\ldots,\lambda_{n}$ distinctes.

Pour chaque $i \in [1, n]$, il existe un vecteur propre $e_i$ associé à $\lambda_i$, et les vecteurs $e_1, \ldots, e_n$ sont linéairement indépendants puisque ce sont des vecteurs propres associés à des valeurs propres distinctes (cf. corollaire 4 de la page 95). Donc $(e_1, \ldots, e_n)$ est une base de $E$, puisque $\dim E = n$, constituée de vecteurs propres pour $u$, ce qui prouve que $u$ est diagonalisable.

D'autre part, les sous-espaces propres $E_{\lambda_1}(u), \ldots, E_{\lambda_n}(u)$ sont en somme directe, d'après la proposition 3 de la page 95, et chacun est de dimension au moins 1. On en déduit :

$$
n \leqslant \sum_{i = 1}^{n} \dim E_{\lambda_{i}} (u) \leqslant \dim E = n
$$

Donc les $E_{\lambda_{i}}(u)$ sont tous de dimension 1, ce qui prouve que les sous-espaces propres sont des droites (il n'y a pas d'autre valeur propre d'après le corollaire 6 de la page 96).

### Proposition 26

- Supposons (i). Puisqu'il existe une base de $E$ constituée de vecteurs propres de $u$, la somme directe $\bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ contient une base de $E$, ce qui implique (ii).

- La somme $\bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ étant directe d'après la proposition 3 de la page 95, on a :

$$
\dim \left(\bigoplus_{\lambda \in \operatorname{Sp} (u)} E_{\lambda} (u)\right) = \sum_{\lambda \in \operatorname{Sp} (u)} \dim E_{\lambda} (u).
$$

On en déduit que $(ii) \Rightarrow (iii)$.

- Supposons (iii). En concatenant des bases de chaque sous-espace propre de $u$, on obtient une famille libre de $E$, puisque les sous-espaces propres sont en somme directe (cf. proposition 3 de la page 95). Cette famille libre est constituée de $\dim E$ vecteurs de $E$. Il s'agit ainsi d'une base de $E$ constituée de vecteurs propres de $u$ ; cela prouve (i).

Théorème 29 Écrivons $\chi_{u}=Q\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine dans $\mathbb{K}$. On a :

$$
\sum_{\lambda \in \operatorname{Sp} (u)} \dim E_{\lambda} (u) \leqslant \sum_{\lambda \in \operatorname{Sp} (u)} m (\lambda) = \dim E - \deg Q.
$$

L'endomorphisme $u$ est diagonalisable si, et seulement si, $\sum_{\lambda \in \mathrm{Sp}(u)} \dim E_{\lambda}(u) = \dim E$ d'après la proposition 26 de la page 110, c'est-à-dire si, et seulement si, $\deg Q = 0$ et $\dim E_{\lambda}(u) = m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$, ce qui est la caractérisation annoncée.
