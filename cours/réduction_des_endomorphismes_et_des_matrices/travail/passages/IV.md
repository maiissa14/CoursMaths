# Dossier de la partie IV

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
  A. Définition et premières propriétés
    1. Polynôme caractéristique d'une matrice
    2. Polynôme caractéristique d'un endomorphisme
    3. Coefficients
    4. Matrices semblables, transposée et produit
  B. Polynôme caractéristique et valeurs propres
    1. Racines du polynôme caractéristique
    2. Existence et nombre de valeurs propres
  C. Calculs de polynômes caractéristiques
    1. Méthodes
    2. Matrices diagonales, triangulaires, par blocs
    3. Matrices compagnons
    4. Endomorphismes de petit rang
    5. Exemples numériques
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
| D11 | IV | multiplicité | dans la partie IV, multiplicité veut dire multiplicité comme racine de χ ; la définition pour une valeur propre vient en V.A.2 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L15:l144-289 | E est de dimension finie non nulle, K est R ou C |
| L18:l356-512 | E est de dimension finie n |
| L18:l616-1010 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |
| L24:l648-1374 | E est de dimension finie n |
| L28:l621-1347 | E est de dimension finie n |
| L25:l93-223 | E est de dimension finie n |
| L26:l112-224 | E est de dimension finie n |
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
| R135 | Polynôme caractéristique d'une matrice | définition | L18:l393-397,L19:l192-193,L20:l115-117,L21:l267-285,L23:l66-70,L24:l448-454,L26:l112-118,L28:l421-427 | IV.A.1 | mixte |
| R136 | Le déterminant de XI-A est un polynôme | propriété + preuve | L19:l195-199,L24:l440-446,L28:l413-419,L28:l1388-1394 | IV.A.1 | mixte |
| R137 | Unicité du polynôme caractéristique | remarque | L24:l456-458,L28:l429-431 | IV.A.1 | mixte |
| R138 | Notation det(XI-A) et fractions rationnelles | remarque | L19:l190,L24:l460,L28:l433 | IV.A.1 | mixte |
| R139 | Autre convention det(A-XI) et passage de l'une à l'autre | remarque | L21:l287-293,L24:l588,L28:l561 | IV.A.1 | mixte |
| R140 | Même polynôme caractéristique sur R et sur C | remarque | L24:l462,L28:l435 | IV.A.1 | mixte |
| R141 | Polynôme caractéristique d'un endomorphisme | définition | L18:l374-378,L18:l407,L19:l215-217,L20:l66-72,L22:l378-392,L22:l394-404,L23:l31-39,L24:l648-656,L25:l93-103,L26:l130,L28:l621-629 | IV.A.2 | mixte |
| R142 | Pas de polynôme caractéristique en dimension infinie | mise en garde | L24:l658,L28:l631 | IV.A.2 | mixte |
| R143 | Degré, trace et déterminant dans le polynôme caractéristique | théorème + preuve | L18:l399-405,L19:l242-248,L19:l250-266,L20:l66-72,L21:l426-434,L21:l460-478,L22:l451-471,L22:l474-510,L23:l29,L23:l41-47,L23:l72,L24:l474-484,L24:l486-492,L25:l125,L26:l124-126,L28:l447-457,L28:l459-465,L28:l1396-1410 | IV.A.3 | mixte, démonstration HP PT/PTSI (permutations) |
| R144 | Degré et terme constant par développement | preuve | L18:l409-417 | IV.A.3 | autre preuve de R143, à compléter : coefficient de X^{n-1} |
| R145 | Polynôme caractéristique en dimension 2 | propriété | L20:l74,L21:l436-442,L24:l497-499,L25:l125,L28:l470-472 | IV.A.3 | mixte |
| R146 | Autres coefficients et matrice de taille nulle | remarque | L24:l501-507,L28:l474-480 | IV.A.3 | mixte |
| R147 | Matrices semblables : même polynôme caractéristique | proposition + preuve | L18:l573-575,L18:l577-585,L19:l201-205,L19:l207-213,L20:l144,L21:l306-308,L21:l310-320,L23:l76-78,L24:l509-511,L24:l513-517,L25:l279,L26:l128,L28:l482-484,L28:l486-490 | IV.A.4 | mixte |
| R148 | Matrices semblables : mêmes valeurs propres, multiplicités, trace, déterminant | corollaire | L18:l588-591,L19:l377,L20:l144,L23:l76-78,L25:l279,L26:l128 | IV.A.4 | mixte |
| R149 | Même polynôme caractéristique sans être semblables | mise en garde | L20:l148 | IV.A.4 | garder L20, à compléter : contre-exemple I_2 et la matrice triangulaire de lignes (1,1) et (0,1) |
| R150 | Polynôme caractéristique de la transposée | propriété | L18:l593-597,L24:l464-470,L25:l263,L26:l132,L28:l437-443 | IV.A.4 | mixte |
| R151 | Spectre de la transposée | corollaire | L18:l599-602,L19:l235,L25:l263,L26:l132 | IV.A.4 | mixte |
| R152 | Polynômes caractéristiques de AB et BA | propriété | L24:l521-537,L28:l494-510 | IV.A.4 | mixte |
| R153 | Valeurs propres et racines du polynôme caractéristique | théorème + preuve | L18:l419-423,L18:l425-441,L19:l219-221,L20:l81-85,L21:l267-285,L22:l406-418,L22:l420-424,L23:l49,L24:l590-594,L24:l596-598,L24:l680-682,L24:l684-688,L25:l107-111,L26:l120-122,L28:l563-567,L28:l569-571,L28:l653-655,L28:l657-661 | IV.B.1 | mixte |
| R154 | Trouver les éléments propres en dimension finie | méthode | L23:l385-395 | IV.B.1 | garder L23 |
| R155 | Au plus n valeurs propres par le degré | corollaire | L18:l468,L21:l295-304,L22:l514-518,L23:l51,L23:l72,L24:l605,L24:l692-702,L28:l578,L28:l665-675 | IV.B.2 | mixte |
| R156 | Au moins une valeur propre sur C | théorème | L15:l171-175,L18:l443,L21:l295-304,L22:l520,L24:l639-643,L24:l692-702,L25:l113,L28:l612-616,L28:l665-675 | IV.B.2 | mixte, preuve par le polynôme caractéristique, à compléter : supposer E non nul |
| R157 | Sur C en dimension infinie, pas toujours de valeur propre | mise en garde | L24:l704,L28:l677 | IV.B.2 | mixte |
| R158 | Au moins une valeur propre réelle si n est impair | propriété | L18:l445,L24:l645,L24:l692-702,L28:l618,L28:l665-675 | IV.B.2 | mixte |
| R159 | Sous-espace stable de dimension 1 ou 2 d'une matrice réelle | exemple | L22:l522-535 | IV.B.2 | garder L22 |
| R160 | Calculer un polynôme caractéristique sous forme factorisée | méthode | L18:l383-391,L24:l611-615,L28:l584-588 | IV.C.1 | mixte |
| R161 | Polynôme caractéristique d'une matrice diagonale | exemple | L22:l429-437 | IV.C.2 | garder L22 |
| R162 | Polynôme caractéristique d'une matrice triangulaire | propriété + preuve | L18:l919-923,l984-990,L20:l142,L21:l393-409,L24:l560-562,L24:l607-609,L28:l533-535,L28:l580-582 | IV.C.2 | mixte |
| R163 | Polynôme caractéristique d'une matrice triangulaire par blocs | propriété | L24:l541-557,L28:l514-530 | IV.C.2 | mixte |
| R164 | Polynôme caractéristique d'une homothétie, d'un projecteur, d'une symétrie | propriété | L20:l163-173,L20:l175-185,L20:l187-195,L25:l105 | IV.C.2 | mixte |
| R165 | Polynôme caractéristique d'une matrice compagnon | théorème | L21:l480-498,L24:l564-586,L28:l537-559 | IV.C.3 | mixte |
| R166 | Matrice compagnon par récurrence | preuve | L21:l500-512 | IV.C.3 | autre preuve de R165 |
| R167 | Compagnon avec coefficients en dernière ligne | propriété | L25:l530-542 | IV.C.3 | garder L25 |
| R168 | Matrice de permutation circulaire | exemple | L21:l514-522 | IV.C.3 | garder L21 |
| R169 | Polynôme caractéristique d'un endomorphisme de rang 1 | propriété | L24:l660-675,L28:l633-648 | IV.C.4 | mixte |
| R170 | Rang au plus r et facteur X^{n-r} | propriété | L24:l768,L28:l741 | IV.C.4 | mixte |
| R171 | Matrice en équerre de rang 2 | exemple | L24:l770-790,L28:l743-763 | IV.C.4 | mixte |
| R172 | Endomorphisme f de R³, χ et valeurs propres | exemple | L18:l380,L18:l464,L18:l1304-1340,l1366-1373 | IV.C.5 | garder L18 |
| R173 | Endomorphisme g de R³, réel et complexe | exemple | L18:l380,L18:l464,L18:l1342-1364,l1375-1377 | IV.C.5 | garder L18 |
| R174 | Éléments propres d'un endomorphisme de R³ | exemple | L19:l223-231,L19:l338-340,L20:l126-132 | IV.C.5 | mixte, à compléter : le calcul de χ |
| R175 | Spectre d'une matrice 3x3 en factorisant | exemple | L24:l617-635,L28:l590-608 | IV.C.5 | mixte |
| R176 | Rotation du plan : polynôme caractéristique et spectre | exemple | L21:l379-391,L24:l92,L24:l867-881,L28:l65,L28:l840-854 | IV.C.5 | mixte, à compléter : cas θ multiple de π |
| R177 | Éléments propres de M donne TM | exemple | L23:l397-436 | IV.C.5 | garder L23 |

# Extraits des sources

## L15 p. 10, lignes 163-183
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

## L18 p. 9, lignes 366-453
Soit E un K-espace vectoriel et u un endomorphisme de E. Soit  $\lambda \in K$.

$\lambda$  valeur propre de u  $\Longleftrightarrow$ $\lambda id_{E} - u$  non injective

$\Longleftrightarrow$ $\lambda id_{E} - u$  non bijective car on est en dimension finie

$\Longleftrightarrow$ $\det(\lambda id_{E} - u) = 0$

Définition

Soit $u$ un endomorphisme d'un $K$ -espace vectoriel $E$ de dimension finie. On appelle polynôme caractéristique de $u$ et on note $\chi_u$, le polynôme suivant: $\chi_u(X) = \det(X.id_E - u)$.

La lettre $\chi$ se lit Khi

Exemple 1.4.1.: Soit $f: \mathbb{R}^{3} \to \mathbb{R}^{3}: (x; y; z) \mapsto (2x; x + 3y + z; 2x + 8y + z)$. Calculer le polynôme caractéristique de $f$. Exemple 1.4.2.: Soit $g: \mathbb{R}^{3} \to \mathbb{R}^{3}: (x; y; z) \mapsto (-y + z; x - z; z)$. Calculer le polynôme caractéristique de $g$.

<!-- p. 10 -->
Méthode

Pour calculer un polynôme caractéristique sous forme factorisée :

1. On cherche à remplacer un des coefficients par 0. Mais pas un coefficient avec X. On choisit donc deux coefficients d'une même ligne ou même colonne et on cherche à créer une combinaison linéaire de façon à annuler ce coefficient, de façon à ce que les deux coefficients qui restent et qui contiennent X soient proportionnels, de façon à factoriser la ligne ou la colonne par X - α (où α est un scalaire).

On commence par les coefficients 1, ou -1. C'est plus facile.

2. Dans la ligne ou la colonne où il y a un 0 et deux scalaires, on cherche à remplacer un des deux scalaires par 0 de façon à finir par un développement selon la ligne ou la colonne qui contient désormais deux 0.

Remarque : On note alors la fonction polynomiale associée, la fonction suivante :

$$
\chi_{u}: x \mapsto \det (x. i d_{E} - u).
$$

De façon générale, si E est de dimension n. Soit B une base de E et $A = (a_{i,j})_{1 \leq i, j \leq n}$ la matrice de u dans la base B.

$$
\text { Alors } \chi_{u} (X) = \det (X i d_{E} - u) = \det (X I_{n} - A) = \left| \begin{array}{ccc} X - a_{1, 1} & \dots & -a_{1, n} \\ \vdots & \ddots & \vdots \\ -a_{n, 1} & \dots & X - a_{n, n} \end{array} \right|.
$$

On admet que cette relation s'écrit sous la forme : $\chi_{u}(X)=X^{n}-\mathrm{Tr}(u)X^{n-1}+\ldots+(-1)^{n}\mathrm{det}(u)$.

Ainsi, le polynôme caractéristique de u est un polynôme de degré n de coefficient dominant 1, qui est indépendant de la base dans laquelle on effectue le calcul (en général, on choisit la base canonique).

Pour la constante, il suffit de substituer 0 à l'indéterminée $X$, pour trouver $\left|\begin{array}{ccc}-a_{1,1}&\cdots&-a_{1,n}\\ \vdots&\ddots&\vdots\\ -a_{n,1}&\cdots&-a_{n,n}\end{array}\right|=(-1)^{n}\left|\begin{array}{ccc}a_{1,1}&\cdots&a_{1,n}\\ \vdots&\ddots&\vdots\\ a_{n,1}&\cdots&a_{n,n}\end{array}\right|$.

Pour le degré, on effectue un développement selon $C_n$ en supposant que tout déterminant de taille $n-1$ de cette forme est un polynôme de degré $n-1$.

$$
\begin{array}{l} \text {On a} \chi_{u} (X) = \left| \begin{array}{ccc} X - a_{1, 1} & \dots & -a_{1, n} \\ \vdots & \ddots & \vdots \\ -a_{n, 1} & \dots & X - a_{n, n} \end{array} \right|_{[ n ]} \overset {\text {Dvt} C_{n}} {=} (X - a_{n, n}) \left| \begin{array}{ccc} X - a_{1, 1} & \dots & -a_{1, n - 1} \\ \vdots & \ddots & \vdots \\ -a_{n - 1, 1} & \dots & X - a_{n - 1, n - 1} \end{array} \right|_{[ n - 1 ]} + \sum_{i = 1}^{n - 1} (-1)^{i + n} a_{i, n} \Delta_{i, n}. \\ \text {Avec} \Delta_{i, n} = \left| \begin{array}{ccccccc} X - a_{1, 1} & & & -a_{1, i} & & & -a_{1, n - 1} \\ & \ddots & & & & & \\ & & X - a_{i - 1, i - 1} & -a_{i - 1, i} & -a_{i - 1, i + 1} & & -a_{i - 1, n - 1} \\ & & -a_{i + 1, i - 1} & -a_{i + 1, i} & X - a_{i + 1, i + 1} & & -a_{i + 1, n - 1} \\ & & & & & \ddots & X - a_{n - 1, n - 1} \\ -a_{n, 1} & & & -a_{n, i} & & & -a_{n, n - 1} \end{array} \right|_{[ n - 1 ]}. \end{array}
$$

En effectuant un développement selon la colonne $i$, on obtient une combinaison linéaire de déterminants de taille $n-2$, qui sont des polynômes de degrés $\leq n-2$.

Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$.

Les valeurs propres de $u$ sont les racines du polynôme caractéristique de $u$.

Démonstration

Soit $E$ un $\pmb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$.

λ valeur propre de u

$$
\langle \Longrightarrow \dots \det (\lambda i d_{E} - u) = 0
$$

$$
\Longleftrightarrow \widetilde {\chi}_{u} (\lambda) = 0
$$

$\Longleftrightarrow \lambda_{\text{racine de}} \chi_u.$

$\Longleftrightarrow \lambda$ racine de $\chi_u$

Remarque : • Tout endomorphisme de $C^{n}$ admet au moins une valeur propre complexe.

- Tout endomorphisme de $\mathbb{R}^n$, avec $n$ impair, admet au moins une valeur propre réelle.

Définition

Soit $u$ un endomorphisme d'un $K$ -espace vectoriel $E$ de dimension finie.

Soit $\lambda \in K$ une valeur propre de $u$.

On appelle ordre de multiplicité de la valeur propre $\lambda$ l'ordre de multiplicité

## L18 p. 10, lignes 456-476
<!-- p. 11 -->
Remarque : Une autre façon de définir l'ordre de multiplicité est la suivante :

$$
m_{\lambda} (u) = \max \left\{k \in [ [ 1;, n ] ] / (X - \lambda)^{k} \text { divise } \chi_{u} (X) \right\}.
$$

Exemple 1.4.3.: En reprenant les exemples 1.4.1. et 1.4.2., déterminer les valeurs propres de $f$, puis de $g$ ainsi que leur ordre de multiplicité.

Exemple 1.4.4.: Soit $A = \begin{pmatrix} 3 & 2 & -2 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ et $u$ l'endomorphisme canoniquement associé à $A$. Déterminer les valeurs propres de $u$ et leur ordre de multiplicité.

Remarque : • Puisqu'un polynôme de degré n admet au maximum n racines réelles (et exactement n racines complexes comptées avec leur ordre de multiplicité), alors un endomorphisme d'un K-espace vectoriel de dimension n admet au maximum n valeurs propres deux à deux distinctes.

- Si le polynôme caractéristique $\chi_u$ est scindé sur $K$, et admet $p$ racines distinctes $\lambda_i$, d'ordre de multiplicité $m_{\lambda_i}$ pour $i \in [[1; p]]$.

$$
\text { Alors } \chi_{u} (X) = \prod_{i = 1}^{p} (X - \lambda_{i})^{m_{\lambda_{i}} (u)}.
$$

Rappels : • On dit qu'un polynôme P de K[X] est scindé sur K lorsqu'il existe $\lambda \in K$ et $(a_{1} ; \ldots ; a_{n}) \in K^{n}$ (non nécessairement distincts !), tels que $P = \lambda \prod_{i=1}^{n}(X - a_{i})$.

## L18 p. 12, lignes 565-610
(i) $\lambda$ est une valeur propre de $A$.

(ii) $\lambda$ est une racine du polynôme caractéristique de $A$.

(iii) $\lambda$ est une valeur propre de $u$, l'endomorphisme de $K^n$ canoniquement associé à $A$.

(iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $K$-espace vectoriel de dimension fini $n$ dont la matrice dans une base est $A$.

Propriété

Deux matrices semblables ont le même polynôme caractéristique.

### Démonstration

Soit $A$ et $B$ deux matrices semblables de $\mathcal{M}_{n}(\boldsymbol{K})$.

Alors il existe une matrice P invertible telle que : $A = P^{-1}BP$

$$
\begin{array}{r l} \text {done} & \chi_{A} (X) = \det (X I_{n} - A) = \det (X P^{-1} I_{n} P - P^{-1} B P) \\ & = \det (P^{-1} (X I_{n} - B) P) \\ & = \det (P^{-1}) \times \det (X I_{n} - B) \times \det (P) = \det (X I_{n} - B) = \chi_{B} (X) \\ & = \frac {1}{\det (P)} \end{array}
$$

<!-- p. 13 -->
```txt
Conséquence immédiate
Deux matrices semblables ont les mêmes valeurs propres avec les mêmes ordres de multiplicité.
```

Propriété (admise)

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$.

Alors le polynôme caractéristique de A est égal au polynôme caractéristique de sa transposée  $A^{T}$.

```txt
Conséquence immédiate
Une matrice et sa transposée ont le même spectre.
```

Propriete

Soit E un K-espace vectoriel de dimension finie n, B une base de E et u un endomorphisme de E. On note  $A = \text{Mat}_{\mathfrak{B}}(u)$.

Les propositions suivantes sont équivalentes :

(i) x est un vecteur propre de u.

## L18 p. 16, lignes 911-931
```txt
Théorème : Caractérisation par le polynôme caractéristique (admis)
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
u est trigonalisable si et seulement si le polynôme caractéristique est scindé sur K.
```

<!-- p. 17 -->
Démonstration

En effet, $\det(XI_n-T)=\prod_{i=1}^n(X-t_{i,i})$ où les $t_{i,i}$ sont les coefficients de la diagonale de $T$.

Conséquence : Toute matrice de $\mathcal M_n(\mathbb C)$ est trigonalisable.

Exemple 3.2.1. : Montrer que $A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ est trigonalisable, mais pas diagonalisable. Puis trigonaliser $A$.

Propriété

Soit A une matrice diagonalisable. de  $Mp(K)$

## L18 p. 17, lignes 976-998
On dit que $A$ est trigonalisable si $A$ est semblable à une matrice triangulaire.

Autrement dit, s'il existe $P \in \mathrm{GL}_n(\mathbf{K})$ et $T$ triangulaire, telles que $A = PTP^{-1}$.

Remarque : Une autre définition équivalente est de dire que A est trigonalisable si l'endomorphisme canoniquement associé à A est lui-même trigonalisable.

Remarque : Si T est triangulaire, alors les coefficients diagonaux sont nécessairement les valeurs propres de T, avec leur multiplicité.

$$
I_{n} - T) = \prod_{i = 1}^{n} (X - t_{i, i})
$$

$$
t_{i, i}
$$

Théorème : Caractérisation par le polynôme caractéristique (admis)

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$.

A est trigonalisable si et seulement si le polynôme caractéristique est scindé sur K.

$$

## L18 p. 20, lignes 1296-1385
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
\text { Base canonique de } \mathbb {R}^{3}: B_{0} = (e_{1}, e_{2}, e_{3})
$$

$$
\text { Notons } M = \operatorname{Mat}_{B_{0}} (f) = \left( \begin{array}{l l l} 2 & 0 & 0 \\ 1 & 3 & 1 \\ 2 & 8 & 1 \end{array} \right)
$$

$$
\text { polynôme caractéristique de } u:
$$

$$
\text { or } \quad X |_{3} - M = \left( \begin{array}{l l l} x - 2 & 0 & 0 \\ -1 & x - 3 & -1 \\ -2 & -8 & x - 1 \end{array} \right)
$$

$$
\chi_{f} (x) = \det (X_{i d_{E}} - f) = \det (X I_{3} - M)
$$

$$
\text { donc } \det (X I_{3} - M) = (x - 2) \left| \begin{array}{l l} x - 3 & -1 \\ -8 & x - 1 \end{array} \right| = (x - 2) [ (x - 1) (x - 3) - 8 ] = (x - 2) [ x^{2} - 4 x - 5 ]
$$

$$
\text { donc } \chi_{\mu} (x) = (x - 2) (x - 5) (x + 1)
$$

$$
= (x - 2) (x - 5) (x + 1)
$$

$$
g: \mathbb {R}^{3} \rightarrow \mathbb {R}^{3} (x; y; z) \mapsto (-y + 2; x - z; z) \quad S_{\mathrm{at}} H = H a t_{B O} (g) = \left(\begin{array}{l l l}0& -1&1\\1&0& -1\\0&0&1\end{array}\right)
$$

$$
X I_{3} - M = \left( \begin{array}{ccc} x & 1 & -1 \\ -1 & x & 1 \\ 0 & 0 & x - 1 \end{array} \right)
$$

$$
\text { donc } \det (X I_{3} - M) = (X - 1) \left| \begin{array}{l l} X & 1 \\ -1 & X \end{array} \right| = (X - 1) [ X^{2} + 1 ]
$$

$$
= (X - 1) (X + i) (X - i)
$$

$$
\text { danc } x_{\mu} (x) = (x - 1) (x + i) (x - i)
$$

$$
\text { le degré du polynôme caractéristique } \rightarrow \text { taille de la matrice }
$$

<!-- p. 22 -->
$$
1) \quad X_{f} (x) = (x - 2) (x - 5) (x + 1) \quad \text { donc } \quad S_{p} (f) = \{-1; 2; 5 \} \quad 3 \text { racines simples }
$$

$$
\text { notations: } m_{-1} (f) = 1 \quad m_{2} (f) = 1 \quad m_{5} (f) = 1
$$

$$
\begin{array}{r l} {2)} & {\chi_{g} (x) = (x - 1) (x^{2} + 1) \qquad \mathrm{danc} S_{p} (g) = \left\{1 \right\} \quad \mathrm{dansIR} \quad 1 \mathrm{estracinesimple}} \\ & {\qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad = \left\{1; i; - i \right\} \mathrm{dansC}} \end{array}
$$

$$
A = \left( \begin{array}{l l l} 3 & 2 & -2 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{array} \right)
$$

$u$ endomorphisme canoniquement associé à $A$

Rappel : $u:\mathbb R^3\to\mathbb R^3$

## L19 p. 4, lignes 182-274
On suppose désormais E de dimension finie. Les notions de rang et déterminant pourront donc être employées.

$$
\begin{array}{r c l} \lambda \text {valeur propre de} u & \Longleftrightarrow & \exists x \neq 0_{E}, u (x) = \lambda x \\ & \Longleftrightarrow & \operatorname{Ker} (u - \lambda \mathrm{id}_{E}) \neq \{0_{E} \} \\ & \Longleftrightarrow & u - \lambda \mathrm{id}_{E} \text {non injective} \\ & \Longleftrightarrow & u - \lambda \mathrm{id}_{E} \text {non bijective (dimension finie)} \\ & \Longleftrightarrow & \det (u - \lambda \mathrm{id}_{E}) = 0 \quad \Longleftrightarrow \quad \det (\lambda \mathrm{id}_{E} - u) = 0 \end{array}
$$

La détermination de l'ensemble des valeurs propres d'un endomorphisme en dimension finie peut donc « en théorie » se ramener à un simple calcul de déterminant et à une recherche de racines d'un certain polynôme.

Commençons par définir le polynôme caractéristique d'une matrice. La définition donnée nous oblige à travailler avec des matrices à coefficients dans le corps des fractions $\mathbb{K}(X)$. La théorie du déterminant exposée sur le corps $\mathbb{K}$ reste valable dans $\mathbb{K}(X)$.

- Théorème / Définition 6.8 : Polynôme caractéristique d'une matrice
Soit $M \in \mathcal{M}_n(\mathbb{K})$. On appelle polynôme caractéristique de $M$ et on note généralement $\chi_M$ le polynôme $\chi_M = \det(XI_n - M)$.

### Démonstration

$$
\chi_{M} = \det (X I_{n} - M) = \left| \begin{array}{cccc} X - m_{1, 1} & -m_{1, 2} & \dots & -m_{1, n} \\ -m_{2, 1} & X - m_{2, 2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & -m_{n - 1, n} \\ -m_{n, 1} & \dots & m_{n, n - 1} & X - m_{n, n} \end{array} \right| = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} (X \delta_{\sigma (i), i} - m_{\sigma (i), i}) \in \mathbb {K} [ X ].
$$

Le polynôme caractéristique est un invariant de similitude.

Proposition 6.9

Soient $A, B \in \mathcal{M}_n(\mathbb{K})$. Si $A$ et $B$ sont semblables, alors $\chi_A = \chi_B$.

### Démonstration

Soient $A, B \in \mathcal{M}_n(\mathbb{K})$ et $P \in \mathrm{GL}_n(\mathbb{K})$ telles que $B = P^{-1}AP$. Alors,

$$
\chi_{B} = \det (X I_{n} - B) = \det (X I_{n} - P^{-1} A P) = \det (P^{-1}) \det (X I_{n} - A) \det (P) = \chi_{A}
$$

Définition 6.10 : Polynôme caractéristique d'un endomorphisme

Soit $u \in \mathcal{L}(E)$, où $E$ est un $\mathbb{K}$ -espace vectoriel de dimension finie. On appelle polynôme caractéristique de $u$ et on note généralement $\chi_u$ le polynôme caractéristique de toute matrice représentative.

### Théorème 6.11

Soit $u \in \mathcal{L}(E)$. $\lambda$ est valeur propre de u si et seulement si $\lambda$ est racine de $\chi_{u}$.

### Exemple

Soit $u$ définie sur $\mathbb{R}^{3}$ par $u(x,y,z)=(2y-z,3x-2y,-2x+2y+z)$. Déterminons ses éléments propres.

En notant M la matrice de u dans la base canonique, il vient $M = \begin{bmatrix} 0 & 2 & -1 \\ 3 & -2 & 0 \\ -2 & 2 & 1 \end{bmatrix}$.

Après quelques calculs, $\operatorname{Sp}(M)=\{1,2,-4\}$ puis $E_{1}=\operatorname{Vect}((1,1,1))$, $E_{2}=\operatorname{Vect}((4,3,-2))$ et $E_{-4}=\operatorname{Vect}((2,-3,2))$.

Notons que l'on obtient par concatenation une base de $\mathbb{R}^{3}$. Quelle est la matrice de $u$ dans cette base?

Remarquons que $0 \in \text{Sp}(M)$ si et seulement si $\det(M) = 0$, c'est-à-dire si et seulement si M n'est pas inversible.

Notons aussi que par invariance du déterminant par transposition, pour tout $M \in \mathcal{M}_n(\mathbb{K})$, $\mathrm{Sp}(M) = \mathrm{Sp}(M^\top)$.

<!-- p. 5 -->
### Exercice 2

Soient $M \in \mathcal{M}_n(\mathbb{C})$ et $\alpha \in \mathbb{C}$ tels que pour tout $j \in [[1, n]]$, $\sum_{i=1}^{n} m_{i,j} = \alpha$. Montrer que $\alpha \in \mathrm{Sp}(M)$.

Théorème 6.12 : Propriétés du polynôme caractéristique

Soit $M \in \mathcal{M}_n(\mathbb{K})$. Le polynôme $\chi_M = \det(XI_n - M)$ est de degré $n$ et unitaire. De plus,

$$
\chi_{M} = X^{n} - \operatorname{Tr} (M) X^{n - 1} + \dots + (-1)^{n} \det (M)
$$

### Démonstration

Rappelons que,

$$
\chi_{u} = \det (X I_{n} - M) = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} (X \delta_{\sigma (i), i} - m_{\sigma (i), i})
$$

où l'on a noté $\delta_{i,j}$ le symbole de Kronecker.

- Comme annoncé, $\chi_{u}$ est bien un polynôme, de degré au plus $n$.

- Mais à y regarder de plus près, le seul terme de degré $n$ apparaît dans la somme lorsque pour tout $i$ compris entre 1 et $n$, $\sigma(i) = i$, c'est-à-dire lorsque $\sigma = \text{id}$. Comme $\varepsilon(\text{id}) = 1$, le terme correspondant dans la somme est $\prod_{i=1}^{n}(X - m_{i,i})$. $\chi_u$ est donc de degré $n$ et unitaire.

- Aucun terme de la forme $\prod_{i=1}^{n}(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$ ne peut être de degré $n-1$. Il faudrait pour cela que la permutation $\sigma$ fixe exactement $n-1$ valeurs, sans fixer la dernière. La seule contribution de degré $n-1$ provient donc du développement du terme $\prod_{i=1}^{n}(X-m_{i,i})=X^{n}-(m_{1,1}+m_{2,2}+\cdots+m_{n,n})X^{n-1}+\cdots$. On retrouve bien l'opposé de la trace de $M$.

- Le terme constant s'obtient en calculant $\chi_u(0) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^{n} (-m_{\sigma(i),i}) = (-1)^n \det(M)$.

Quel est le nombre de racines de $\chi_{u}$ donc de valeurs propres de $u$ ?

Proposition 6.13

- Si $E$ est un $\mathbb{C}$ -e.v. de dimension $n$ alors $u \in \mathcal{L}(E)$ admet exactement $n$ valeurs propres, comptées avec leur ordre de multiplicité.

- Lorsque $E$ est un $\mathbb{R}$ -e.v. de dimension $n$, $u \in \mathcal{L}(E)$ en admet au plus $n$.

## L19 p. 6, lignes 330-348
- De plus, $E_{\lambda}(u)$ est stable par $u$. L'endomorphisme induit par $u$ a pour matrice $\lambda I_p$, dans n'importe quelle base. Son polynôme caractéristique est $(X - \lambda)^p$.
En vertu du lemme précédent, $(X - \lambda)^p$ divise $\chi_u$, ce qui nous assure que $p \leqslant m(\lambda)$.

Corollaire 6.18

Si $\lambda$ est racine simple, alors $\operatorname{Ker}(u-\lambda\operatorname{id}_{E})$ est de dimension 1.

### Exemple

$\operatorname{Si} M = \begin{bmatrix} 0 & 2 & -1 \\ 3 & -2 & 0 \\ -2 & 2 & 1 \end{bmatrix}, \operatorname{Sp}(M) = \{1, 2, -4\}$. Les sous-espaces propres de $M$ sont donc des droites vectorielles.

Exercice 3

Soit $A\in \mathcal{M}_n(\mathbb{K})$

(i) Comparer les polynômes caractéristiques de $A$ et $2A$. Que dire si $A$ et $2A$ sont semblables?

(ii) On suppose que $A \in \mathrm{GL}_n(\mathbb{K})$. Comparer les polynômes caractéristiques de $A$ et $A^{-1}$, de $A$ et $\operatorname{Com}(A)$.

## L19 p. 7, lignes 369-385
### Exemples

| id $_{E}$ est diagonalisable; un projecteur est diagonalisable.

Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

Définition 6.20 : Diagonalisabilité d'une matrice — Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

Rappel : Deux matrices semblables ont même trace, même déterminant et même polynôme caractéristique donc mêmes valeurs propres.

Attention, une matrice (ou un endomorphisme) n'est pas toujours diagonalisable! De plus, l'ensemble des matrices (ou des endomorphismes) diagonalisables n'est pas stable par addition, ni par composition.

### Exemple

Soit $M=\begin{bmatrix}0&1\\ 0&0\end{bmatrix}$. Clairement, $\mathrm{Sp}(M)=\{0\}$. Si M était diagonalisable, $M=P\times\begin{bmatrix}0&0\\ 0&0\end{bmatrix}\times P^{-1}=\begin{bmatrix}0&0\\ 0&0\end{bmatrix}$. Absurde!

Remarquons par ailleurs que $E_{0}(M)=\operatorname{Vect}\left(\begin{bmatrix}1\\ 0\end{bmatrix}\right)$.

## L20 p. 2, lignes 58-93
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

Remarque : $\lambda \in \mathrm{Sp}(f)$ est de multiplicité $m_{\lambda}$ ssi $\chi_f(X) = (X - \lambda)^{m_\lambda}Q(X)$, $Q \in \mathbb{K}[X]$ et $Q(\lambda) \neq 0$.

Si $\mathbb{K} = \mathbb{C}$, $f$ possède exactement $n = \dim(E)$ valeurs propres (complexes) comptées avec multiplicité :

$$

## L20 p. 3, lignes 107-203
1. $\lambda \in \mathbb{K}$ est une valeur propre de $A$ ssi il existe $X \in \mathbb{K}^n$ non nul tel que $AX = \lambda X$.

Dans ce cas, on dit que $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$.

2. Le spectre de $A$ est l'ensemble des valeurs propres de $A$ dans $\mathbb{K}$, noté $Sp(A)$.

Le sous-espace propre de $A$ associé à $\lambda \in Sp(A)$ est le s.e.v. $E_{\lambda}(A) = Ker(\lambda I_n - A)$.

3. Le polynôme caractéristique de $A$ est le polynôme $\chi_A(X) = \det(XI_n - A) \in \mathbb{K}[X]$.

La multiplicité de $\lambda \in Sp(A)$ est sa multiplicité comme racine de $\chi_A(X)$.

Remarque : Les éléments propres et le polynôme caractéristique de A sont ceux de l'endomorphisme f de $K^{n}$ canoniquement associé à A. Ils vérifient les résultats précédents et, si $\lambda \in \mathrm{Sp}(A)$, par le théorème du rang, on a :

$$
\boxed {\dim (E_{\lambda} (A)) = n - \operatorname{rg} (\lambda I_{n} - A)}.
$$

<!-- p. 4 -->
Exercice 4. Soit f l'endomorphisme de $\mathbb{R}^3$ défini par $f(x,y,z) = (2y - z,3x - 2y,-2x + 2y + z)$.

1. Déterminer ses éléments propres (valeurs propres, sous-espaces propres).

2. En déduire une base $\mathcal{B}$ de $\mathbb{R}^3$ formée de vecteurs propres de $f$. Donner $D = \text{Mat}_{\mathcal{B}}(f)$.

3. Expliciter $u_{n}, v_{n}, w_{n}$ vérifiant $(u_{0}, v_{0}, w_{0}) = (1, 0, 0)$ et $(u_{n+1}, v_{n+1}, w_{n+1}) = f(u_{n}, v_{n}, w_{n})$.

### Application : (quelques cas particuliers, à savoir)

$$
1. 0 \in \operatorname{Sp} (A) \Longleftrightarrow \det (A) = 0 \Longleftrightarrow \dim (\operatorname{Ker} (A)) \geq 1 \Longleftrightarrow \operatorname{rg} (A) \leq n - 1.
$$

2. Si la somme des coefficients de chaque ligne est égale à $\lambda$ alors $\lambda \in \mathrm{Sp}(A)$ et $\left( \begin{array}{c}1\\ \vdots \\ 1 \end{array} \right)\in E_{\lambda}(A)$.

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

## L21 p. 5, lignes 259-328
λ est une valeur propre de A $\Longleftrightarrow$ $\det(A-\lambda I_{n})=0$.

Rappel : $I_{n}$ est la matrice identité de taille $n \times n$ ; quel que soit le vecteur $X \in K^{n}$, $I_{n} \cdot X = X$.

Démonstration.

$\lambda$ est une valeur propre de $A$ $\iff \exists X\in \mathbb{K}^n\setminus \{0\}$ $AX = \lambda X$ $\iff \exists X\in \mathbb{K}^n\setminus \{0\}$ $(A - \lambda I_n)X = 0$ $\iff \operatorname {Ker}(A - \lambda I_n)\neq \{0\}$ $\iff A - \lambda I_{n}$ n'est pas injective $\iff A - \lambda I_{n}$ n'est pas invertible $\iff \det (A - \lambda I_n) = 0.$

### 2.2. Polynôme caractéristique

Nous transformons la caractérisation précédente en un outil pratique :

Définition 2.

Soit $A \in M_{n}(\mathbb{K})$. Le polynôme caractéristique de $A$ est

$$
\chi_{A} (X) = \det (A - X I_{n}).
$$

La proposition 1 devient alors :

$\lambda$ valeur propre de $A$

$$
\Longleftrightarrow \chi_{A} (\lambda) = 0
$$

Remarque.

- La matrice $A - XI_{n}$ est à coefficients dans $\mathbb{K}[X]$, donc son déterminant $\chi_A(X)$ appartient à $\mathbb{K}[X]$.

- On notera aussi souvent $\chi_A(\lambda) = \det(A - \lambda I_n)$ comme un polynôme en $\lambda$, plutôt que $\chi_A(X)$.

- Pour tout $\lambda \in \mathbb{K}$, $\det(\lambda I_n - A) = (-1)^n \chi_A(\lambda)$.

La matrice A étant de taille $n \times n$, alors le polynôme caractéristique de A est un polynôme de degré n. Cela conduit aux propriétés suivantes :

Corollaire 1.

- Soit $A \in M_n(\mathbb{K})$. Alors A admet au plus $n$ valeurs propres.

- Si le corps $\mathbb{K} = \mathbb{C}$, alors toute matrice $A \in M_n(\mathbb{C})$ admet au moins une valeur propre.

<!-- p. 6 -->
En effet, nous savons qu'un polynôme de degré n a au plus n racines. Et sur C un polynôme non constant admet toujours au moins une racine.

### Proposition 2.

Deux matrices semblables ont le même polynôme caractéristique. Autrement dit, si $B = P^{-1}AP$ alors $\chi_{A}(X) = \chi_{B}(X)$.

Démonstration. On écrit

$$
B - X I_{n} = P^{-1} A P - X (P^{-1} I_{n} P) = P^{-1} (A - X I_{n}) P.
$$

Mais on sait que le déterminant vérifie $\det(MN)=\det(M)\cdot\det(N)$ pour toutes matrices M et N et $\det(M^{-1})=\frac{1}{\det(M)}$ pour une matrice M inversible. Donc

$$
\chi_{B} (X) = \det (B - X I_{n}) = \frac {1}{\det (P)} \cdot \det (A - X I_{n}) \cdot \det (P) = \det (A - X I_{n}) = \chi_{A} (X).
$$

### 2.3. Exemples

Reprenons les exemples du début de ce chapitre et traitons-les en utilisant le polynôme caractéristique. Exemple 6.

$$
A = \left( \begin{array}{ccc} 1 & 3 & 3 \\ -2 & 11 & -2 \\ 8 & -7 & 6 \end{array} \right)
$$

## L21 p. 7, lignes 371-450
$$

où $j = -\frac{1}{2} + i \frac{\sqrt{3}}{2}$. Bilan :

- sur $\mathbb{K} = \mathbb{R}$, la matrice $A$ n'a aucune valeur propre,

- sur $\mathbb{K} = \mathbb{C}$, la matrice $A$ a deux valeurs propres : $j$ et $\bar{j}$.

Exemple 9.

$$
A = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)
$$

Alors :

$$
\chi_{A} (X) = \left| \begin{array}{cc} \cos \theta - X & -\sin \theta \\ \sin \theta & \cos \theta - X \end{array} \right| = X^{2} - 2 \cos (\theta) X + 1 = (X - e^{\mathrm{i} \theta}) (X - e^{-\mathrm{i} \theta}).
$$

Sur $\mathbb{C}$, les valeurs propres sont $e^{-\mathrm{i}\theta}$ et $e^{\mathrm{i}\theta}$.

Exemple 10 (Cas des matrices triangulaires).

Soit A une matrice triangulaire supérieure

$$
A = \left( \begin{array}{cccccc} a_{11} & a_{12} & \dots & \dots & \dots & a_{1 n} \\ 0 & a_{22} & \dots & \dots & \dots & a_{2 n} \\ \vdots & \ddots & \ddots & & & \vdots \\ \vdots & & \ddots & \ddots & & \vdots \\ \vdots & & & \ddots & \ddots & \vdots \\ 0 & \dots & \dots & \dots & 0 & a_{n n} \end{array} \right).
$$

Alors

$$
\chi_{A} (X) = \left| \begin{array}{cccccc} a_{11} - X & a_{12} & \dots & \dots & \dots & a_{1 n} \\ 0 & a_{22} - X & \dots & \dots & \dots & a_{2 n} \\ \vdots & \ddots & \ddots & & & \vdots \\ \vdots & & \ddots & \ddots & & \vdots \\ \vdots & & & \ddots & \ddots & \vdots \\ 0 & \dots & \dots & \dots & 0 & a_{n n} - X \end{array} \right| = \prod_{i = 1}^{n} (a_{i i} - X) = (-1)^{n} \prod_{i = 1}^{n} (X - a_{i i}).
$$

Le calcul de ce déterminant se fait d'abord en développant la première colonne, puis par récurrence. L'ensemble des valeurs propres est donc $\{a_{ii} \mid 1 \leqslant i \leqslant n\}$. On retient :

Les valeurs propres d'une matrice triangulaire sont exactement ses éléments diagonaux.

### 2.4. Coefficients du polynôme caractéristique

La somme et le produit des valeurs propres peuvent se calculer facilement à partir de la matrice.

Proposition 3.

Si une matrice $A \in M_n(\mathbb{K})$ admet $n$ valeurs propres alors :

La somme des valeurs propres vaut trA.

<!-- p. 8 -->
### Le produit des valeurs propres vaut detA.

Rappel : la trace de A, trA, est la somme des coefficients diagonaux de A.

Cette proposition est évidente pour une matrice diagonale. Elle se démontre aussi facilement si la matrice est diagonalisable. Nous allons ici déduire cette proposition d'un résultat plus général sur les coefficients du polynôme caractéristique.

Proposition 4.

Soit $A \in M_n(\mathbb{K})$. Soit $\chi_A(X)$ son polynôme caractéristique. C'est un polynôme de degré $n$ qui vérifie :

$$
\chi_{A} (X) = (-1)^{n} X^{n} + (-1)^{n - 1} (\operatorname{tr} A) X^{n - 1} + \dots + \det A.
$$

Exemple 11.

Voici le cas n = 2. Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. On a

$$
\chi_{A} (X) = \left| \begin{array}{cc} a - X & b \\ c & d - X \end{array} \right| = (a - X) (d - X) - b c = X^{2} - \underbrace {(a + d)}_{\operatorname{tr} A} X + \underbrace {a d - b c}_{\det A}.
$$

Exemple 12.

Si $\lambda_{1},\lambda_{2},\ldots ,\lambda_{n}\in \mathbb{K}$ sont les valeurs propres de $A$, alors le polynôme caractéristique s'écrit aussi

$$
\chi_{A} (X) = (-1)^{n} (X - \lambda_{1}) (X - \lambda_{2}) \dots (X - \lambda_{n}).
$$

## L21 p. 8, lignes 452-530
En développant cette expression, on trouve

$$
\chi_{A} (X) = (-1)^{n} \Bigl (X^{n} - (\lambda_{1} + \dots + \lambda_{n}) X^{n - 1} + \dots + (-1)^{n} (\lambda_{1} \cdot \lambda_{2} \dots \lambda_{n}) \Bigr).
$$

En identifiant ce polynôme avec l'expression de la proposition 4, on obtient la proposition 3.

Voici les grandes lignes de la preuve de la proposition 4 (on reviendra sur cette preuve dans le chapitre suivant « Diagonalisation »).

Démonstration. Si $A = (a_{ij})_{1 \leqslant i, j \leqslant n}$, on a

$$
\chi_{A} (X) = \left| \begin{array}{cccc} a_{11} - X & a_{12} & \dots & a_{1 n} \\ a_{21} & a_{22} - X & \dots & a_{2 n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n 1} & a_{n 2} & \dots & a_{n n} - X \end{array} \right|.
$$

On a alors :

- Le polynôme $\chi_A(X)$ est de degré $n$.

- Les termes de degré $n$ et $n - 1$ proviennent du produit

$$
(a_{11} - X) \dots (a_{n n} - X) = (-1)^{n} X^{n} + (-1)^{n - 1} (\operatorname{tr} A) X^{n - 1} + \dots
$$

- Le terme constant, quant à lui, est donné par $\chi_A(0) = \det A$.

### 2.5. Matrice compagnon

Est-ce que n'importe quel polynôme peut être réalisé comme polynôme caractéristique ? La réponse est oui!
Proposition 5.

Soit $P(X)=X^{n}+c_{n-1}X^{n-1}+\cdots+c_{1}X+c_{0}\in\mathbb{K}[X]$. Soit $A\in M_{n}(\mathbb{K})$ la matrice compagnon du polynôme

<!-- p. 9 -->
P :

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & -c_{0} \\ 1 & \ddots & & \vdots & \vdots \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & \vdots \\ 0 & \dots & 0 & 1 & -c_{n - 1} \end{array} \right)
$$

Alors

$$
\chi_{A} (X) = (-1)^{n} P (X).
$$

Démonstration. La preuve est par récurrence sur $n \geqslant 1$.

Initialisation. Si n = 1 alors la matrice compagnon est la matrice $A = (-c_{0})$, de taille $1 \times 1$. Ainsi $\det(A - XI_{1}) = \det(-c_{0} - X) = -X - c_{0} = -P(X)$.

Hérédité. Fixons $n \geqslant 2$ et supposons la formule vraie pour des matrices compagnons de taille $(n-1) \times (n-1)$. Alors :

$$
\begin{array}{r c l} \chi_{A} (X) & = & \det (A - X I_{n}) \\ & = & \left| \begin{array}{ccccc} - X & 0 & \dots & 0 & -c_{0} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -X & \vdots \\ 0 & \dots & 0 & 1 & -X - c_{n - 1} \end{array} \right| \quad \text {on développe par rapport à la première ligne:} \\ & = & (-X) \underbrace {\left| \begin{array}{ccccc} - X & 0 & \cdots & 0 & -c_{1} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -X & \vdots \\ 0 & \cdots & 0 & 1 & -X - c_{n - 1} \end{array} \right|}_{\text {polynôme caractéristique associé à une matrice compagnon de taille} (n - 1) \times (n - 1)} + (-1)^{n} c_{0} \underbrace {\left| \begin{array}{ccccc} 1 & -X & 0 & \cdots & 0 \\ 0 & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ \vdots & & \ddots & \ddots & -X \\ 0 & \cdots & \cdots & 0 & 1 \end{array} \right|}_{= 1} \\ & = & (-X) \Big ((-1)^{n - 1} (X^{n - 1} + c_{n - 1} X^{n - 2} + \dots + c_{1}) \Big) + (-1)^{n} c_{0} \times 1 \qquad \text {par hypothèse de récempsil} \\ & = & (-1)^{n} (X^{n} + c_{n - 1} X^{n - 1} + \dots + c_{1} X + c_{0}) \\ & = & (-1)^{n} P (X) \end{array}
$$

Conclusion. Par le principe de récurrence, la proposition est vérifiée pour tout $n \geqslant 1$.

Exemple 13.

Soit A la matrice :

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & 1 \\ 1 & \ddots & & \vdots & 0 \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & \vdots \\ 0 & \dots & 0 & 1 & 0 \end{array} \right) \in M_{n} (\mathbb {C})
$$

Alors $\chi_A(X) = (-1)^n (X^n - 1)$. Les valeurs propres de $A$ sont donc les racines $n$ -ièmes de l'unité.

<!-- p. 10 -->
Mini-exercices.

1. Calculer le polynôme caractéristique des matrices suivantes, et en déduire leurs valeurs propres : $A = \begin{pmatrix} 2 & 3 \\ 7 & 4 \end{pmatrix}, B = \begin{pmatrix} -6 & 3 & -7 \\ 5 & 0 & 5 \\ 5 & -1 & 6 \end{pmatrix}, C = \begin{pmatrix} -3 & -1 & 0 & 0 \\ 1 & -3 & 0 & 0 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 5 & 2 \end{pmatrix}.$

2. Calculer, à la main, les coefficients du polynôme caractéristique d'une matrice A de taille $3 \times 3 : A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$.

## L22 p. 6, lignes 370-543
(d) Si v est vecteur propre pour f, alors $\mu \cdot v$ est vecteur propre pour $\mu \cdot f$ (pour $\mu \in K^{*}$ ).

4. Montrer (sans utiliser le cours) que si $\lambda$ et $\mu$ sont deux valeurs propres distinctes d'un endomorphisme $f: E \to E$ alors $E_{\lambda} \cap E_{\mu} = \{0\}$.

5. Montrer que si $f: E \to E$ est un endomorphisme vérifiant $f^2 = f$ (c'est-à-dire, pour tout $x \in E$, $f(f(x)) = f(x)$ ) alors $E_0 = \operatorname{Ker} f$ et $E_1 = \operatorname{Im} f$.

<!-- p. 7 -->
### 2. Polynôme caractéristique

Le polynôme caractéristique permet de trouver facilement les valeurs propres. Encore une fois, le chapitre « Valeurs propres, vecteurs propres » sur les matrices fournit de nombreux exemples.

### 2.1. Polynôme caractéristique

Définition 5.

Soit $f: E \to E$ un endomorphisme d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension finie $n$. Soit $A \in M_{n}(\mathbb{K})$ la matrice de $f$ dans une base $\mathcal{B}$.

Le polynôme caractéristique de f est égal au polynôme caractéristique de la matrice A :

$$
\chi_{f} (X) = \chi_{A} (X) = \det (A - X I_{n}).
$$

Le polynôme caractéristique est indépendant de la matrice A (et du choix de la base B). En effet, si B est la matrice du même endomorphisme f mais dans une autre base $B'$, alors on sait qu'il existe $P \in M_{n}(\mathbb{K})$ invertible telle que $B = P^{-1}AP$. On écrit :

$$
B - X I_{n} = P^{-1} (A - X I_{n}) P.
$$

Alors,

$$
\chi_{B} (X) = \det (B - X I_{n}) = \frac {1}{\det (P)} \cdot \det (A - X I_{n}) \cdot \det (P) = \det (A - X I_{n}) = \chi_{A} (X).
$$

### 2.2. Caractérisation des valeurs propres

Proposition 3.

$$
\lambda \text {valeur propre de} f \quad \Longleftrightarrow \quad \chi_{f} (\lambda) = 0
$$

Voyons une autre formulation. Soit $f:E\to E$. Soit $A\in M_{n}(\mathbb{K})$ sa matrice dans une base $\mathcal{B}$. Soit $\lambda\in\mathbb{K}$. Alors :

$$
\lambda \text { valeur propre de } f \iff \det (A - \lambda I_{n}) = 0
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
\chi_{f} (X) = (-1)^{n} X^{n} + (-1)^{n - 1} (\operatorname{tr} A) X^{n - 1} + \dots + \det A.
$$

Si f admet n valeurs propres, qui sont donc toutes les racines de $\chi_{f}(X)$, alors de l'égalité

$$
\chi_{f} (X) = (-1)^{n} \prod_{i = 1}^{n} (X - \lambda_{i})
$$

on en déduit :

La somme des valeurs propres vaut trA.

Le produit des valeurs propres vaut detA.

<!-- p. 9 -->
Preuve de la proposition 4. Si $A = (a_{ij})_{1 \leqslant i, j \leqslant n}$ est la matrice de $f$, on a

$$
\chi_{f} (X) = \det (A - X I_{n}) = \left| \begin{array}{cccc} a_{11} - X & a_{12} & \dots & a_{1 n} \\ a_{21} & a_{22} - X & \dots & a_{2 n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n 1} & a_{n 2} & \dots & a_{n n} - X \end{array} \right|.
$$

Par la définition du déterminant :

$$
\chi_{f} (X) = \sum_{\sigma \in \mathscr {S}_{n}} \epsilon (\sigma) b_{\sigma (1) 1} \dots b_{\sigma (n) n} \quad \text {où} b_{i j} = a_{i j} \text {si} i \neq j \quad \text {et} \quad b_{i i} = a_{i i} - X
$$

On met à part la permutation identité :

$$
\chi_{f} (X) = (a_{11} - X) \dots (a_{n n} - X) + \sum_{\sigma \in \mathcal {S}_{n}, \sigma \neq \mathrm{id}} \epsilon (\sigma) b_{\sigma (1) 1} \dots b_{\sigma (n) n}.
$$

Or, si $\sigma \neq$ id, il y a au plus $n - 2$ entiers $k$ tels que $\sigma(k) = k$, et donc le polynôme

$$
\sum_{\sigma \in \mathcal {S}_{n}, \sigma \neq \mathrm{id}} \epsilon (\sigma) b_{\sigma (1) 1} \dots b_{\sigma (n) n}
$$

est de degré au plus n - 2.

Conclusion :

- Le polynôme $\chi_{f}(X)$ est de degré $n$.

- Les termes de degré $n$ et $n - 1$ proviennent du produit

$$
(a_{11} - X) \dots (a_{n n} - X) = (-1)^{n} X^{n} + (-1)^{n - 1} (\operatorname{tr} A) X^{n - 1} + \dots
$$

- Le terme constant, quant à lui, est donné par $\chi_{f}(0) = \det A$.

### 2.4. Exemples et applications

Voyons quelques applications du polynôme caractéristique :

- Si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n$, alors tout endomorphisme $f: E \to E$ admet au plus $n$ valeurs propres. En effet, le polynôme caractéristique de $f$ est un polynôme de degré $n$, donc admet au plus $n$ racines dans $\mathbb{K}$.

- Si $E$ est un $\mathbb{C}$ -espace vectoriel, alors tout endomorphisme $f: E \to E$ admet au moins une valeur propre. En effet, le polynôme caractéristique de $f$ est un polynôme complexe non constant donc admet (au moins) une racine $\lambda \in \mathbb{C}$. Alors $\lambda$ est une valeur propre de $f$.

Exemple 9.

Soit $A \in M_{n}(\mathbb{R})$ une matrice. Alors $A$ possède un sous-espace invariant de dimension 1 ou 2.

Démonstration. Considérons la matrice $A \in M_{n}(\mathbb{R})$ comme une matrice de $M_{n}(\mathbb{C})$. Alors $A$ possède une valeur propre $\lambda = a + \mathrm{i}b \in \mathbb{C}$ ( $a, b$ réels), et un vecteur propre associé $Z = X + \mathrm{i}Y \in \mathbb{C}^{n} \setminus \{0\}$ où $X, Y \in \mathbb{R}^{n}$.

Alors :

$$
\begin{array}{r l} A Z = \lambda Z & \Longrightarrow A (X + \mathrm{i} Y) = (a + \mathrm{i} b) (X + \mathrm{i} Y) \\ & \Longrightarrow A X + \mathrm{i} A Y = (a X - b Y) + \mathrm{i} (b X + a Y) \\ & \Longrightarrow \left\{ \begin{array}{l l} A X & = a X - b Y \\ A Y & = b X + a Y \end{array} \right. \end{array}
$$

<!-- p. 10 -->
En particulier, AX et AY appartiennent à Vect(X, Y), donc le sous-espace (réel) Vect(X, Y) est stable par A. Or X ou Y n'est pas nul, donc Vect(X, Y) est de dimension 1 ou 2.

### Exemple 10.

Soit $f$ un endomorphisme de $E$. Si $E$ est de dimension $n$ et si le polynôme caractéristique $\chi_{f}(X) \in \mathbb{K}[X]$ admet $n$ racines distinctes dans $\mathbb{K}$, alors il existe une base de $E$ formée de vecteurs propres de $f$.

Démonstration. Soient $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$ les $n$ racines distinctes de $\chi_f(X)$. Ce sont aussi $n$ valeurs propres de $f$. Soient $\nu_1, \ldots, \nu_n$ des vecteurs propres associés. Par le corollaire 1, la famille $(\nu_1, \ldots, \nu_n)$ est une famille libre de $E$. C'est donc une famille libre à $n$ éléments dans un espace vectoriel de dimension $n$ : cela implique que $(\nu_1, \ldots, \nu_n)$ est une base de $E$.

### Mini-exercices.

## L23 p. 1, lignes 21-86
(ii) $u(x) = \lambda x.$

Commentaire ▷ L'ensemble des valeurs propres de u est appelé le spectre de u, que l'on note Sp(u).

Commentaire ▷ Si E est de dimension finie, on sait que, $\lambda id_{E} - u$ n'est pas injectif, est équivalent à, $\lambda id_{E} - u$ n'est pas bijectif. Et par conséquent :

<table><tr><td> $\lambda \in \text{Sp}(u)$ </td><td> $\Longleftrightarrow$ </td><td> $\det(\lambda \text{id}_E - u) = 0$ </td></tr></table>

Théorème 3.2 — Soit u un endomorphisme d'un K-espace vectoriel E de dimension finie égale à n. La fonction $x \mapsto \det(x \operatorname{id}_{E} - u)$ est polynomiale, unitaire de degré n.

Définition : On appelle polynôme caractéristique de u, et l'on note $\chi_{u}$, le polynôme

$\chi_{u}(X) = \det (X\mathrm{id}_{E} - u).$

Commentaires ▷ Supposons que E soit de dimension n. Si B est une base de E et si $A = (a_{ij})$ est la matrice de u dans B. On a :

$$
\chi_{u} (X) = \det (X I_{n} - A) = \left| \begin{array}{cccc} X - a_{11} & -a_{12} & \dots & -a_{1 n} \\ -a_{21} & X - a_{22} & \dots & -a_{2 n} \\ \vdots & & \ddots & \vdots \\ -a_{n 1} & \dots & \dots & X - a_{n n} \end{array} \right|;
$$

on admet que cette relation s'écrit sous la forme :

$$
\chi_{u} (X) = X^{n} - \operatorname{Tr} (u) X^{n - 1} + \dots + (-1)^{n} \det (u).
$$

Le polynôme caractéristique de $u$ est un polynôme de degré $n$ de coefficient dominant égal à 1, qui est indépendant de la base dans laquelle on effectue le calcul.

▷ Les valeurs propres de u sont les racines du polynôme caractéristique de u.

▷ Puisqu'un polynôme de degré n admet au maximum n racines (comptées avec leurs multiplicités), un endomorphisme d'un K-espace vectoriel de dimension n admet au maximum n valeurs propres deux à deux distinctes.

<!-- p. 2 -->
### ♦ Valeurs propres d'une matrice

Soit $A \in \mathcal{M}_{n}(\mathbb{K}), n \geqslant 2.$

Définition : Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de la matrice $A$ s'il existe une matrice colonne $X \in \mathcal{M}_{n,1}(\mathbb{K})$ telle que :

(i) $X\neq0$ ;

(ii) $AX=\lambda X$.

Proposition 3.3 — Soit $\lambda \in \mathbb{K}$. Les propositions suivantes sont équivalentes : (i) $\lambda$ est une valeur propre de $A$; (ii) la matrice $\lambda I_n - A$ n'est pas inversible; (iii) $\det (\lambda I_n - A) = 0$.

Définition : On appelle polynôme caractéristique de la matrice A de $\mathcal{M}_{n}(\mathbb{K})$, et l'on note $\chi_{A}$, le polynôme

$$
\chi_{A} (X) = \det (X I_{n} - A).
$$

Commentaire ▷ Le polynôme caractéristique d'une matrice de $\mathcal{M}_{n}(\mathbb{K})$ est un polynôme de degré $n$, de coefficient dominant égal à 1. Une matrice de $\mathcal{M}_{n}(\mathbb{K})$ admet au maximum $n$ valeurs propres deux à deux distinctes.

Proposition 3.4 — Soient $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes : (i) $\lambda$ est une valeur propre de $A$; (ii) $\lambda$ est une racine du polynôme caractéristique de $A$; (iii) $\lambda$ est une valeur propre de $v$, endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$; (iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$.

Proposition 3.5 — Deux matrices semblables ont le même polynôme caractéristique.

Commentaire ▷ En particulier, deux matrices semblables ont le même spectre.

♦ Vecteurs propres d'un endomorphisme, sous-espace propre

Soit $E$ un $\mathbb{K}$ -espace vectoriel et $u$ un endomorphisme de $E$.

Définition : On dit qu'un vecteur x de E est un vecteur propre de u lorsque :

(i)  $x \neq 0;$

## L23 p. 9, lignes 377-444
◇ On a $u(X) = -2X$ donc -2 est valeur propre de u.

En résumé, on a prouvé que $\mathrm{Sp}(u)=\left\{0,2,-2\right\}$ et de plus on a établi que :

$$
E_{0} (u) = \left\{(X^{2} - 1) Q \mid Q \in \mathbb {R} [ X ] \right\}, \quad E_{2} (u) = \operatorname{Vect} (X^{2}), \quad E_{-2} (u) = \operatorname{Vect} (X).
$$

- Comment déterminer les éléments propres de $u \in \mathcal{L}(E)$ si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n$

Méthode 3.2 — On détermine la matrice A de u dans une base de E.

▶ On calcule le polynôme caractéristique de $u : \chi_{u}(X) = \det(XI_{n} - A)$.

▶ On détermine ses racines dans K.

Pour chaque valeur propre $\lambda$ de $u$, on détermine une base de $E_{\lambda}(u) = \ker(u - \lambda \mathrm{id}_E)$.

Mise en œuvre : de l'exercice 3.11 à l'exercice 3.17

Exemple 3.2 - Soit $T = \begin{pmatrix} 1 & 3 \\ 0 & 2 \end{pmatrix}$. Déterminer les éléments propres de l'endomorphisme $u$ de $\mathcal{M}_{2}(\mathbb{R})$ défini par :

$$
\forall M \in \mathcal {M}_{2} (\mathbb {R}), \qquad u (M) = T M.
$$

$\triangleright$ Notons $\mathcal{B} = (E_{11}, E_{12}, E_{21}, E_{22})$ la base canonique de $\mathcal{M}_2(\mathbb{R})$. On a :

$$
u (E_{11}) = E_{11}, u (E_{12}) = E_{12}, u (E_{21}) = \left( \begin{array}{cc} 3 & 0 \\ 2 & 0 \end{array} \right) = 3 E_{11} + 2 E_{21}, u (E_{22}) = \left( \begin{array}{cc} 0 & 3 \\ 0 & 2 \end{array} \right) = 3 E_{12} + 2 E_{22}.
$$

On en déduit que la matrice de u dans B est :

$$
A = \left( \begin{array}{cccc} 1 & 0 & 3 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{array} \right).
$$

▷ Puisque A est triangulaire, on a : $\chi_{u}(X) = (X - 1)^{2}(X - 2)^{2}$. Les valeurs propres de u sont 1 et 2.

▷ Recherche d'une base de $E_{1}(u)$. La matrice

$$
A - I_{4} = \left( \begin{array}{cccc} 0 & 0 & 3 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right)
$$

est de rang 2, donc d'après le théorème du rang, $E_1(A) = \ker (A - I_4)$ est de dimension 2. On vient de constater que $E_{11}$ et $E_{12}$ sont des vecteurs propres de $u$ associés à la valeur propre 1, la famille $(E_{11}, E_{12})$ étant libre, c'est une base de $E_1(u): E_1(u) = \text{Vect}(E_{11}, E_{12})$.

<!-- p. 10 -->
▷ Recherche d'une base de $E_{2}(u)$. On a :

$$
(A - 2 I_{4}) \left( \begin{array}{c} x \\ y \\ z \\ t \end{array} \right) = 0 \iff \left( \begin{array}{cccc} - 1 & 0 & 3 & 0 \\ 0 & -1 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \\ t \end{array} \right) = 0 \iff \left\{ \begin{array}{l} - x + 3 z = 0 \\ -y + 3 t = 0 \end{array} \right..
$$

On en déduit que $E_{2}(A)$ est de dimension 2. De plus, en posant $X_{1}=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}$ et $X_{2}=\begin{pmatrix}0\\3\\0\\1\end{pmatrix}$, on définit une famille libre de $E_{2}(A)$ et donc une base de $E_{2}(A)$. Ainsi, on a :

$$
E_{2} (u) = \operatorname{Vect} \left(3 E_{11} + E_{21}, 3 E_{12} + E_{22}\right) = \operatorname{Vect} \left(\left( \begin{array}{cc} 3 & 0 \\ 1 & 0 \end{array} \right), \left( \begin{array}{cc} 0 & 3 \\ 0 & 1 \end{array} \right)\right).
$$

### Comment justifier que $\lambda\in\mathbb{K}$ est valeur propre de $u\in\mathcal{L}(E)$

- Méthode 3.3 — ▶ On détermine un vecteur x non nul vérifiant $u(x) = \lambda x$.

- On établit que l'endomorphisme $u - \lambda \operatorname{id}_E$ n'est pas injectif.

- Si $E$ est de dimension finie, on montre que $\lambda$ est racine du polynôme caractéristique de $u$, ce qui revient à établir que $\det(\lambda \operatorname{id}_E - u) = 0$.

## L24 p. 3, lignes 84-100
Point méthode Pour rechercher les éléments propres d'un endomorphisme $u$ (valeurs propres et sous-espaces propres associés) on peut résoudre l'équation $u(x) = \lambda x$ appelée équation aux éléments propres.

### Ex. 1. Endomorphismes remarquables

Homothétie. Tout vecteur non nul est vecteur propre de l'homothétie $\lambda\mathrm{Id}_{E}$ pour la valeur propre $\lambda$. Par suite, si $E \neq \{0\}$, cette homothétie admet $\lambda$ pour unique valeur propre et le sous-espace propre associé est $E$. Rappelons la réciproque classique suivante (cf. exercice 2.15 de la page 75): si $u$ est un endomorphisme de $E$ tel que $\forall x \in E \quad \exists \lambda \in \mathbb{K} \quad u(x) = \lambda x$, alors $u$ est une homothétie.

Rotation. On a vu dans le chapitre précédent (cf. exemple 22 de la page 57) qu'une rotation du plan euclidien IR $^{2}$ d'angle non multiple de π ne stabilisait aucune droite. Elle n'a donc ni valeur propre, ni vecteur propre.

Projection. Soit $p \in \mathcal{L}(E)$ un projecteur.

Si $\lambda$ est une valeur propre non nulle, alors $E_{\lambda}(p) \subset \operatorname{Im} p$ (voir « lien avec l'image » ci-dessus) donc $\lambda = 1$ puisque $p$ coïncide avec l'identité sur son image. Il ne peut donc y avoir que deux valeurs propres, 0 et 1, avec :

$$
E_{0} (p) = \operatorname{Ker} p \qquad \text {et} \qquad E_{1} (p) = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \operatorname{Im} p.
$$

## L24 p. 9, lignes 432-712
La démonstration est similaire pour les matrices.

<!-- p. 11 -->
### II Polynôme caractéristique

### 1 Polynôme caractéristique d'une matrice

Soit $A\in \mathcal{M}_n(\mathbb{K})$

Par définition, $\lambda \in \mathbb{K}$ est valeur propre de $A \in \mathcal{M}_n(\mathbb{K})$ si, et seulement si, la matrice $A - \lambda I_n$ est non inversible donc si, et seulement si, det $(\lambda I_n - A) = 0$.

Comme le déterminant d'une matrice est une fonction polynomiale en ses coefficients et que les coefficients de $\lambda I_{n} - A$ sont polynomiaux en $\lambda$, on en déduit que det $(\lambda I_{n} - A)$ est polynomiale en $\lambda$. Cela permet de poser la définition suivante.

### Définition 4

On appelle polynôme caractéristique de $A$, et l'on note $\chi_{A}$, l'unique polynôme tel que :

$$
\forall \lambda \in \mathbb {K} \quad \chi_{A} (\lambda) = \det \left(\lambda I_{n} - A\right).
$$

### Remarques

- Il y a bien unicité d'un tel polynôme. En effet, $\mathbb{K}$ étant un sous-corps de $\mathbb{C}$, il contient $\mathbb{Q}$, qui est infini, et donc deux polynômes ayant même fonction polynomiale associée sont égaux.

- Par abus, on note parfois $\chi_A(X) = \det (XI_n - A)$ que l'on peut considérer comme déterminant d'une matrice à coefficients dans le corps $\mathbb{K}(X)$ des fractions rationnelles. Il s'agit d'un léger abus dans le cadre du programme. En effet, on a défini uniquement le déterminant d'une matrice à coefficients dans un sous-corps de $\mathbb{C}$.

- Si $A \in \mathcal{M}_n(\mathbb{R})$, son polynôme caractéristique $\chi_A$ est identique que l'on considère $A$ comme une matrice réelle ou comme une matrice complexe.

Ex. 13. On a $\chi_A = \chi_{AT}$. En effet, pour tout $\lambda \in \mathbb{K}$, on a :

$$
\chi_{A^{T}} (\lambda) = \det \left(\lambda I_{n} - A^{T}\right) = \det \left((\lambda I_{n} - A)^{T}\right) = \det \left(\lambda I_{n} - A\right) = \chi_{A} (\lambda).
$$

### Proposition 14

Le polynôme caractéristique $\chi_{A}$ est un polynôme unitaire de degré $n$ et l'on a :

$$
\chi_{A} = X^{n} - (\operatorname{tr} A) X^{n - 1} + \dots + (-1)^{n} \det A.
$$

.Démonstration page 123.

Principe de démonstration. Rappelons que, si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$, on a :

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} \dots a_{\sigma (n), n} \quad \left(\varepsilon (\sigma) \text { représente la signature de } \sigma\right).
$$

On remarque que $\lambda \mapsto \det(\lambda I_n - A) - \prod_{i=1}^{n} (\lambda - a_{i,i})$ est une fonction polynomiale de degré strictement inférieur à $n-1$.

<!-- p. 12 -->
### Chapitre 3. Réduction des endomorphismes

### Point méthode

Le polynôme caractéristique de $A \in \mathcal{M}_{2}(\mathbb{K})$ est $X^{2} - (\operatorname{tr} A)X + \det A$.

### Remarques

- Lorsque $n \geqslant 3$, les autres coefficients du polynôme caractéristique n'ont pas été explicités, car il n'ont pas d'expression aussi simple.

- Rappelons que, par convention, un déterminant de taille nulle est égal à 1.

Pour $n=0$, on a donc $\chi_{A}=1$ et il s'agit bien d'un polynôme unitaire de degré 0.

### Proposition 15

Deux matrices semblables ont même polynôme caractéristique.

Démonstration. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $P \in \mathcal{GL}_{n}(\mathbb{K})$. On a, pour tout $\lambda \in \mathbb{K}$ :

$$
\chi_{P^{-1} A P} (\lambda) = \det \left(\lambda I_{n} - P^{-1} A P\right) = \det \left(P^{-1} \left(\lambda I_{n} - A\right) P\right) = \det \left(\lambda I_{n} - A\right) = \chi_{A} (\lambda)
$$

Ex. 14. Soit $(A, B) \in \mathcal{M}_n(\mathbb{K})^2$. Montrons que $\chi_{AB} = \chi_{BA}$.

- Dans le cas où $A$ est inversible, les matrices $AB$ et $BA$ sont semblables d'après l'égalité $AB = A(BA)A^{-1}$. Elles ont donc même polynôme caractéristique.

- Dans le cas général, pour $t \in \mathbb{K}$, posons $A_t = A - tI_n$.

Le polynôme $\chi_{A}$ étant non nul, il admet un nombre fini de racines, donc il y a une infinité de scalaires t pour lesquels $A_{t}$ est inversible. Pour de tels t, on a donc $\chi_{A_{t}B} = \chi_{BA_{t}}$.

Fixons $\lambda \in \mathbb{IK}$, on a donc $\det(A_t B - \lambda I_n) = \det(BA_t - \lambda I_n)$ pour une infinité de scalaires $t$. Comme les deux fonctions :

$$
t \mapsto \det (A_{t} B - \lambda I_{n}) \quad \text { et } \quad t \mapsto \det (B A_{t} - \lambda I_{n})
$$

sont polynomiales (les coefficients des matrices $A_{t}B - \lambda I_{n}$ et $BA_{t} - \lambda I_{n}$ sont polynomiaux en $t$ ) et qu'elles coïncident sur un ensemble infini, les polynômes associés sont égaux et donc en particulier ont la même valeur en 0, ce qui donne $\det(AB - \lambda I_{n}) = \det(BA - \lambda I_{n})$.

### 2 Exemples de calculs de polynômes caractéristiques

Ex. 15. Si M est une matrice triangulaire supérieure par blocs de la forme $\left(\begin{array}{cc}A & C \\ 0 & D\end{array}\right)$, alors son polynôme caractéristique est $\chi_{M} = \chi_{A}\chi_{D}$ puisqu'un calcul par blocs donne :

$$
\forall \lambda \in \mathbb {K} \quad \chi_{M} (\lambda) = \det \left( \begin{array}{cc} \lambda I_{p} - A & -C \\ 0 & \lambda I_{q} - D \end{array} \right) = \chi_{A} (\lambda) \chi_{D} (\lambda).
$$

Ce résultat se généralise à toute matrice triangulaire (supérieure ou inférieure) par blocs : le polynôme caractéristique est le produit des polynômes caractéristiques des blocs diagonaux.

En particulier, pour des blocs de taille 1, on obtient le résultat suivant.

En particulier, pour des blocs de taille 1, on obtient le résultat suivant.

<!-- p. 13 -->
Proposition 16

Si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de diagonale $(\alpha_1, \ldots, \alpha_n)$, alors son polynôme caractéristique est $\prod_{k=1}^{n} (X - \alpha_k)$.

Ex. 16. Polynôme caractéristique d'une matrice compagnon. Soit $(a_0, \ldots, a_{n-1}) \in \mathbb{K}^n$ et :

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & a_{0} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}).
$$

Soit $\lambda\in\mathbb{IK}$. Calculons, pour commencer, le déterminant de :

$$
A - \lambda I_{n} = \left( \begin{array}{ccccc} - \lambda & 0 & \dots & 0 & a_{0} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} - \lambda \end{array} \right).
$$

Par l'opération $L_{1} \leftarrow L_{1} + \lambda L_{2} + \cdots + \lambda^{n-1} L_{n}$ (qui conserve le déterminant comme suite de transvections), la matrice $A - \lambda I_{n}$ se transforme en :

$$
\left( \begin{array}{ccccc} 0 & 0 & \dots & 0 & \alpha \\ 1 & -\lambda & \ddots & \vdots & a_{1} \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} - \lambda \end{array} \right)
$$

$\alpha = a_0 + a_1\lambda + \cdots + a_2\lambda^{n-2} + a_{n-1}\lambda^{n-1} - \lambda^n.$

Un développement suivant la première ligne donne alors $(-1)^{n}\chi_{A}(\lambda)=\det(A-\lambda I_{n})=(-1)^{n+1}\alpha$. Le polynôme caractéristique de A est donc $\chi_{A}=X^{n}-a_{n-1}X^{n-1}-\cdots-a_{0}$.

Point méthode Comme on l'a fait dans l'exemple précédent, il est parfois plus intéressant de calculer $\det(A-\lambda I_{n})=(-1)^{n}\chi_{A}(\lambda)$ plutôt que $\det(\lambda I_{n}-A)=\chi_{A}(\lambda)$.

### 3 Polynôme caractéristique et spectre

Proposition 17

Un scalaire $\lambda\in\mathbb{K}$ est une valeur propre de $A$ si, et seulement s'il est racine du polynôme caractéristique de $A$.

Démonstration. Un scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n \notin \mathcal{GL}_n(\mathbb{K})$, c'est-à-dire si, et seulement si, $\det(A - \lambda I_n) = 0$.

Comme det $(A - \lambda I_{n}) = (-1)^{n} \chi_{A}(\lambda)$, on en déduit le résultat.

<!-- p. 14 -->
### Chapitre 3. Réduction des endomorphismes

Remarque Comme on sait que le polynôme caractéristique d'une matrice de taille n est de degré n (proposition 14 de la page 101), cela permet donc de retrouver qu'une matrice carrée de taille n a au plus n valeurs propres.

Ex. 17. Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

Ex. 17. Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

Point méthode La proposition 17 de la page précédente montre l'importance pratique d'obtenir, dans la mesure du possible, le polynôme caractéristique sous forme factorisée. On réalise dans les cas concrets cet objectif en calculant le déterminant de $A - \lambda I_{n}$ par opérations élémentaires afin (suivant les cas) :

- de faire apparaître des facteurs communs dans les lignes ou les colonnes,

- de se ramener à une matrice triangulaire (au moins en partie).

Ex. 18. Déterminons le spectre de $A = \left( \begin{array}{ccc}3 & 5 & -6\\ 4 & 7 & -9\\ 3 & 6 & -7 \end{array} \right)$

Commençons par remarquer que $A\left(\begin{array}{l}1\\ 1\\ 1\end{array}\right)=2\left(\begin{array}{l}1\\ 1\\ 1\end{array}\right)$, ce qui montre que 2 est valeur propre

et que la somme des colonnes de $A - 2I_{3}$ est nulle. Cela incite, dans le calcul du polynôme caractéristique, à ajouter à une colonne la somme des autres.

Soit $\lambda\in\mathbb{C}$. Ajoutons donc à la dernière colonne de $A-\lambda I_{3}$ la somme des deux autres pour pouvoir factoriser par $2-\lambda$ :

$$
\det (A - \lambda I_{3}) = \left| \begin{array}{ccc} 3 - \lambda & 5 & 2 - \lambda \\ 4 & 7 - \lambda & 2 - \lambda \\ 3 & 6 & 2 - \lambda \end{array} \right| = (2 - \lambda) \left| \begin{array}{ccc} 3 - \lambda & 5 & 1 \\ 4 & 7 - \lambda & 1 \\ 3 & 6 & 1 \end{array} \right|.
$$

Cela donne ensuite, par les opérations élémentaires $L_{1} \leftarrow L_{1} - L_{3}$ et $L_{2} \leftarrow L_{2} - L_{3}$ :

$$
\begin{array}{r l} & {\det (A - \lambda I_{3}) = (2 - \lambda) \left| \begin{array}{ccc} {-\lambda} & {-1} & {0} \\ {1} & {1 - \lambda} & {0} \\ {3} & {6} & {1} \end{array} \right| = (2 - \lambda) \left| \begin{array}{cc} {-\lambda} & {-1} \\ {1} & {1 - \lambda} \end{array} \right|} \\ & {\qquad \qquad \qquad \qquad \qquad \qquad = (2 - \lambda) (\lambda^{2} - \lambda + 1).} \end{array}
$$

On a donc $\operatorname{Sp}_{\mathbb{C}}(A) = \{2, -j, -j^2\}$ et $\operatorname{Sp}_{\mathbb{R}}(A) = \{2\}$.

Remarque Soit $A \in \mathcal{M}_n(\mathbb{K})$, avec $n \in \mathbb{N}^*$.

En utilisant la proposition 17 de la page précédente, on voit que :

- si $\mathbb{K} = \mathbb{C}$, alors $A$ a au moins une valeur propre, d'après le théorème de d'Alembert-Gauss,

- si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $A$ a au moins une valeur propre réelle d'après le théorème des valeurs intermédiaires.

<!-- p. 15 -->
### 4 Polynôme caractéristique d'un endomorphisme

Dans toute cette section, on suppose E de dimension finie n et l'on considère un endomorphisme u de E.

Définition 5

On appelle polynôme caractéristique de $u$, et l'on note $\chi_{u}$, l'unique polynôme vérifiant : $\forall \lambda \in \mathbb{K} \quad \chi_{u}(\lambda) = \det (\lambda \operatorname{Id}_{E} - u)$, c'est-à-dire le polynôme caractéristique de sa matrice dans n'importe quelle base.

En particulier, si u est l'endomorphisme canoniquement associé à la matrice A, alors $\chi_{u} = \chi_{A}$.

Attention La notion de polynôme caractéristique d'un endomorphisme n'a aucun sens si $E$ n'est pas de dimension finie.

$$
u \in \mathcal {L} (E)
$$

Ex. 19. Soit $u\in\mathcal L(E)$ de rang 1

Pour calculer son polynôme caractéristique, écrivons sa matrice dans une base bien choisie. Complétons une base de Im u en une base de E. Dans une telle base, la matrice de u a la forme triangulaire :

$$
\left( \begin{array}{cccc} \alpha_{1, 1} & \ldots & \ldots & \alpha_{1, n} \\ 0 & \ldots & \ldots & 0 \\ \vdots & & & \vdots \\ 0 & \ldots & \ldots & 0 \end{array} \right).
$$

Son polynôme caractéristique est donc $X^{n-1}(X-\alpha_{1,1})$ et comme $\alpha_{1,1}$ est la trace de u, on obtient :

$$
\chi_{u} (X) = X^{n - 1} \left(X - \operatorname{tr} u\right).
$$

Proposition 18

Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, c'est une racine du polynôme caractéristique de $u$.

Démonstration. Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, $u - \lambda \operatorname{Id}_E$ n'est pas inversible, c'est-à-dire :

$$
\chi_{u} (\lambda) = \det (\lambda \operatorname{Id}_{E} - u) = 0.
$$

### Remarques

- On retrouve le fait qu'un endomorphisme d'un espace vectoriel de dimension $n$ a au plus $n$ valeurs propres distinctes.

- Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \neq 0$.

D'après la remarque de la page ci-contre :

\* si $\mathbb{K} = \mathbb{C}$, alors $u$ a au moins une valeur propre,

\* si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $u$ a au moins une valeur propre.

Attention Comme le montre l'exemple 4 de la page 94, en dimension infinie, un endomorphisme d'un C-espace vectoriel n'admet pas nécessairement de valeur propre.

<!-- p. 16 -->
### Chapitre 3. Réduction des endomorphismes

### Proposition 19

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors le polynôme caractéristique de l'endomorphisme induit par $u$ sur $F$ divise $\chi_{u}$.

## L24 p. 16, lignes 760-798
Démonstration. Notons $n(\lambda)$ la dimension du sous-espace propre $E_{\lambda}(u)$.

Comme $E_{\lambda}(u)$ est non réduit à $\{0\}$, on a $1 \leqslant n(\lambda)$. De plus, $E_{\lambda}(u)$ est stable par $u$ et l'endomorphisme induit par $u$ sur $E_{\lambda}(u)$ est l'homothétie $\lambda \operatorname{Id}_{E_{\lambda}(u)}$ ; son polynôme caractéristique vaut donc $(X - \lambda)^{n(\lambda)}$. D'après la proposition 19, il divise $\chi_u(X)$, ce qui donne $n(\lambda) \leqslant m(\lambda)$.

<!-- p. 17 -->

Ex. 20. Si $u$ est de rang inférieur ou égal à $r$, le polynôme $\chi_u$ est divisible par $X^{n-r}$, puisque le noyau $\text{Ker } u = E_0(u)$ est de dimension supérieure ou égale à $n - r$.

Ex. 21. Ainsi, le polynôme caractéristique de la matrice :

$$
A = \left( \begin{array}{cc} & \alpha_{1} \\ 0 & \vdots \\ & \alpha_{n - 1} \\ \hline \alpha_{1} \dots \alpha_{n - 1} & 0 \end{array} \right)
$$

de rang inférieur ou égal à 2 est de la forme :

$$
\chi_{A} = X^{n - 2} \left(X^{2} + a X + b\right).
$$

Comme la trace de $A$ est nulle, on en déduit $a=0$, mais la valeur de $b$ n'est pas facile à trouver de cette façon. Nous allons donc procéder autrement.

Supposons les $\alpha_{i}$ non tous nuls (sinon, $A=0$ et $\chi_{A}=X^{n}$ ). En notant $(e_{1},\ldots,e_{n})$ la base canonique de $\mathbb{IK}^{n}$, une base de l'image de l'endomorphisme $u$ canoniquement associé à $A$ est donnée par les vecteurs $e_{n}$ et $e_{0}=u(e_{n})=\sum_{i=1}^{n-1}\alpha_{i}e_{i}$. Complétons $(e_{n},e_{0})$ en une base $\mathcal{B}$ de $E$. On a $u(e_{0})=\sum_{i=1}^{n-1}\alpha_{i}u(e_{i})=\sum_{i=1}^{n-1}\alpha_{i}^{2}e_{n}$, donc en posant $\beta=\sum_{i=1}^{n-1}\alpha_{i}^{2}$, la matrice de $u$ dans $\mathcal{B}$ est de la forme:

$$
M = \left( \begin{array}{cc} 0 & \beta \\ 1 & 0 \end{array} \bigg | \begin{array}{c} * \\ \hline 0 \end{array} \right).
$$

On a donc $\chi_A = \chi_u = \chi_M = X^{n-2}(X^2 - \beta)$.

### Çorollaire 21

Si $\lambda$ est valeur propre simple de $u$, alors $\dim E_{\lambda}(u) = 1$.

Remarque Le spectre de $u$ est, par définition, l'ensemble des racines de $\chi_{u}$ dans $\mathbb{K}$. Comme dans le cas des polynômes, on distinguera soigneusement les notions d'ensemble et de liste des valeurs propres de $u$.

## L24 p. 18, lignes 859-889
$$
\operatorname{tr} u = \sum_{i = 1}^{p} m (\lambda_{i}) \lambda_{i} \quad \text { et } \quad \det u = \prod_{i = 1}^{p} \lambda_{i}^{m (\lambda_{i})}.
$$

### Remarques

- Tout endomorphisme d'un espace vectoriel complexe de dimension finie a un polynôme caractéristique scindé puisque tout polynôme non nul de $\mathbb{C}[X]$ est scindé.

- Il existe des endomorphismes d'espace vectoriel réel de dimension finie dont le polynôme caractéristique n'est pas scindé.

Par exemple, la rotation d'angle $\theta \not\equiv 0$ [π] du plan euclidien $\mathbb{R}^2$, de matrice, dans la base canonique :

$$
R (\theta) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)
$$

a pour polynôme caractéristique :

$$
X^{2} - 2 X \cos \theta + 1.
$$

Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

<!-- p. 19 -->
### III Diagonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions et premières propriétés

## L25 p. 5, lignes 85-133
$$

$$
E_{1}
$$

• Le polynôme minimal d'un projecteur $p$ non nul et différent de l'identité est $X(X-1)$. Ses valeurs propres sont 0 et 1. L'espace propre associé à 1 est $\mathrm{Im}\,p$ et celui associé à 0 est $\mathrm{Ker}\,p$. • Le polynôme minimal d'une symétrie $s$ différente de $\pm\mathrm{Id}_E$ est $(X+1)(X-1)$. Ses valeurs propres sont $-1$ et 1. Si on note $E_1$ et $E_{-1}$ les sous-espaces propres, $s$ est la symétrie par rapport à $E_1$ et parallèlement à $E_{-1}$.

### Polynôme caractéristique

Dans ce paragraphe, E désigne un K-espace vectoriel de dimension finie n.

Théorème-Définition 4.20.— Soit u un endomorphisme de E.

Si B est une base de E, Det $(XI_{n} - \text{Mat}(u, B))$ est un polynôme élément de K[X]. Il est unitaire.

Son degré est égal à n, dimension de l'espace E.

De plus ce polynôme ne dépend pas de la base B considérée. On l'appelle le polynôme caractéristique de u, et on le note $\chi_{u}$.

Exemple : Le polynôme caractéristique de l'homothétie vectorielle $\lambda\,\mathrm{id}_E$ de rapport $\lambda$ est : $(X-\lambda)^n$.

<!-- p. 6 -->
```txt
Théorème-Définition 4.21.— Polynôme caractéristique et valeurs propres —. Les valeurs propres de u sont les racines de son polynôme caractéristique.
L'ordre de multiplicité d'une valeur propre est son ordre de multiplicité en tant que racine du polynôme caractéristique.
```

Corollaire 4.22.— Tout endomorphisme d'un C-espace vectoriel de dimension finie non réduit à {0} admet au moins une valeur propre.

Proposition 4.23.— Si le polynôme caractéristique d'un endomorphisme u est scindé, c'est-à-dire s'il s'écrit : $\chi_u(X) = \prod_{i=1}^{n}(X - \lambda_i)$, alors :$\operatorname{Tr}(u) = \sum_{i=1}^{n}\lambda_i$ et $\operatorname{Det}(u) = \prod_{i=1}^{n}\lambda_i$.

Remarque : Si le corps de base est C, ces égalités sont vraies pour tout endomorphisme u.

Proposition 4.24.— Le polynôme caractéristique de l'endomorphisme $\hat{u}$ induit par $u$ sur un sous-espace vectoriel $F$ stable par $u$ divise $\chi_{u}$.

Théorème 4.25.— Dimension d'un sous-espace propre et ordre de multiplicité —. Soit $\lambda$ une valeur propre de $u$, $E_{\lambda}$ son sous-espace propre associé et $m_{\lambda}$ son ordre de multiplicité (dans le polynôme caractéristique). Alors : $1 \leqslant \dim E_{\lambda} \leqslant m_{\lambda}$.

Corollaire 4.26.— Si $\lambda$ est une valeur propre simple (c'est-à-dire de multiplicité 1) de $u$, alors l'espace propre $E_{\lambda}$ attaché à $\lambda$ est de dimension 1.

Proposition 4.27.— $\chi_{u} = X^{n} - \mathrm{Tr}(u)X^{n - 1} + \ldots +(-1)^{n}\mathrm{Det}(u)$. En particulier si $n = 2$, le calcul est immédiat: $\chi_u = X^2 -\mathrm{Tr}(u)X + \mathrm{Det}(u)$.

Théorème 4.28.— Théorème de Cayley-Hamilton —. Le polynôme caractéristique de $u$ est un polynôme annulateur de $u$. En particulier le polynôme minimal divise le polynôme caractéristique.

### Endomorphismes diagonalisables

Dans ce paragraphe, $E$ désigne un $\mathbb{K}$ -espace vectoriel de dimension finie.

Définition : L'endomorphisme u est diagonalisable lorsqu'il existe une base de E dans laquelle la matrice de u est diagonale.

## L25 p. 9, lignes 255-287
$$

Vocabulaire : Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit qu'un polynôme $P \in \mathbb{K}[X]$ est un polynôme annulateur de $A$ lorsque $P(A) = 0$.

<!-- p. 10 -->
Définition : Éléments propres d'une matrice —. Les éléments propres (valeurs propres, vecteurs propres, polynôme minimal, caractéristique) d'une matrice M de $\mathcal{M}_{n}(\mathbb{K})$ sont ceux de l'endomorphisme $u \in \mathcal{L}(\mathbb{K}^{n})$ canoniquement associé à cette matrice (c'est-à-dire l'endomorphisme de matrice M dans la base canonique).
Le spectre d'une matrice est l'ensemble de ses valeurs propres.

Proposition 4.48. — Une matrice et sa transposée ont les mêmes valeurs propres, le même polynôme minimal et le même polynôme caractéristique.

$$
T (A)
$$

$$
T (B)
$$

Proposition 4.49. — Similitude et polynômes de matrices. Si $T$ est un polynôme de $\mathbb K[X]$ et $A$ et $B$ deux matrices semblables, alors $T(A)$ et $T(B)$ sont semblables. Plus précisément :

$$
B = P^{-1} A P \Rightarrow T (B) = P^{-1} T (A) P.
$$

Proposition 4.50. — Deux matrices semblables ont les mêmes valeurs propres, le même polynôme minimal et le même polynôme caractéristique.

$$
M \in \mathcal {M}_{n} (\mathbb {K})
$$

Remarque : Si $\mathbb K$ est un sous-corps de $\mathbb K'$ et si $M\in\mathcal M_n(\mathbb K)$, le spectre de $M$ dans $\mathbb K$ est contenu dans le spectre de $M$ dans $\mathbb K'$. En particulier toute matrice carrée réelle $A$ peut être considérée comme une matrice complexe ; le spectre de $A$ dans $\mathbb R$ est contenu dans le spectre de $A$ dans $\mathbb C$.

Définition : Une matrice est diagonalisable (resp. trigonalisable) lorsqu'elle est semblable à une matrice diagonale (resp. triangulaire supérieure).

## L25 p. 21, lignes 522-550
▶ On pose  $A = \begin{pmatrix} 0 & 1 & 0 & \cdots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & \ddots & 1 & 0 \\ 0 & \cdots & \cdots & 0 & 1 \\ a_{0} & \cdots & \cdots & a_{p-2} & a_{p-1} \end{pmatrix}$  et  $\forall n \geq n_{0}, U_{n} = \begin{pmatrix} u_{n} \\ u_{n+1} \\ \vdots \\ u_{n+p-2} \\ u_{n+p-1} \end{pmatrix}$.

$(u_{n})_{n\geq n_{0}}\in\mathbb{K}^{\mathbb{N}}$  vérifie ( $\star$ ) si, et seulement si: pour tout  $n\geq n_{0}, U_{n+1}=AU_{n}$.

Ce qui équivaut à : pour tout  $n\geq n_{0}, U_{n}=A^{n-n_{0}}U_{n_{0}}$.

On est ramenés au calcul des puissances de A.

▶ On étudie la réduction de la matrice A.

Pour calculer  $\chi_{A}(X)=\left|\begin{matrix}X&-1&0&\cdots&0\\ 0&\ddots&\ddots&\ddots&\vdots\\\vdots&\ddots&\ddots&-1&0\\ 0&\cdots&0&X&-1\\ -a_{0}&\cdots&\cdots&-a_{p-2}&X-a_{p-1}\end{matrix}\right|$, on effectue de proche

en proche les opérations élémentaires  $C_{j}\leftarrow C_{j}+XC_{j+1}$, pour j variant de p-1 à 1. On obtient :

$\chi_{A}(X)=\left|\begin{matrix}0&-1&0&\cdots&0\\ \vdots&\ddots&\ddots&\ddots&\vdots\\ \vdots&&\ddots&-1&0\\ 0&\cdots&\cdots&0&-1\\ P(X)&\cdots&\cdots&X^{2}-a_{p-1}X-a_{p-2}&X-a_{p-1}\end{matrix}\right|=P(X)$  (en

développant par rapport à la première colonne), où  $P(X)=X^{p}-\sum_{j=0}^{p-1}a_{j}X^{j}$.

On retiendra le résultat obtenu pour ce polynôme caractéristique et la méthode utilisée pour le calculer.

▶ L'équation  $P(X)=0$  est l'équation caractéristique de la récurrence linéaire ( $\star$ ) d'ordre p.

Remarque : On rencontrera ultérieurement d'autres applications de la réduction des matrices carrées lors de l'étude des systèmes différentiels linéaires.

En dimension finie $n$:

- les valeurs propres sont, bien sûr, les racines du polynôme caractéristique;

- les valeurs propres d'une matrice triangulaire sont ses éléments diagonaux;

## L26 p. 3, lignes 104-140
$$
\text { contenant } u \text { est de la forme }: \left( \begin{array}{ccccc} * & & \vdots & & * \\ \vdots & & 0 & & \vdots \\ * & & \lambda & & * \\ \vdots & & 0 & & \vdots \\ * & & \vdots & & * \end{array} \right) \begin{array}{c} * \\ \vdots \\ u \\ \vdots \\ * \end{array} .
$$

### [S3.3] Éléments propres complexes d'une matrice réelle

Soit $A \in \mathcal{M}_n(\mathbf{R})$, si $\lambda$ est une valeur propre complexe de $A$ de sous-espace propre $E_{\lambda} = \operatorname{Vect}(X_1, \ldots, X_p)$. Alors, $\overline{\lambda}$ est valeur propre de $A$ et $E_{\overline{\lambda}} = \operatorname{Vect}\left(\overline{X_1}, \ldots, \overline{X_p}\right)$.

### [S3.4] Polynôme caractéristique

Le polynôme caractéristique $\chi_A$ de $A\in \mathcal{M}_n(\mathbf{K})$ est défini par :

$$
\forall x \in \mathbf {K}, \chi_{A} (x) = \det (x \mathrm{I}_{n} - A).
$$

On a les propriétés suivantes :

(i) Les valeurs propres de A sont les racines de $\chi_{A}$.

$$
(i i) \chi_{A} (x) = x^{n} - \operatorname{Tr} (A) x^{n - 1} + \dots + (-1)^{n} \det (A).
$$

(iii) Deux matrices semblables de $\mathcal{M}_{n}(\mathbf{K})$ ont le même polynôme caractéristique, par conséquent elles ont le même spectre, la même trace et le même déterminant.

(iv) Le polynôme caractéristique d'un endomorphisme $f$ de $E$ est égal au polynôme caractéristique de sa matrice dans n'importe quelle base de $E$. En effet, deux matrices d'un même endomorphisme dans deux bases de $E$ sont semblables et par conséquent elles ont le même polynôme caractéristique.

(v) Une matrice de $\mathcal{M}_{n}(\mathbf{K})$ et sa transposée ont le même polynôme caractéristique, elles ont donc le même spectre.

### [S3.5] Liens entre spectre, trace et déterminant

Supposons $\chi_A(x) = \prod_{i=1}^{n}(x - \lambda_i)$ où les valeurs propres $\lambda_i$ peuvent être éventuelle-ment égales. Alors :

$$
\det (A) = \prod_{i = 1}^{n} \lambda_{i} \quad \text { et } \quad \operatorname{Tr} (A) = \sum_{i = 1}^{n} \lambda_{i}.
$$

## L28 p. 2, lignes 57-73
Point méthode Pour rechercher les éléments propres d'un endomorphisme $u$ (valeurs propres et sous-espaces propres associés) on peut résoudre l'équation $u(x) = \lambda x$ appelée équation aux éléments propres.

### Ex. 1. Endomorphismes remarquables

Homothétie. Tout vecteur non nul est vecteur propre de l'homothétie $\lambda \mathrm{Id}_E$ pour la valeur propre $\lambda$. Par suite, si $E \neq \{0\}$, cette homothétie admet $\lambda$ pour unique valeur propre et le sous-espace propre associé est $E$. Rappelons la réciproque classique suivante (cf. exercice 2.15 de la page 75): si $u$ est un endomorphisme de $E$ tel que $\forall x \in E \quad \exists \lambda \in \mathbb{K} \quad u(x) = \lambda x$, alors $u$ est une homothétie.

Rotation. On a vu dans le chapitre précédent (cf. exemple 22 de la page 57) qu'une rotation du plan euclidien IR $^{2}$ d'angle non multiple de π ne stabilisait aucune droite. Elle n'a donc ni valeur propre, ni vecteur propre.

Projection. Soit $p \in \mathcal{L}(E)$ un projecteur.

Si $\lambda$ est une valeur propre non nulle, alors $E_{\lambda}(p) \subset \operatorname{Im} p$ (voir « lien avec l'image » ci-dessus) donc $\lambda = 1$ puisque $p$ coïncide avec l'identité sur son image. Il ne peut donc y avoir que deux valeurs propres, 0 et 1, avec :

$$
E_{0} (p) = \operatorname{Ker} p \qquad \text {et} \qquad E_{1} (p) = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \operatorname{Im} p.
$$

## L28 p. 8, lignes 405-685
La démonstration est similaire pour les matrices.

<!-- p. 10 -->
### II Polynôme caractéristique

### 1 Polynôme caractéristique d'une matrice

Soit $A\in \mathcal{M}_n(\mathbb{K})$

Par définition, $\lambda \in \mathbb{K}$ est valeur propre de $A \in \mathcal{M}_n(\mathbb{K})$ si, et seulement si, la matrice $A - \lambda I_n$ est non inversible donc si, et seulement si, det $(\lambda I_n - A) = 0$.

Comme le déterminant d'une matrice est une fonction polynomiale en ses coefficients et que les coefficients de $\lambda I_{n} - A$ sont polynomiaux en $\lambda$, on en déduit que det $(\lambda I_{n} - A)$ est polynomiale en $\lambda$. Cela permet de poser la définition suivante.

### Définition 4

On appelle polynôme caractéristique de $A$, et l'on note $\chi_{A}$, l'unique polynôme tel que :

$$
\forall \lambda \in \mathbb {K} \quad \chi_{A} (\lambda) = \det \left(\lambda I_{n} - A\right).
$$

### Remarques

- Il y a bien unicité d'un tel polynôme. En effet, $\mathbb{K}$ étant un sous-corps de $\mathbb{C}$, il contient $\mathbb{Q}$, qui est infini, et donc deux polynômes ayant même fonction polynomiale associée sont égaux.

- Par abus, on note parfois $\chi_A(X) = \det (XI_n - A)$ que l'on peut considérer comme déterminant d'une matrice à coefficients dans le corps $\mathbb{K}(X)$ des fractions rationnelles. Il s'agit d'un léger abus dans le cadre du programme. En effet, on a défini uniquement le déterminant d'une matrice à coefficients dans un sous-corps de $\mathbb{C}$.

- Si $A \in \mathcal{M}_n(\mathbb{R})$, son polynôme caractéristique $\chi_A$ est identique que l'on considère $A$ comme une matrice réelle ou comme une matrice complexe.

Ex. 13. On a $\chi_A = \chi_{AT}$. En effet, pour tout $\lambda \in \mathbb{K}$, on a :

$$
\chi_{A^{T}} (\lambda) = \det \left(\lambda I_{n} - A^{T}\right) = \det \left((\lambda I_{n} - A)^{T}\right) = \det \left(\lambda I_{n} - A\right) = \chi_{A} (\lambda).
$$

### Proposition 14

Le polynôme caractéristique $\chi_{A}$ est un polynôme unitaire de degré $n$ et l'on a :

$$
\chi_{A} = X^{n} - (\operatorname{tr} A) X^{n - 1} + \dots + (-1)^{n} \det A.
$$

.Démonstration page 123.

Principe de démonstration. Rappelons que, si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$, on a :

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} \dots a_{\sigma (n), n} \quad \left(\varepsilon (\sigma) \text { représente la signature de } \sigma\right).
$$

On remarque que $\lambda \mapsto \det(\lambda I_n - A) - \prod_{i=1}^{n} (\lambda - a_{i,i})$ est une fonction polynomiale de degré strictement inférieur à $n-1$.

<!-- p. 11 -->
### Chapitre 3. Réduction des endomorphismes

### Point méthode

Le polynôme caractéristique de $A \in \mathcal{M}_{2}(\mathbb{K})$ est $X^{2} - (\operatorname{tr} A)X + \det A$.

### Remarques

- Lorsque $n \geqslant 3$, les autres coefficients du polynôme caractéristique n'ont pas été explicités, car il n'ont pas d'expression aussi simple.

- Rappelons que, par convention, un déterminant de taille nulle est égal à 1.

Pour $n=0$, on a donc $\chi_{A}=1$ et il s'agit bien d'un polynôme unitaire de degré 0.

### Proposition 15

Deux matrices semblables ont même polynôme caractéristique.

Démonstration. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $P \in \mathcal{GL}_{n}(\mathbb{K})$. On a, pour tout $\lambda \in \mathbb{K}$ :

$$
\chi_{P^{-1} A P} (\lambda) = \det \left(\lambda I_{n} - P^{-1} A P\right) = \det \left(P^{-1} \left(\lambda I_{n} - A\right) P\right) = \det \left(\lambda I_{n} - A\right) = \chi_{A} (\lambda)
$$

Ex. 14. Soit $(A, B) \in \mathcal{M}_n(\mathbb{K})^2$. Montrons que $\chi_{AB} = \chi_{BA}$.

- Dans le cas où $A$ est inversible, les matrices $AB$ et $BA$ sont semblables d'après l'égalité $AB = A(BA)A^{-1}$. Elles ont donc même polynôme caractéristique.

- Dans le cas général, pour $t \in \mathbb{K}$, posons $A_t = A - tI_n$.

Le polynôme $\chi_{A}$ étant non nul, il admet un nombre fini de racines, donc il y a une infinité de scalaires $t$ pour lesquels $A_{t}$ est inversible. Pour de tels $t$, on a donc $\chi_{A_{t}B} = \chi_{BA_{t}}$.

Fixons $\lambda \in \mathbb{IK}$, on a donc $\det(A_t B - \lambda I_n) = \det(BA_t - \lambda I_n)$ pour une infinité de scalaires $t$. Comme les deux fonctions :

$$
t \mapsto \det (A_{t} B - \lambda I_{n}) \quad \text { et } \quad t \mapsto \det (B A_{t} - \lambda I_{n})
$$

sont polynomiales (les coefficients des matrices $A_{t}B - \lambda I_{n}$ et $BA_{t} - \lambda I_{n}$ sont polynomiaux en $t$ ) et qu'elles coïncident sur un ensemble infini, les polynômes associés sont égaux et donc en particulier ont la même valeur en 0, ce qui donne $\det(AB - \lambda I_{n}) = \det(BA - \lambda I_{n})$.

### 2 Exemples de calculs de polynômes caractéristiques

Ex. 15. Si M est une matrice triangulaire supérieure par blocs de la forme $\left(\begin{array}{cc}A & C \\ 0 & D\end{array}\right)$, alors son polynôme caractéristique est $\chi_{M} = \chi_{A}\chi_{D}$ puisqu'un calcul par blocs donne :

$$
\forall \lambda \in \mathbb {K} \quad \chi_{M} (\lambda) = \det \left( \begin{array}{cc} \lambda I_{p} - A & -C \\ 0 & \lambda I_{q} - D \end{array} \right) = \chi_{A} (\lambda) \chi_{D} (\lambda).
$$

Ce résultat se généralise à toute matrice triangulaire (supérieure ou inférieure) par blocs : le polynôme caractéristique est le produit des polynômes caractéristiques des blocs diagonaux.

En particulier, pour des blocs de taille 1, on obtient le résultat suivant.

En particulier, pour des blocs de taille 1, on obtient le résultat suivant.

<!-- p. 12 -->
Proposition 16

Si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de diagonale $(\alpha_1, \ldots, \alpha_n)$, alors son polynôme caractéristique est $\prod_{k=1}^{n} (X - \alpha_k)$.

Ex. 16. Polynôme caractéristique d'une matrice compagnon. Soit $(a_0, \ldots, a_{n-1}) \in \mathbb{K}^n$ et :

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & a_{0} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}).
$$

Soit $\lambda\in\mathbb{IK}$. Calculons, pour commencer, le déterminant de :

$$
A - \lambda I_{n} = \left( \begin{array}{ccccc} - \lambda & 0 & \dots & 0 & a_{0} \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} - \lambda \end{array} \right).
$$

Par l'opération $L_{1} \leftarrow L_{1} + \lambda L_{2} + \cdots + \lambda^{n-1} L_{n}$ (qui conserve le déterminant comme suite de transvections), la matrice $A - \lambda I_{n}$ se transforme en :

$$
\left( \begin{array}{ccccc} 0 & 0 & \dots & 0 & \alpha \\ 1 & -\lambda & \ddots & \vdots & a_{1} \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n - 2} \\ 0 & \dots & 0 & 1 & a_{n - 1} - \lambda \end{array} \right)
$$

$\alpha = a_0 + a_1\lambda + \cdots + a_2\lambda^{n-2} + a_{n-1}\lambda^{n-1} - \lambda^n.$

Un développement suivant la première ligne donne alors $(-1)^{n}\chi_{A}(\lambda)=\det(A-\lambda I_{n})=(-1)^{n+1}\alpha$. Le polynôme caractéristique de A est donc $\chi_{A}=X^{n}-a_{n-1}X^{n-1}-\cdots-a_{0}$.

Point méthode Comme on l'a fait dans l'exemple précédent, il est parfois plus intéressant de calculer $\det(A-\lambda I_{n})=(-1)^{n}\chi_{A}(\lambda)$ plutôt que $\det(\lambda I_{n}-A)=\chi_{A}(\lambda)$.

### 3 Polynôme caractéristique et spectre

Proposition 17

Un scalaire $\lambda\in\mathbb{K}$ est une valeur propre de $A$ si, et seulement s'il est racine du polynôme caractéristique de $A$.

Démonstration. Un scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n \notin \mathcal{GL}_n(\mathbb{K})$, c'est-à-dire si, et seulement si, $\det(A - \lambda I_n) = 0$.

Comme det $(A - \lambda I_{n}) = (-1)^{n} \chi_{A}(\lambda)$, on en déduit le résultat.

<!-- p. 13 -->
### Chapitre 3. Réduction des endomorphismes

Remarque Comme on sait que le polynôme caractéristique d'une matrice de taille n est de degré n (proposition 14 de la page 101), cela permet donc de retrouver qu'une matrice carrée de taille n a au plus n valeurs propres.

Ex. 17. Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

Ex. 17. Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

Point méthode La proposition 17 de la page précédente montre l'importance pratique d'obtenir, dans la mesure du possible, le polynôme caractéristique sous forme factorisée. On réalise dans les cas concrets cet objectif en calculant le déterminant de $A - \lambda I_{n}$ par opérations élémentaires afin (suivant les cas) :

- de faire apparaître des facteurs communs dans les lignes ou les colonnes,

- de se ramener à une matrice triangulaire (au moins en partie).

Ex. 18. Déterminons le spectre de $A = \left( \begin{array}{ccc}3 & 5 & -6\\ 4 & 7 & -9\\ 3 & 6 & -7 \end{array} \right)$

Commençons par remarquer que $A\left(\begin{array}{l}1\\ 1\\ 1\end{array}\right)=2\left(\begin{array}{l}1\\ 1\\ 1\end{array}\right)$, ce qui montre que 2 est valeur propre

et que la somme des colonnes de $A - 2I_{3}$ est nulle. Cela incite, dans le calcul du polynôme caractéristique, à ajouter à une colonne la somme des autres.

Soit $\lambda\in\mathbb{C}$. Ajoutons donc à la dernière colonne de $A-\lambda I_{3}$ la somme des deux autres pour pouvoir factoriser par $2-\lambda$ :

$$
\det (A - \lambda I_{3}) = \left| \begin{array}{ccc} 3 - \lambda & 5 & 2 - \lambda \\ 4 & 7 - \lambda & 2 - \lambda \\ 3 & 6 & 2 - \lambda \end{array} \right| = (2 - \lambda) \left| \begin{array}{ccc} 3 - \lambda & 5 & 1 \\ 4 & 7 - \lambda & 1 \\ 3 & 6 & 1 \end{array} \right|.
$$

Cela donne ensuite, par les opérations élémentaires $L_{1} \leftarrow L_{1} - L_{3}$ et $L_{2} \leftarrow L_{2} - L_{3}$ :

$$
\begin{array}{r l} & {\det (A - \lambda I_{3}) = (2 - \lambda) \left| \begin{array}{ccc} {-\lambda} & {-1} & {0} \\ {1} & {1 - \lambda} & {0} \\ {3} & {6} & {1} \end{array} \right| = (2 - \lambda) \left| \begin{array}{cc} {-\lambda} & {-1} \\ {1} & {1 - \lambda} \end{array} \right|} \\ & {\qquad \qquad \qquad \qquad \qquad \qquad = (2 - \lambda) (\lambda^{2} - \lambda + 1).} \end{array}
$$

On a donc $\operatorname{Sp}_{\mathbb{C}}(A) = \{2, -j, -j^2\}$ et $\operatorname{Sp}_{\mathbb{R}}(A) = \{2\}$.

Remarque Soit $A \in \mathcal{M}_n(\mathbb{K})$, avec $n \in \mathbb{N}^*$.

En utilisant la proposition 17 de la page précédente, on voit que :

- si $\mathbb{K} = \mathbb{C}$, alors $A$ a au moins une valeur propre, d'après le théorème de d'Alembert-Gauss,

- si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $A$ a au moins une valeur propre réelle d'après le théorème des valeurs intermédiaires.

<!-- p. 14 -->
### 4 Polynôme caractéristique d'un endomorphisme

Dans toute cette section, on suppose E de dimension finie n et l'on considère un endomorphisme u de E.

Définition 5

On appelle polynôme caractéristique de $u$, et l'on note $\chi_{u}$, l'unique polynôme vérifiant : $\forall \lambda \in \mathbb{K} \quad \chi_{u}(\lambda) = \det (\lambda \operatorname{Id}_{E} - u)$, c'est-à-dire le polynôme caractéristique de sa matrice dans n'importe quelle base.

En particulier, si u est l'endomorphisme canoniquement associé à la matrice A, alors $\chi_{u} = \chi_{A}$.

Attention La notion de polynôme caractéristique d'un endomorphisme n'a aucun sens si $E$ n'est pas de dimension finie.

$$
u \in \mathcal {L} (E)
$$

Ex. 19. Soit $u\in\mathcal L(E)$ de rang 1

Pour calculer son polynôme caractéristique, écrivons sa matrice dans une base bien choisie. Complétons une base de Im u en une base de E. Dans une telle base, la matrice de u a la forme triangulaire :

$$
\left( \begin{array}{cccc} \alpha_{1, 1} & \ldots & \ldots & \alpha_{1, n} \\ 0 & \ldots & \ldots & 0 \\ \vdots & & & \vdots \\ 0 & \ldots & \ldots & 0 \end{array} \right).
$$

Son polynôme caractéristique est donc $X^{n-1}(X-\alpha_{1,1})$ et comme $\alpha_{1,1}$ est la trace de u, on obtient :

$$
\chi_{u} (X) = X^{n - 1} \left(X - \operatorname{tr} u\right).
$$

Proposition 18

Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, c'est une racine du polynôme caractéristique de $u$.

Démonstration. Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, $u - \lambda \operatorname{Id}_E$ n'est pas inversible, c'est-à-dire :

$$
\chi_{u} (\lambda) = \det (\lambda \operatorname{Id}_{E} - u) = 0.
$$

### Remarques

- On retrouve le fait qu'un endomorphisme d'un espace vectoriel de dimension $n$ a au plus $n$ valeurs propres distinctes.

- Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \neq 0$.

D'après la remarque de la page ci-contre :

\* si $\mathbb{K} = \mathbb{C}$, alors $u$ a au moins une valeur propre,

\* si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $u$ a au moins une valeur propre.

Attention Comme le montre l'exemple 4 de la page 94, en dimension infinie, un endomorphisme d'un C-espace vectoriel n'admet pas nécessairement de valeur propre.

<!-- p. 15 -->
### Chapitre 3. Réduction des endomorphismes

### Proposition 19

Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors le polynôme caractéristique de l'endomorphisme induit par $u$ sur $F$ divise $\chi_{u}$.

## L28 p. 15, lignes 733-771
Démonstration. Notons $n(\lambda)$ la dimension du sous-espace propre $E_{\lambda}(u)$.

Comme $E_{\lambda}(u)$ est non réduit à $\{0\}$, on a $1 \leqslant n(\lambda)$. De plus, $E_{\lambda}(u)$ est stable par $u$ et l'endomorphisme induit par $u$ sur $E_{\lambda}(u)$ est l'homothétie $\lambda \operatorname{Id}_{E_{\lambda}(u)}$ ; son polynôme caractéristique vaut donc $(X - \lambda)^{n(\lambda)}$. D'après la proposition 19, il divise $\chi_u(X)$, ce qui donne $n(\lambda) \leqslant m(\lambda)$.

<!-- p. 16 -->

Ex. 20. Si u est de rang inférieur ou égal à r, le polynôme $\chi_{u}$ est divisible par $X^{n-r}$, puisque le noyau $\operatorname{Ker} u = E_{0}(u)$ est de dimension supérieure ou égale à n - r.

Ex. 21. Ainsi, le polynôme caractéristique de la matrice :

$$
A = \left( \begin{array}{cc} & \alpha_{1} \\ 0 & \vdots \\ & \alpha_{n - 1} \\ \hline \alpha_{1} \dots \alpha_{n - 1} & 0 \end{array} \right)
$$

de rang inférieur ou égal à 2 est de la forme :

$$
\chi_{A} = X^{n - 2} \left(X^{2} + a X + b\right).
$$

Comme la trace de $A$ est nulle, on en déduit $a=0$, mais la valeur de $b$ n'est pas facile à trouver de cette façon. Nous allons donc procéder autrement.

Supposons les $\alpha_{i}$ non tous nuls (sinon, $A=0$ et $\chi_{A}=X^{n}$ ). En notant $(e_{1},\ldots,e_{n})$ la base canonique de $\mathbb{IK}^{n}$, une base de l'image de l'endomorphisme $u$ canoniquement associé à $A$ est donnée par les vecteurs $e_{n}$ et $e_{0}=u(e_{n})=\sum_{i=1}^{n-1}\alpha_{i}e_{i}$. Complétons $(e_{n},e_{0})$ en une base $\mathcal{B}$ de $E$. On a $u(e_{0})=\sum_{i=1}^{n-1}\alpha_{i}u(e_{i})=\sum_{i=1}^{n-1}\alpha_{i}^{2}e_{n}$, donc en posant $\beta=\sum_{i=1}^{n-1}\alpha_{i}^{2}$, la matrice de $u$ dans $\mathcal{B}$ est de la forme:

$$
M = \left( \begin{array}{cc} 0 & \beta \\ 1 & 0 \end{array} \bigg | \begin{array}{c} * \\ \hline 0 \end{array} \right).
$$

On a donc $\chi_A = \chi_u = \chi_M = X^{n-2}(X^2 - \beta)$.

### Çorollaire 21

Si $\lambda$ est valeur propre simple de $u$, alors $\dim E_{\lambda}(u) = 1$.

Remarque Le spectre de $u$ est, par définition, l'ensemble des racines de $\chi_{u}$ dans $\mathbb{K}$. Comme dans le cas des polynômes, on distinguera soigneusement les notions d'ensemble et de liste des valeurs propres de $u$.

## L28 p. 17, lignes 832-862
$$
\operatorname{tr} u = \sum_{i = 1}^{p} m (\lambda_{i}) \lambda_{i} \quad \text { et } \quad \det u = \prod_{i = 1}^{p} \lambda_{i}^{m (\lambda_{i})}.
$$

### Remarques

- Tout endomorphisme d'un espace vectoriel complexe de dimension finie a un polynôme caractéristique scindé puisque tout polynôme non nul de $\mathbb{C}[X]$ est scindé.

- Il existe des endomorphismes d'espace vectoriel réel de dimension finie dont le polynôme caractéristique n'est pas scindé.

Par exemple, la rotation d'angle $\theta \not\equiv 0$ [π] du plan euclidien $\mathbb{R}^2$, de matrice, dans la base canonique :

$$
R (\theta) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)
$$

a pour polynôme caractéristique :

$$
X^{2} - 2 X \cos \theta + 1.
$$

Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

<!-- p. 18 -->
### III Diagonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions et premières propriétés

## L28 p. 28, lignes 1380-1418
Principe de démonstration.

- Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

- Pour la réciproque, on procède par récurrence, à l'aide du point méthode de la page 116.

Proposition 14 Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$. Le déterminant de la matrice $(\lambda I_n - A)$ étant donné par :

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \left(\lambda \delta_{\sigma (1), 1} - a_{\sigma (1), 1}\right) \dots \left(\lambda \delta_{\sigma (n), n} - a_{\sigma (n), n}\right),
$$

la fonction $\lambda\mapsto\det\left(\lambda I_{n}-A\right)$ est polynomiale de degré inférieur ou égal à $n$.

Soit $\sigma\in S_{n}$ différente de l'identité. Il existe alors au moins deux éléments distincts $i$ et $j$ de $[1,n]$ tels que $\delta_{\sigma(i),i}$ et $\delta_{\sigma(j),j}$ soient nuls et le terme :

$$
\varepsilon (\sigma) \left(X \delta_{\sigma (1), 1} - a_{\sigma (1), 1}\right) \dots \left(X \delta_{\sigma (n), n} - a_{\sigma (n), n}\right)
$$

est de degré inférieur ou égal à $n-2$. Les termes de degré $n$ et $n-1$ de $\chi_{A}$ sont donc ceux du produit qui correspond à $\sigma=\mathrm{Id}_{[1,n]}$ :

$$
\left(X - a_{1, 1}\right) \dots \left(X - a_{n, n}\right),
$$

soit respectivement $X^{n}$ et $-(a_{1,1}+\cdots+a_{n,n})X^{n-1}=-\operatorname{tr}(A)X^{n-1}$.

On obtient finalement le terme constant de $\chi_{A}$ en évaluant en 0.

Proposition 19 Soit p la dimension de F et $\mathcal{B} = (e_{1}, \ldots, e_{n})$ une base de E adaptée à F, c'est-à-dire telle que $\mathcal{B}_{\mathcal{F}} = (e_{1}, \ldots, e_{p})$ soit une base de F.

La matrice de u dans B est alors de la forme $\left(\begin{array}{cc}A & B \\ 0 & D\end{array}\right)$, où A est la matrice de $u_{F}$ dans la base $B_{F}$. Le polynôme caractéristique de u, égal à $\chi_{A}\chi_{D}$ (cf. exemple 15 de la page 102), est donc divisible par le polynôme caractéristique $\chi_{A}$ de $u_{F}$.

<!-- p. 33 -->
### Chapitre 3. Réduction des endomorphismes
