# Dossier de la partie I

## Plan

I. Polynômes d'endomorphismes et sous-espaces stables
  A. Polynômes d'endomorphismes et de matrices
    1. Définition de P(u) et de P(A)
    2. Produit, commutation et morphisme d'algèbres
    3. Matrices diagonales, triangulaires et semblables
    4. L'algèbre K[u]
  B. Sous-espaces stables
    1. Définition et endomorphisme induit
    2. Matrice dans une base adaptée
    3. Déterminants par blocs et polynôme caractéristique de l'induit
    4. Commutation et stabilité
    5. Stabilité et polynômes d'endomorphismes
II. Polynômes annulateurs et polynôme minimal
III. Théorème de Cayley-Hamilton
IV. Lemme des noyaux et diagonalisation
V. Trigonalisation, sous-espaces caractéristiques et décomposition de Dunford

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base | $\mathbb{K}$ | |
| global | endomorphisme étudié | $u$ | f (L16, L22) |
| global | second endomorphisme | $v$ | g (L16) |
| global | dimension de l'espace E | $n$ | |
| global | identité de E | $\mathrm{id}_E$ | Id_E (L24, L25) |
| global | ensemble des endomorphismes de E | $\mathcal{L}(E)$ | |
| global | polynômes quelconques | $P, Q$ | |
| global | polynômes en u | $\mathbb{K}[u]$ | |
| global | polynôme minimal | $\pi_u$ et $\pi_A$ | μ_f (L16), Π_u (L25) |
| global | polynôme caractéristique, unitaire | $\chi_u$ et $\chi_A$ | |
| global | endomorphisme induit sur F stable | $u_F$ | f restreint à F (L16), u restreint à F (L17), û (L25) |
| global | valeurs propres distinctes de u | $\lambda_1, \ldots, \lambda_r$ | |
| global | sous-espace propre | $E_\lambda(u)$ | |
| global | multiplicité de λ_i dans le polynôme caractéristique | $m_i$ | m(λ) (L22, L24) |
| global | exposant de X-λ_i dans le polynôme minimal | $d_i$ | k_i (L16), n(λ) (L24) |
| global | trace | $\mathrm{tr}$ | Tr (L25) |
| global | transposée | $A^\top$ | A^T (L24) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | convention : χ_A = det(XI_n - A), unitaire. L16 utilise det(A - XI_n) : supprimer les signes (-1)^n et ± dans ses calculs |
| D2 | toutes | - | polynôme minimal noté π_u ou π_A ; tout résultat est donné pour u, puis en une phrase pour les matrices |
| D3 | toutes | - | éléments propres, polynôme caractéristique, diagonalisation et trigonalisation sont supposés connus : ils ont leur propre cours (Réduction des endomorphismes et des matrices). Un rappel d'une phrase suffit, sans preuve |

## Programme officiel (pour latex/attendus.tex)

## Programme PT (lignes 289-294)

```
b) Sous-espaces stables

Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
phisme induit. Matrice dans une base adaptée.                      cielle par blocs en termes de stabilité d’un sous-espace
                                                                   et, inversement, traduire cette stabilité sous forme matri-
                                                                   cielle.
```

## Programme PT (lignes 374-450)

```
C - Réduction des endomorphismes et des matrices carrées

Après avoir introduit le vocabulaire des éléments propres en dimension quelconque, cette partie s’intéresse de manière
plus approfondie au cas de la dimension finie, et à la question de la diagonalisabilité d’un endomorphisme ou d’une
matrice carrée.
Tout développement sur les polynômes d’endomorphisme est hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Éléments propres d’un endomorphisme, d’une matrice carrée

Droite stable par un endomorphisme.
Valeur propre, vecteur propre (non nul), sous-espace               Équation aux éléments propres f (x) = ∏x.
propre d’un endomorphisme en dimension quelconque.
Spectre d’un endomorphisme en dimension finie.                     Notation Sp( f ).
La somme d’une famille finie de sous-espaces propres               Toute famille de vecteurs propres associés à des valeurs
d’un endomorphisme est directe.                                    propres distinctes est libre.
Valeur propre, vecteur propre, sous-espace propre et               Équation aux éléments propres AX = ∏X .
spectre d’une matrice carrée.                                      Notation Sp(A).

b) Polynôme caractéristique

Pour A 2 Mn (K), la fonction x 7! det(x I n ° A) est polyno-       La démonstration n’est pas exigible pour n    4.
miale, unitaire, de degré n.
Polynôme caractéristique d’une matrice carrée, d’un en-            Notations ¬ A , ¬ f .
domorphisme d’un espace vectoriel de dimension finie.
Les valeurs propres d’un endomorphisme de dimension
finie sont les racines de son polynôme caractéristique.
Multiplicité d’une valeur propre. Majoration de la dimen-          Deux matrices semblables ont le même polynôme carac-
sion d’un sous-espace propre par la multiplicité.                  téristique, donc les mêmes valeurs propres avec mêmes
                                                                   multiplicités.

c) Endomorphismes et matrices diagonalisables

Un endomorphisme d’un espace vectoriel de dimension                Interprétation : existence d’une base de vecteurs propres.
finie est dit diagonalisable s’il existe une base dans la-         Cas des projecteurs, des symétries.
quelle sa matrice est diagonale.
Une matrice carrée est dite diagonalisable si elle est sem-        Interprétation en termes d’endomorphisme.
blable à une matrice diagonale.                                    Calcul des puissances d’une matrice diagonalisable.
                                                                   Dans la pratique des cas numériques, on se limite à n = 2
                                                                   ou n = 3.
Un endomorphisme d’un espace vectoriel E de dimen-
sion finie est diagonalisable si et seulement si la somme
de ses sous-espaces propres est égale à E , si et seulement
si la somme des dimensions de ses sous-espaces propres
est égale à la dimension de E .
Un endomorphisme est diagonalisable si et seulement si
son polynôme caractéristique est scindé sur K et si, pour
toute valeur propre, la dimension du sous-espace propre
associé est égale à sa multiplicité.
Un endomorphisme d’un espace vectoriel de dimen-                   Cas où ¬ f est scindé à racines simples.
sion n ayant n valeurs propres distinctes est diagona-             Traduction matricielle des résultats précédents relatifs
lisable.                                                           aux endomorphismes.

d) Endomorphismes et matrices trigonalisables

Un endomorphisme d’un espace vectoriel de dimension
finie est dit trigonalisable s’il existe une base dans laquelle
sa matrice est triangulaire.
Une matrice carrée est dite trigonalisable si elle est sem-
blable à une matrice triangulaire.
Un endomorphisme est trigonalisable si et seulement si             La démonstration est hors programme.
son polynôme caractéristique est scindé.                           Traduction matricielle.



C ONTENUS                                               C APACITÉS & C OMMENTAIRES
Toute matrice de Mn (C) est trigonalisable.                        Aucune technique de trigonalisation effective n’est au
                                                                   programme.
                                                                   Expressions du déterminant et de la trace d’un endomor-
                                                                   phisme trigonalisable, d’une matrice trigonalisable en
                                                                   fonction de ses valeurs propres.
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L16:l1-743 | E est de dimension finie, K = Q, R ou C, χ_A = det(A-XI_n) dans cette source |
| L17:l17-735 | E est de dimension finie n, u est un endomorphisme de E |
| L24:l173-555 | E est de dimension finie n, A est dans M_n(K) |
| L28:l173-555 | E est de dimension finie n, A est dans M_n(K) |
| L25:l27-388 | K = R ou C |

## Énoncés des autres parties (pour les renvois)

R42 Une matrice triangulaire est annulée par le produit des X-λ_
R43 En dimension finie, il existe un polynôme annulateur non nul
R45 Tout multiple d'un annulateur est annulateur ; il en existe
R46 Le pgcd de deux annulateurs est annulateur, par Bézout
R48 Rappel : division euclidienne des polynômes
R49 Polynôme minimal π_u : existence, unicité, il divise tous le
R50 P(u) = 0 ssi π_u divise P
R55 Polynôme minimal d'une projection, d'une symétrie, d'un nilp
R56 Polynôme minimal d'une matrice diagonale
R57 Deux matrices semblables ont même polynôme minimal
R59 Polynôme minimal d'une matrice diagonale par blocs : ppcm de
R60 Le polynôme minimal de l'endomorphisme induit sur F stable n
R61 Si d est le degré de π_u, (id_E, u, …, u^(d-1)) est une base
R62 Si u(x) = λx alors P(u)(x) = P(λ)x ; de même pour les matric
R63 Si λ est valeur propre de u, P(λ) est valeur propre de P(u)
R64 Toute valeur propre de u est racine de tout polynôme annulat
R71 Les racines du polynôme minimal sont exactement les valeurs
R78 Si A est inversible, A^-1 est un polynôme en A
R79 Théorème de Cayley-Hamilton : χ_u(u) = 0 et χ_A(A) = 0
R84 Polynôme caractéristique d'une matrice compagnon
R86 Le polynôme minimal divise le polynôme caractéristique, donc
R87 Si χ_u = ∏(X-λ_i)^(m_i), alors π_u = ∏(X-λ_i)^(d_i) avec 1 ≤
R95 u nilpotent ssi χ_u = X^n (dim E = n) ; de même pour A de M_
R97 L'indice de nilpotence est au plus dim E
R98 Lemme des noyaux pour deux polynômes premiers entre eux
R99 Lemme des noyaux pour des polynômes deux à deux premiers ent
R100 Si de plus P annule u, E est somme directe des Ker P_i(u), s
R101 Les sous-espaces propres sont en somme directe, par le lemme
R102 Le projecteur sur Ker P_i(u) parallèlement à la somme des au
R107 Scindé ssi la somme des multiplicités des racines vaut le de
R109 u est diagonalisable ssi il possède un annulateur scindé à r
R110 u est diagonalisable ssi son polynôme minimal est scindé à r
R116 A est diagonalisable ssi sa transposée l'est
R119 Matrice M de rang 1 : M^2 = tr(M)M ; M diagonalisable ssi tr
R120 L'endomorphisme induit par un diagonalisable sur F stable no
R121 Si M triangulaire par blocs est diagonalisable, ses blocs di
R124 u est trigonalisable ssi il possède un annulateur scindé ; d
R125 u est trigonalisable ssi son polynôme minimal est scindé
R126 u nilpotent ssi trigonalisable à valeurs propres toutes null
R128 Si χ_u est scindé, E est somme directe des Ker (u-λ_i id_E)^
R130 F_λ est stable par u ; u y induit la somme d'une homothétie
R131 Si u et v commutent, les sous-espaces caractéristiques de u
R132 La dimension de F_λ est la multiplicité de λ
R134 F_i = Ker (u-λ_i id_E)^(d_i) où d_i est l'exposant de X-λ_i
R135 Sous-espaces propres et caractéristiques confondus ssi u est
R136 Si un polynôme scindé annule u, E est somme directe de sous-
R137 Matrice semblable à une matrice diagonale par blocs triangul
R141 Le commutant est une sous-algèbre de L(E) qui contient K[u]
R142 Commutant d'un endomorphisme diagonalisable : endomorphismes
R143 Si u a n = dim E valeurs propres distinctes, son commutant e
R146 Décomposition de Dunford : u = d+n, d diagonalisable, n nilp
R148 Exponentielle de u par la décomposition de Dunford
R149 Réduction de Jordan

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Puissances d'un endomorphisme, u^0 = id_E et u^p∘u^q = u^(p+q) | définition | L25:l94-102 | I.A.1 | garder L25 |
| R2 | Polynôme d'endomorphisme P(u) | définition | L16:l34-48,L17:l43-53,L25:l104 | I.A.1 | mixte ; HP PT/PTSI |
| R3 | Polynôme de matrice P(A) | définition | L16:l12-24,L17:l43-53 | I.A.1 | mixte ; HP PT/PTSI |
| R4 | P(u)(x) a un sens, P(u(x)) n'en a pas | mise en garde | L17:l114-118 | I.A.1 | garder L17 ; HP PT/PTSI |
| R5 | Calcul de P(A) pour P = X^4-5X^2-2X+1 et A de taille 2 | exemple | L16:l26-32 | I.A.1 | garder L16 ; HP PT/PTSI |
| R6 | P(u) pour la rotation d'angle π/6 et P = X^11 | exemple | L16:l51-53 | I.A.1 | garder L16 ; HP PT/PTSI |
| R7 | P donne P(u) est un morphisme d'algèbres : linéarité, (PQ)(u) = P(u)∘Q(u), 1(u) = id_E ; même énoncé pour les matrices | théorème + preuve | L16:l55-71,L17:l55-57,L17:l60-70,L25:l109 | I.A.2 | mixte ; HP PT/PTSI |
| R8 | Morphisme d'algèbres pour les matrices, par développement du produit | preuve | L16:l73-83 | I.A.2 | autre preuve de R7 ; HP PT/PTSI |
| R9 | P(u) et Q(u) commutent ; P(A) et Q(A) commutent | corollaire | L16:l85-93 | I.A.2 | garder L16 ; HP PT/PTSI |
| R10 | Factorisation u+u^2 = u∘(id_E+u) | exemple | L25:l107 | I.A.2 | garder L25 ; HP PT/PTSI |
| R11 | Polynôme d'une matrice diagonale | propriété | L16:l95-111 | I.A.3 | à compléter : justification par les puissances d'une matrice diagonale ; HP PT/PTSI |
| R12 | Polynôme d'une matrice triangulaire : coefficients diagonaux P(λ_i) | propriété | L16:l114-128 | I.A.3 | à compléter : preuve (puissances d'une matrice triangulaire, linéarité) ; HP PT/PTSI |
| R13 | Si B = Q^-1AQ alors P(B) = Q^-1P(A)Q : P(A) et P(B) sont semblables | proposition + preuve | L17:l94-96,L17:l98-104,L16:l138 | I.A.3 | mixte ; HP PT/PTSI |
| R14 | Si M est la matrice de u dans une base, P(M) est celle de P(u) | remarque | L17:l98-104 | I.A.3 | garder L17 ; HP PT/PTSI |
| R15 | Si M est diagonalisable, P(M) l'est aussi | propriété | L17:l106-108 | I.A.3 | à compléter : preuve par R13 et R11 ; HP PT/PTSI |
| R16 | Ensembles K[u], K[M], K_n[u] et K_n[M] | définition | L17:l43-53,L17:l82,L25:l111 | I.A.4 | mixte ; HP PT/PTSI |
| R17 | K[u] et K[M] sont des algèbres commutatives | corollaire | L17:l72-80,L17:l60-70,L25:l111 | I.A.4 | mixte ; HP PT/PTSI |
| R18 | K[u] est la plus petite sous-algèbre de L(E) contenant u | propriété | L25:l111 | I.A.4 | à compléter : justification (stabilité par produit et combinaison linéaire) ; HP PT/PTSI |
| R19 | K[u] et K[M] sont de dimension finie si E l'est | corollaire | L17:l84-88 | I.A.4 | garder L17 ; HP PT/PTSI |
| R20 | Sous-espace stable par un endomorphisme | définition | L16:l144-154,L25:l31-33 | I.B.1 | mixte |
| R21 | Endomorphisme induit par u sur F stable | définition | L16:l246,L25:l35-37 | I.B.1 | mixte |
| R22 | Ne pas confondre l'endomorphisme induit et la restriction : ensemble d'arrivée F ou E | mise en garde | L25:l37 | I.B.1 | garder L25 |
| R23 | Les sous-espaces propres de u sont stables par u | exemple | L16:l156 | I.B.1 | garder L16 |
| R24 | Rotation d'axe vertical de R^3 : un plan et une droite stables | exemple | L16:l158-175 | I.B.1 | garder L16 |
| R25 | Une droite est stable par u ssi l'endomorphisme induit est une homothétie | proposition | L25:l129-131,L25:l39 | I.B.1 | à compléter : preuve |
| R26 | x est vecteur propre de u ssi x est non nul et engendre une droite stable | remarque | L25:l135 | I.B.1 | garder L25, ajouter x non nul |
| R27 | F est stable par u ssi la matrice de u dans une base adaptée à F est triangulaire par blocs ; le bloc A est la matrice de l'induit | proposition | L16:l177-197,L25:l46-56 | I.B.2 | mixte ; à compléter : preuve |
| R28 | E somme directe de E_1,…,E_p : tous stables ssi matrice diagonale par blocs dans une base adaptée ; blocs = matrices des induits | corollaire | L16:l199-207,L25:l58-64,L25:l67 | I.B.2 | mixte |
| R29 | Matrice de u diagonale dans une base ssi chaque droite Ke_i est stable | corollaire | L25:l69-71 | I.B.2 | garder L25 |
| R30 | Projecteur p et symétrie 2p-id_E : matrice diagonale dans une base adaptée à Ker p ⊕ Im p | exemple | L25:l73 | I.B.2 | garder L25 |
| R31 | Matrice de u triangulaire supérieure dans (e_1,…,e_n) ssi tous les Vect(e_1,…,e_i) sont stables ; suite de sous-espaces stables emboîtés | proposition | L25:l88-92,L24:l185-193,L28:l185-193 | I.B.2 | mixte |
| R32 | Déterminant d'une matrice triangulaire par blocs (deux blocs, puis k blocs) | proposition | L25:l75-77,L25:l79-83 | I.B.3 | garder L25 ; à compléter : preuve |
| R33 | Déterminant d'une matrice diagonale par blocs et déterminant de u quand les E_i sont stables | corollaire | L25:l85-86 | I.B.3 | garder L25 |
| R34 | Le polynôme caractéristique de l'endomorphisme induit sur F stable divise celui de u | proposition + preuve | L16:l248-254,L16:l256-270,L24:l420-422,L28:l420-422 | I.B.3 | mixte |
| R35 | Si u et v commutent, Ker v et Im v sont stables par u ; en particulier Ker u et Im u sont stables par u | proposition + preuve | L16:l230-234,L16:l236-240,L25:l41-44 | I.B.4 | mixte |
| R36 | Si u et v commutent, les sous-espaces propres de u sont stables par v | proposition + preuve | L24:l376-378,L17:l635-639,L28:l376-378 | I.B.4 | garder L24 |
| R37 | Si F est stable par u, F est stable par P(u) | lemme + preuve | L16:l211-213,L16:l215-228 | I.B.5 | garder L16 ; HP PT/PTSI |
| R38 | Im P(u) et Ker P(u) sont stables par u | théorème | L17:l110-112,L25:l123 | I.B.5 | mixte ; à compléter : preuve par R35, car P(u) et u commutent ; HP PT/PTSI |
| R39 | Im P(u) et Ker P(u) sont stables par Q(u) | propriété | L17:l120-122 | I.B.5 | à compléter : preuve (même raisonnement que R38) ; HP PT/PTSI |

# Extraits des sources

## L16 p. 1, lignes 4-278
Le but de ce chapitre est de démontrer le théorème de Cayley-Hamilton. C'est un résultat théorique important, qui affirme que le polynôme caractéristique d'une matrice annule cette matrice.

### 1. Polynôme de matrice, polynôme d'endomorphisme

On note $M_{n}(\mathbb{K})$ l'ensemble des matrices de taille $n \times n$ à coefficients dans K (K = Q, R ou C). Pour un K-espace vectoriel E, on note $\mathcal{L}(E)$ l'ensemble des applications linéaires de E dans E. Un élément $f \in \mathcal{L}(E)$ est un endomorphisme de E. Dans ce chapitre, E sera de dimension finie.

### 1.1. Définition

Polynôme de matrice.

Soit $A \in M_{n}(\mathbb{K})$ une matrice. À $X^{k}$, on associe $A^{k}$ ; à 1, on associe la matrice identité $I_{n}$. Plus généralement, pour un polynôme

$$
P (X) = a_{0} + a_{1} X + a_{2} X^{2} + \dots + a_{m} X^{m} \in \mathbb {K} [ X ],
$$

on définit la matrice :

$$
P (A) = a_{0} I_{n} + a_{1} A + a_{2} A^{2} + \dots + a_{m} A^{m} \in M_{n} (\mathbb {K})
$$

Exemple 1.

Soient $A=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ et $P(X)=X^{4}-5X^{2}-2X+1$. On calcule

$$
A^{2} = \left( \begin{array}{cc} 2 & -3 \\ -3 & 5 \end{array} \right) \qquad A^{4} = (A^{2})^{2} = \left( \begin{array}{cc} 13 & -21 \\ -21 & 34 \end{array} \right) \qquad P (A) = A^{4} - 5 A^{2} - 2 A + I_{2} = \left( \begin{array}{cc} 2 & -4 \\ -4 & 6 \end{array} \right)
$$

Polynôme d'endomorphisme.

Soit $f \in \mathcal{L}(E)$. À $X^k$, on associe $f^k$, c'est-à-dire $\underbrace{f \circ f \circ \cdots \circ f}_{k \text{occurrences}}$. À 1, on associe l'application identité

id $_{E}$. Plus généralement, pour un polynôme

$$
P (X) = a_{0} + a_{1} X + a_{2} X^{2} + \dots + a_{m} X^{m} \in \mathbb {K} [ X ],
$$

on définit l'endomorphisme :

$$
P (f) = a_{0} \mathrm{id}_{E} + a_{1} f + a_{2} f^{2} + \dots + a_{m} f^{m} \in \mathcal {L} (E)
$$

<!-- p. 2 -->
### Exemple 2.

Soit $f: \mathbb{R}^2 \to \mathbb{R}^2$ la rotation d'angle $\theta = \frac{\pi}{6}$ centrée à l'origine. Soit $P(X) = X^{11}$. Calculons $P(f)$. Pour $k \in \mathbb{Z}$, $f^k$ est la rotation d'angle $k\theta = \frac{k\pi}{6}$. Donc $P(f) = f^{11}$ est la rotation d'angle $\frac{11\pi}{6}$, qui est aussi la rotation d'angle $-\frac{\pi}{6}$. Ainsi $P(f) = f^{11} = f^{-1}$.

Les opérations avec les polynômes de matrices se comportent sans surprise.

Proposition 1.

Soient $A \in M_{n}(\mathbb{K})$ et $P, Q \in \mathbb{K}[X]$. Alors

$$
(P \times Q) (A) = P (A) \times Q (A).
$$

De même, pour $f \in \mathcal{L}(E)$, $(P \times Q)(f) = P(f) \circ Q(f)$. (Noter la composition.) Sachant en plus que, pour tous $\lambda, \mu \in \mathbb{K}$, $(\lambda P + \mu Q)(A) = \lambda P(A) + \mu Q(A)$, alors on dit en termes savants que l'application

$$
\begin{array}{r c l} \Phi_{A}: \mathbb {K} [ X ] & \longrightarrow & M_{n} (\mathbb {K}) \\ P (X) & \longmapsto & P (A) \end{array}
$$

est un morphisme d'algèbres ( $A \in M_{n}(\mathbb{K})$ est fixée).

Démonstration. Si $P(X) = a_{0} + a_{1}X + \cdots + a_{m}X^{m}$ et $Q(X) = b_{0} + b_{1}X + \cdots + b_{\ell}X^{\ell}$, alors

$$
(P Q) (X) = a_{0} b_{0} + (a_{0} b_{1} + a_{1} b_{0}) X + \dots
$$

Donc :

$$
\begin{array}{r l} & P (A) Q (A) = (a_{0} I_{n} + a_{1} A + \dots) (b_{0} I_{n} + b_{1} A + \dots) \\ & \qquad = a_{0} b_{0} I_{n} + (a_{0} b_{1} + a_{1} b_{0}) A + \dots \\ & \qquad = (P Q) (A). \end{array}
$$

Remarque (importante).

En particulier, pour tous $P, Q \in \mathbb{K}[X]$, les matrices $P(A)$ et $Q(A)$ commutent :

$$
P (A) Q (A) = Q (A) P (A).
$$

De même, les endomorphismes $P(f)$ et $Q(f)$ commutent.

### 1.2. Exemples

Exemple 3 (Polynôme d'une matrice diagonale).

Pour

$$
D = \left( \begin{array}{cccc} \lambda_{1} & 0 & \dots & 0 \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right)
$$

on a :

$$
P (D) = \left( \begin{array}{cccc} P (\lambda_{1}) & 0 & \dots & 0 \\ 0 & P (\lambda_{2}) & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & P (\lambda_{n}) \end{array} \right)
$$

quel que soit le polynôme $P(X) \in \mathbb{K}[X]$.

<!-- p. 3 -->
### Exemple 4.

Montrer plus généralement que pour une matrice triangulaire

$$
T = \left( \begin{array}{cccc} \lambda_{1} & * & \dots & * \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & * \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right)
$$

on a :

$$
P (T) = \left( \begin{array}{cccc} P (\lambda_{1}) & * & \dots & * \\ 0 & P (\lambda_{2}) & \ddots & \vdots \\ \vdots & \ddots & \ddots & * \\ 0 & \dots & 0 & P (\lambda_{n}) \end{array} \right)
$$

pour tout polynôme $P(X) \in \mathbb{K}[X]$. Les coefficients au-dessus de la diagonale peuvent avoir une expression compliquée, mais les coefficients diagonaux sont obtenus simplement en leur appliquant le polynôme P.

### Mini-exercices.

1. Soit $A=\left(\begin{matrix}-2 & 1 \\ 0 & 3\end{matrix}\right)$. Pour $P(X)=X^{2}-X$, calculer $P(A)$. Idem avec $P(X)=X^{3}-X$, puis $P(X)=X^{4}-X$.

2. Soit $f : R^{3} \to R^{3}$, $f(x, y, z) = (\frac{y}{2}, -x, 3z)$. Pour $P(X) = X^{n}$, calculer $P(f)$ en fonction de $n \geqslant 1$ (commencer par les petites valeurs de $n : n = 1, 2, 3, 4, \ldots$ ).

3. Soient $A = \left( \begin{array}{cc}2 & -3 \\ -4 & 1 \end{array} \right)$, $P(X) = X^2 - 3X$. Montrer que $P(A) = 10I_2$. Factoriser $P(X)$ et en déduire $A^{-1}$. Faire un travail similaire pour $A = \left( \begin{array}{ccc}1 & 0 & -2 \\ 0 & -4 & 1 \\ 1 & 0 & -1 \end{array} \right)$, $P(X) = X^3 + 4X^2 + X$.

4. Soient $A, A', B$ des matrices (avec $B$ inversible) telles que $A' = BAB^{-1}$. Montrer que, pour tout polynôme $P(X) \in \mathbb{K}[X]$, $P(A') = BP(A)B^{-1}$.

5. Trouver une matrice A de taille $3 \times 3$ telle que $A^{2} \neq 0$, mais $A^{3} = 0$. Trouver une matrice B de taille $3 \times 3$ telle que $B^{2} \neq I_{3}$, mais $B^{3} = I_{3}$.

### 2. Sous-espaces stables

### 2.1. Définition

Définition 1.

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Soit $f \in \mathcal{L}(E)$. Le sous-espace vectoriel $F$ de $E$ est stable par $f$ si :

$$
\forall x \in F f (x) \in F.
$$

Autrement dit, $F$ est stable par $f$ si $f(F) \subset F$.

Un premier exemple : les sous-espaces propres de $f$ sont stables par $f$. En effet, si $F = \operatorname{Ker}(f - \lambda \operatorname{id}_E)$ alors, pour $x \in F$, $f(x) = \lambda x \in F$.

Exemple 5.

Soit $(e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$. Soit $r_\theta$ la rotation d'axe vertical $e_3$ et d'angle $\theta$. L'endo-

<!-- p. 4 -->
morphisme $r_{\theta}$ de $R^{3}$ laisse invariant deux sous-espaces :

$$
F_{1} = \operatorname{Vect} (e_{1}, e_{2}) = \mathbb {R} e_{1} \oplus \mathbb {R} e_{2} \quad \text { et } \quad F_{2} = \operatorname{Vect} (e_{3}) = \mathbb {R} e_{3}
$$

La matrice de f dans cette base $(e_{1}, e_{2}, e_{3})$ est la matrice

$$
\left( \begin{array}{ccc} \cos \theta & -\sin \theta & 0 \\ \sin \theta & \cos \theta & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

La matrice de cet exemple a une structure particulière. Voyons pourquoi.

Effet sur les matrices.

Supposons que E est de dimension n, que f est un endomorphisme de E, et que F est un sous-espace de E stable par f. Notons

$$
(e_{1}, \dots , e_{p})
$$

une base de F. On la complète en une base de E :

$$
\mathcal {B} = (e_{1}, \dots , e_{p}, e_{p + 1}, \dots , e_{n}).
$$

La matrice de f dans la base B est triangulaire par blocs :

$$
\operatorname{Mat}_{\mathscr {B}} (f) = \left( \begin{array}{cccccc} a_{1, 1} & \dots & a_{1, p} & b_{1, 1} & \dots & b_{1, n - p} \\ \vdots & & \vdots & \vdots & & \vdots \\ a_{p, 1} & \dots & a_{p, p} & b_{p, 1} & \dots & b_{p, n - p} \\ \hline 0 & \dots & 0 & d_{1, 1} & \dots & d_{1, n - p} \\ \vdots & & \vdots & \vdots & & \vdots \\ 0 & \dots & 0 & d_{n - p, 1} & \dots & d_{n - p, n - p} \end{array} \right) = \left( \begin{array}{cc} A & B \\ \hline 0 & D \end{array} \right)
$$

$\mathrm{ou} A = (a_{i,j})_{1 \leqslant i,j \leqslant p} \in M_p(\mathbb{K})$ est la matrice de $f_{|F}$ dans la base $(e_1, \ldots, e_p)$ de $F$.

Remarque.

Si $E = F_{1} \oplus F_{2}$ et que $F_{1}$ et $F_{2}$ sont tous les deux stables par $f$, alors la matrice de $f$ est diagonale par blocs :

$$
\mathrm{Mat}_{\mathcal {B}} (f) = \left( \begin{array}{cccccc} a_{1, 1} & \dots & a_{1, p} & 0 & \dots & 0 \\ \vdots & & \vdots & \vdots & & \vdots \\ a_{p, 1} & \dots & a_{p, p} & 0 & \dots & 0 \\ \hline 0 & \dots & 0 & d_{1, 1} & \dots & d_{1, n - p} \\ \vdots & & \vdots & \vdots & & \vdots \\ 0 & \dots & 0 & d_{n - p, 1} & \dots & d_{n - p, n - p} \end{array} \right) = \left( \begin{array}{cc} A & 0 \\ \hline 0 & D \end{array} \right)
$$

Voir l'exemple 5 ci-dessus.

### 2.2. Polynôme d'endomorphisme

Lemme 1.

Si $F$ est un sous-espace vectoriel stable par $f$ alors, pour tout polynôme $P \in \mathbb{K}[X]$, $F$ est stable par $P(f)$.

Démonstration. Si $x \in F$, alors $f(x) \in F$ et donc $f(f(x)) \in F$. Par récurrence sur $k$, on montre que $f^k(x) \in F$, pour tout $k \geqslant 0$. Maintenant, si $P(X) = \sum_{k=0}^{m} a_k X^k$, alors $P(f)$ est l'endomorphisme défini par

$$
P (f) = a_{0} \mathrm{id}_{E} + a_{1} f + a_{2} f^{2} + \dots + a_{m} f^{m}.
$$

<!-- p. 5 -->
Donc

$$
P (f) (x) = a_{0} x + a_{1} f (x) + a_{2} f^{2} (x) + \dots + a_{m} f^{m} (x).
$$

Chaque terme $a_{k}f^{k}(x) \in F$, donc $P(f)(x) \in F$ car F est un espace vectoriel. Conclusion : F est stable par $P(f)$.

Une autre proposition souvent utile est la suivante :

### Proposition 2.

Soient $f$ et $g$ deux endomorphismes de $E$ qui commutent, c'est-à-dire tels que $f \circ g = g \circ f$. Alors Ker $g$ et Im $g$ sont stables par $f$.

### Démonstration.

- Soit $x \in \operatorname{Ker} g$. On a $g(x) = 0$, d'où $g(f(x)) = f(g(x)) = f(0) = 0$, donc $f(x) \in \operatorname{Ker} g$.

- Soit $y \in \operatorname{Im} g$. Il existe $x \in E$ tel que $y = g(x)$, d'où $f(y) = f(g(x)) = g(f(x))$, donc $f(y) \in \operatorname{Im} g$.

### 2.3. Polynôme caractéristique

Soit $F$ un sous-espace stable par un endomorphisme $f: E \to E$. Dans ce cas, on note $f_{|F}: F \to F$, $x \in F \mapsto f(x) \in F$, la restriction de $f$ à $F$. L'application $f_{|F}$ est un endomorphisme de $F$.

Lemme 2.

Soit $f$ un endomorphisme de $E$ (de dimension finie). On suppose aussi qu'il existe un sous-espace $F$ de $E$ laissé stable par $f$. Notons $\chi_{f_{|F}}$ le polynôme caractéristique de la restriction de $f$ à $F$. Alors :

$$
\chi_{f_{| F}} (X) \text { divise } \chi_{f} (X) \text { dans } \mathbb {K} [ X ].
$$

Démonstration. On considère une base $(e_{1},\ldots,e_{p})$ de F, et on la complète en une base $(e_{1},\ldots,e_{p},e_{p+1},\ldots,e_{n})$ de E. La matrice de f dans cette base est de la forme

$$
M = \left( \begin{array}{cc} A & B \\ \hline 0 & D \end{array} \right)
$$

où $A \in M_p(\mathbb{K})$ est la matrice de $f_{|F}$ dans la base $(e_1, \ldots, e_p)$.

On a alors

$$
\begin{array}{l} \chi_{f} (X) = \det (M - X I_{n}) \\ \qquad = \left| \begin{array}{cc} A - X I_{p} & B \\ \hline 0 & D - X I_{n - p} \end{array} \right| \\ \qquad = \det (A - X I_{p}) \times \det (D - X I_{n - p}) \\ \qquad = \chi_{f_{| F}} (X) \times Q (X). \end{array}
$$

Cela prouve que $\chi_{f|_F}(X)$ divise $\chi_f(X)$.

### Mini-exercices.

1. Soit $f: \mathbb{R}^{3} \to \mathbb{R}^{3}$, $f(x, y, z) = (2x - y, 3x - 2y, \frac{1}{3}z)$. Calculer la matrice de $f$ dans la base canonique et déterminer le polynôme caractéristique de $f$. En déduire les sous-espaces stables de l'application $f$.

<!-- p. 6 -->

## L17 p. 1, lignes 35-130
Ainsi, $\operatorname{Sp}(u) \subset \{2, 3\}$. Tous les cas de figure sont possibles: $\operatorname{Sp}(u) = \{2\}$, $\operatorname{Sp}(u) = \{3\}$, ou $\operatorname{Sp}(u) = \{2, 3\}$.

Les polynômes d'endomorphismes, en particulier les polynômes annulateurs, vont constituer de précieux outils pour réduire des endomorphismes. La logique de fond restera la même que dans le premier chapitre, nous chercherons à identifier des sous-espaces laissés stables par $u$ sur lesquels l'endomorphisme agira le plus simplement possible, en particulier sur ses sous-espaces propres et ses sous-espaces caractéristiques.

### I | Polynômes d'endomorphismes et de matrices

### A - Algèbre commutative $\mathbb{K}[u]$

### Définition 7.1 : Polynôme d'endomorphisme

Soit $u \in \mathcal{L}(E)$. À tout polynôme $P = a_{p}X^{p} + a_{p-1}X^{p-1} + \cdots + a_{1}X + a_{0}$, on associe l'endomorphisme $P(u)$ défini par :

$$
P (u) = a_{p} u^{p} + a_{p - 1} u^{p - 1} + \dots + a_{1} u + a_{0} \mathrm{id}_{E} \quad \text {ou} \quad u^{k} = \underbrace {u \circ \cdots \circ u}_{k \text {fois}}
$$

On pose alors $\mathbb{K}[u] = \{P(u) \mid P \in \mathbb{K}[X]\} = \operatorname{Vect}(u^n)$.

On définit de même, pour toute matrice $M \in \mathcal{M}_{n}(\mathbb{K})$, la matrice $P(M) = a_{p}M^{p} + a_{p-1}M^{p-1} + \cdots + a_{1}M + a_{0}I_{n}$.

Théorème 7.2

L'application $P \mapsto P(u)$ définit un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathcal{L}(E)$, dont l'image est $\mathbb{K}[u]$.

<!-- p. 2 -->
### Démonstration

$P \mapsto P(u)$ est une application linéaire et un morphisme d'anneaux : pour tous $P, Q \in \mathbb{K}[X]$ et $\lambda, \mu \in \mathbb{K}$,

(i) $(\lambda P + \mu Q)(u) = \lambda P(u) + \mu Q(u)$ (ii) $(P \times Q)(u) = P(u) \circ Q(u) = Q(u) \circ P(u)$ (iii) $1(u) = \mathrm{id}_{E}$

Seule la propriété (ii) mérite quelques précisions. Soient deux polynômes $P = \sum_{k=0}^{+\infty} a_k X^k$ et $Q = \sum_{k=0}^{+\infty} b_k X^k$. Alors, $PQ = \sum_{i,j \in N} a_i b_j X^{i+j}$. De plus, et c'est là le point clé, pour tous $i, j \in N$, $u^i \circ u^j = u^{i+j} = u^j \circ u^i$.

Par bilinéarité de la composition, $(P\times Q)(u) = \sum_{i,j\in \mathbb{N}}a_{i}b_{j}u^{i + j} = \left(\sum_{i\in \mathbb{N}}a_{i}u^{i}\right)\circ \left(\sum_{j\in \mathbb{N}}b_{j}u^{j}\right) = P(u)\circ Q(u).$

La commutativité de $\mathbb{K}[X]$ se transmet à la sous-algèbre $\mathbb{K}[u]$ de $\mathcal{L}(E)$, en tant qu'image de $\mathbb{K}[X]$ par le morphisme d'algèbres $P\mapsto P(u)$.

Corollaire 7.3 : Structure d'algèbre de K[u]

$(\mathbb{K}[u], +, \circ, \cdot)$ possède une structure de K-algèbre commutative. Plus précisément,

- $(\mathbb{K}[u], +, \cdot)$ est un $\mathbb{K}$ -espace vectoriel et $(\mathbb{K}[u], +, \circ)$ est un anneau commutatif.

- Pour tous $\lambda \in \mathbb{K}$, $f, g \in \mathbb{K}[u]$, $(\lambda f) \circ g = f \circ (\lambda g) = \lambda(f \circ g)$.

$(\mathbb{K}[M], +, \times, \cdot)$ possède de même une structure d'algèbre commutative et $\mathbb{K}[M]$ est une sous-algèbre de $\mathcal{M}_n(\mathbb{K})$.

On posera par la suite $\mathbb{K}_n[u] = \{P(u) \mid P \in \mathbb{K}_n[X]\} = \operatorname{Vect}(u^k)$ ; on fait de même avec $\mathbb{K}_n[M]$.

### Corollaire 7.4

- Si $u \in \mathcal{L}(E)$ et $E$ de dimension finie, $\mathbb{K}[u]$ est un sous-espace vectoriel de $\mathcal{L}(E)$ (de dimension finie).

- Si $M \in \mathcal{M}_n(\mathbb{K}), \mathbb{K}[M]$ est un sous-espace vectoriel de $\mathcal{M}_n(\mathbb{K})$ (donc de dimension finie).

### Exercice 1

Expliciter les sous-algèbres engendrées par chacune des matrices $\begin{bmatrix}0&0\\ 0&0\end{bmatrix},\begin{bmatrix}1&0\\ 0&1\end{bmatrix},\begin{bmatrix}0&1\\ 1&0\end{bmatrix}$ et $\begin{bmatrix}1&3\\ 2&0\end{bmatrix}$.

Proposition 7.5

Si deux matrices $A, B \in \mathcal{M}_{n}(\mathbb{K})$ sont semblables, alors, pour tout $P \in \mathbb{K}[X]$, $P(A)$ et $P(B)$ le sont.

### Démonstration

Soient $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$, $M \in \mathcal{M}_n(\mathbb{K})$ et $Q \in \mathrm{GL}_n(\mathbb{K})$. Alors, pour tout $k \in \mathbb{N}$, $(Q^{-1}MQ)^k = Q^{-1}M^kQ$.

Par combinaison linéaire, $P(Q^{-1}MQ)=Q^{-1}P(M)Q$.

Si $M$ représente l'endomorphisme $u$ dans une certaine base, $P(M)$ représente alors l'endomorphisme $P(u)$.

### Exercice 2

| Montrer que si $M \in \mathcal{M}_{n}(\mathbb{K})$ est diagonalisable, alors pour tout polynôme $P \in \mathbb{K}[X]$, $P(M)$ l'est également.

Soit $u \in \mathcal{L}(E)$. Pour tout $P \in \mathbb{K}[X]$, $\operatorname{Im}(P(u))$ et $\operatorname{Ker}(P(u))$ sont stables par $u$.

Théorème 7.6

Il s'agit comme toujours d'être vigilant(e) dans la rédaction employée :

- $P(u)(x)$ a un sens : c'est l'endomorphisme $P(u)$ que l'on évalue en $x$ ; $P(u)(x)$ est donc un élément de $E$.

- $P(u(x))$ n'en a aucun puisqu'on ne peut pas élever le vecteur $u(x)$ à une quelconque puissance!

### Exercice 3

| Adapter la preuve précédente pour montrer que $\operatorname{Im}(P(u))$ et $\operatorname{Ker}(P(u))$ sont stables par $Q(u)$ avec $Q \in \mathbb{K}[X]$.

<!-- p. 3 -->
### B – Polynômes annulateurs et polynôme minimal

Définition 7.7 : Polynôme annulateur

Soient $u \in \mathcal{L}(E)$ et $P \in \mathbb{K}[X]$. $P$ est appelé polynôme annulateur de $u$ si $P(u) = 0_{\mathcal{L}(E)}$.

## L17 p. 10, lignes 627-647
$$

- Chaque sous-espace $F_{i}$ est de dimension $m_{i} \geqslant 1$.

- Notons $u_i$ l'endomorphisme induit par $u$ sur $F_i$. $P_i = (X - \lambda_i)^{m_i}$ annule $u_i$. Comme $\lambda_i$ est la seule racine de $P_i$, c'est l'unique valeur propre de $u_i$.

- Il suffit alors de poser $n_i = u_i - \lambda_i\mathrm{id}_{F_i}$ et de constater que $n_i$ est nilpotent. En effet, pour tout $x \in F_i$, $n_i^{m_i}(x) = (u - \lambda_i\mathrm{id}_E)^{m_i}(x) = 0_E$. Ainsi, $n_i^{m_i} = 0_{\mathcal{L}(F_i)}$.

### III | Autour de la commutativité de deux endomorphismes (HP)

Cette partie vise à présenter des situations classiques dans lesquelles la commutativité de deux endomorphismes intervient afin de ramener un problème global à des sous-problèmes plus simples à résoudre. Les résultats présentés sous forme de théorèmes constituent des exercices et applications courantes qu'il faut maîtriser mais il sera nécessaire de redémontrer ces résultats si on souhaite les utiliser.

Afin d'appliquer le principe bien connu diviser pour régner, commençons par prouver que si deux endomorphismes commutent, les sous-espaces propres et les sous-espaces caractéristiques de l'un sont stables par l'autre.

<!-- p. 12 -->
- Lorsque $u$ est à valeurs propres simples, il suffit de résoudre l'équation $\text{diag}(\mu_1^2, \ldots, \mu_n^2) = \text{diag}(\lambda_1, \ldots, \lambda_n)$. Le nombre (fini) de solutions dépendra alors du corps $\mathbb{K}$ de résolution.

- Il s'agit plus généralement de résoudre l'équation $V^2 = \lambda I_n$. Les solutions sont (dans $\mathbb{C}$ ) en nombre infinitors lorsque $n \geqslant 2$. Si $\lambda \neq 0$, il suffit de considérer $\begin{bmatrix} \cos(\theta) & \sin(\theta) \\ \sin(\theta) & -\cos(\theta) \end{bmatrix}^2 = I_2$ pour s'en convaincre. Et pour $\lambda = 0$ ?

### C – Commutant d'un endomorphisme

## L24 p. 25, lignes 177-201
Définition 8

- L'endomorphisme $u$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

Une telle base s'appelle une base de trigonalisation de $u$.

- La matrice $A$ est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

### Interprétation géométrique

Dire que la matrice de $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$ est triangulaire supérieure revient à dire que, pour tout $i \in [0, n]$, le sous-espace vectoriel $\operatorname{Vect}(e_1, \ldots, e_i)$ est stable par $u$.

Donc l'endomorphisme $u$ est trigonalisable si, et seulement s'il existe des sous-espaces vectoriels $F_0, \ldots, F_n$ de $E$, stables par $u$, tels que :

$$
\forall i \in [ [ 0, n ] ] \quad \dim F_{i} = i \qquad \text { et } \qquad \forall i \in [ [ 1, n ] ] \quad F_{i - 1} \subset F_{i}.
$$

### Terminologie

- Trigonaliser un endomorphisme $u$ signifie trouver une base dans laquelle la ma-trice de $u$ est triangulaire supérieure.

- Trigonaliser une matrice signifie trigonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $T$ triangulaire supérieure et une matrice $P$ inversible telles que $A = PTP^{-1}$.

<!-- p. 29 -->

## L24 p. 32, lignes 368-386
En notant $d$ (respectivement $n$ ) l'endomorphisme de $E$ dont la matrice dans $\mathcal{B}$ est $D$ (respectivement $N$ ), on obtient $u = d + n$, avec $d$ diagonalisable, $n$ nilpotent commutant avec $d$. L'exercice 3.35 montre l'unicité d'un tel couple $(d, n)$. Cette décomposition $u = d + n$ s'appelle la décomposition de Dunford de $u$.

<!-- p. 33 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

Soit $\lambda$ une valeur propre de $u$ ; comme $u$ et $v$ commutent, il en est de même de $u - \lambda \mathrm{Id}_E$ et $v$. D'après la proposition 11 de la page 57, $E_{\lambda}(u) = \mathrm{Ker}(u - \lambda \mathrm{Id}_E)$ est stable par $v$.

Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

## L24 p. 33, lignes 412-430
$$
\left(X - a_{1, 1}\right) \dots \left(X - a_{n, n}\right),
$$

soit respectivement $X^{n}$ et $-(a_{1,1}+\cdots+a_{n,n})X^{n-1}=-\operatorname{tr}(A)X^{n-1}$.

On obtient finalement le terme constant de $\chi_{A}$ en évaluant en 0.

Proposition 19 Soit $p$ la dimension de $F$ et $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ adaptée à $F$, c'est-à-dire telle que $\mathcal{B}_{\mathcal{F}} = (e_1, \ldots, e_p)$ soit une base de $F$.

La matrice de u dans B est alors de la forme $\left(\begin{array}{cc}A & B \\ 0 & D\end{array}\right)$, où A est la matrice de $u_{F}$ dans la base $B_{F}$. Le polynôme caractéristique de u, égal à $\chi_{A}\chi_{D}$ (cf. exemple 15 de la page 102), est donc divisible par le polynôme caractéristique $\chi_{A}$ de $u_{F}$.

<!-- p. 34 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 25 Supposons que u possède n valeurs propres $\lambda_{1},\ldots,\lambda_{n}$ distinctes.

Pour chaque $i \in [1, n]$, il existe un vecteur propre $e_i$ associé à $\lambda_i$, et les vecteurs $e_1, \ldots, e_n$ sont linéairement indépendants puisque ce sont des vecteurs propres associés à des valeurs propres distinctes (cf. corollaire 4 de la page 95). Donc $(e_1, \ldots, e_n)$ est une base de $E$, puisque $\dim E = n$, constituée de vecteurs propres pour $u$, ce qui prouve que $u$ est diagonalisable.

## L25 p. 1, lignes 23-143
- avoir quelques idées sur les applications de la réduction des endomorphismes ou des matrices carrées.

<!-- p. 2 -->
## Résumé de cours

Dans tout le chapitre $E$ est un $\mathbb{K}$ -espace vectoriel, $\mathbb{K}$ étant $\mathbb{R}$ ou $\mathbb{C}$.

### Sous-espaces stables

Définition : Soit u un endomorphisme de E. Un sous-espace vectoriel F de E est stable par u lorsque  $u(F) \subset F$.

Dans ce cas, la restriction et corestriction à F de u, c'est-à-dire l'application û définie par :

$\left\{\begin{array}{ccc}F&\rightarrow&F\\x&\mapsto&\hat{u}(x)=u(x)\end{array}\right.$  est appelée l'endomorphisme de F induit par u. (À ne pas confondre avec la restriction de u à F,  $u_{|F}$, qui a pour ensemble d'arrivée E).

Exemple : Si D est une droite stable par u, alors l'endomorphisme induit par u sur D est une homothétie.

```txt
Proposition 4.1.— • Pour tout endomorphisme u, Ker u et lm u sont stables par u.
• Si les endomorphismes u et v commutent, alors lm u et Ker u sont stables par v.
```

Proposition 4.2.— Caractérisation matricielle de la stabilité d'un sous-espace vectoriel par un endomorphisme —. Soit E un K-espace vectoriel de dimension finie n, u un endomorphisme de E. Soit F un sous-espace vectoriel de E de dimension r.

Si F est stable par u, alors si b est une base de E adaptée à F, la matrice de u dans la base b est de la forme :

$\text{Mat}(u; b) = \begin{pmatrix} A & C \\ 0_{n-r,r} & D \end{pmatrix}$

où  $A \in \mathcal{M}_{r}(\mathbb{K})$,  $D \in \mathcal{M}_{n-r}(\mathbb{K})$,  $C \in \mathcal{M}_{r,n-r}(\mathbb{K})$.

Réciproquement, s'il existe une base b de E adaptée à F dans laquelle la matrice de u est de la forme précédente, F est stable par u.

Dans ce cas, A est la matrice de  $\hat{u}$, endomorphisme induit par u sur F, dans la partie de la base b qui est une base de F.

Corollaire 4.3.— Généralisation —. Soit E un K-espace vectoriel de dimension finie n,  $(E_{i})_{1\leqslant i\leqslant p}$  un p-uplet de sous-espaces vectoriels supplémentaires dans E. Soit u un endomorphisme de E.

Si chacun des sous-espaces vectoriels  $E_{i}$  est stable par u, alors si  $b=(b_{1},\ldots,b_{p})$  est une base adaptée à la décomposition  $E=\bigoplus_{i=1}^{p}E_{i}$, la matrice de u dans la base b est diagonale par blocs:

Mat(u;b)= $\begin{pmatrix}A_{1}&0&\cdots&\cdots&0\\0&A_{2}&0&\cdots&0\\0&0&A_{3}&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&A_{p}\end{pmatrix}$, où les  $A_{i}$  sont des matrices carrées.

Réciproquement, s'il existe une base b de E adaptée à  $E = \bigoplus_{i=1}^{p} E_{i}$  dans laquelle la matrice de u est de la forme précédente, alors chacun des  $E_{i}$  est stable par u.

<!-- p. 3 -->
Remarque : Dans l'écriture précédente, pour chaque $i$ de $[1,p]$, $A_{i}$ est la matrice dans la base $b_{i}$ de l'endomorphisme induit par $u$ sur $E_{i}$.

Corollaire 4.4.— Soit E un espace vectoriel de dimension finie et u un endomorphisme de E. Soit  $e = (e_i)_{1 \leqslant i \leqslant n}$  une base fixée de E.

La matrice de u en base e est diagonale si, et seulement si, chaque droite vectorielle  $Ke_i$  est stable par u.

Exemple : Tout projecteur p et toute symétrie $s = 2p - id_{E}$ a une matrice diagonale dans une base adaptée à la décomposition $\operatorname{Ker} p \oplus \operatorname{Im} p = E$.

Proposition 4.5.— A, C et D étant, respectivement, des matrices de  $\mathcal{M}_{n}(\mathbb{K})$,  $\mathcal{M}_{n,p}(\mathbb{K})$  et  $\mathcal{M}_{p}(\mathbb{K})$, on a :

Det  $\begin{pmatrix} A & C \\ 0 & D \end{pmatrix} = Det A \times Det D$.

Corollaire 4.6.— Déterminant d'une matrice triangulaire par blocs —.

Soit  $M = \begin{pmatrix} A_{1} & * & \cdots & * \\ 0 & A_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & * \\ 0 & \cdots & 0 & A_{k} \end{pmatrix}$  une matrice triangulaire supérieure par blocs. Alors :

Det(M) = Det(A₁) · · · Det(Aₖ).

Corollaire 4.7.— • Si la diagonale d'une matrice diagonale par blocs est constituée de matrices carrées, son déterminant est le produit des déterminants des matrices de la diagonale.
• Le déterminant d'un endomorphisme u stabilisant chacun des sous-espaces vectoriels $E_{i}$ dont E est somme directe est le produit des déterminants des endomorphismes induits par u sur chacun des $E_{i}$.

Proposition 4.8.— Soit E un espace vectoriel de dimension finie et u un endomorphisme de E. Soit  $e = (e_i)_{1 \leqslant i \leqslant n}$  une base fixée de E.

La matrice de u en base e est triangulaire supérieure si, et seulement si, chacun des sous-espaces

Vect  $(e_1, \ldots, e_i)$,  $i \in [1, n - 1]$, est stable par u.

### Polynômes d'endomorphismes

Remarque : u étant un endomorphisme de E, on pose : $u^{0} = Id_{E}$ et :

$$
\forall n \in \mathbb {N}^{*}, u^{n} = u \circ u^{n - 1} = u^{n - 1} \circ u.
$$

On vérifie que: $\forall (p,q)\in \mathbb{N}^{*}\times \mathbb{N}^{*},u^{p}\circ u^{q} = u^{q}\circ u^{p} = u^{p + q}.$

Définition : Soit E un K-espace vectoriel et u un endomorphisme de E. Pour tout polynôme $P = \sum_{k=0}^{d} a_k X^k$ de $\mathbb{K}[X]$, $P(u) = \sum_{k=0}^{d} a_k u^k$ est le polynôme de l'endomorphisme u associé au polynôme P.

<!-- p. 4 -->
Example : $u + u^{2} = u \circ (\operatorname{Id}_{E} + u) = (\operatorname{Id}_{E} + u) \circ u.$

Théorème 4.9.— L'endomorphisme $u \in \mathcal{L}(E)$ étant fixé, l'application $\phi_u: P \mapsto P(u)$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathcal{L}(E)$.

- L'image de $\phi_u$ est l'ensemble $\mathbb{K}[u]$ des polynômes d'endomorphisme en $u$. C'est la plus petite sous-algèbre de $\mathcal{L}(E)$ contenant $u$. C'est une sous-algèbre commutative de $\mathcal{L}(E)$.

- Le noyau de $\phi_u$ est un idéal de $\mathbb{K}[X]$. On l'appelle l'idéal annulateur de $u$. Ses éléments sont appelés les polynômes annulateurs de $u$.

Définition : Polynôme minimal —. Si $\phi_{u}$ n'est pas injective, l'unique polynôme $\Pi_{u}$ unitaire qui engendre le noyau de $\phi_{u}$, c'est-à-dire tel que $\operatorname{Ker}(\phi_{u})$ est l'ensemble $\Pi_{u}\mathbb{K}[X]$ des multiples de $\Pi_{u}$, s'appelle le polynôme minimal de $u$.

Proposition 4.10.— La dimension de $\mathbb{K}[u]$ est alors égale au degré $r$ de $\Pi_u$; plus précisément, la famille $(u^n)_{0 \leqslant n < r}$, est une base de $\mathbb{K}[u]$.

```txt
Proposition 4.11.— Si E est de dimension finie, tout endomorphisme admet un polynôme minimal.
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

## L28 p. 24, lignes 177-201
Définition 8

- L'endomorphisme $u$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

Une telle base s'appelle une base de trigonalisation de $u$.

- La matrice $A$ est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

### Interprétation géométrique

Dire que la matrice de $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$ est triangulaire supérieure revient à dire que, pour tout $i \in [0, n]$, le sous-espace vectoriel $\operatorname{Vect}(e_1, \ldots, e_i)$ est stable par $u$.

Donc l'endomorphisme $u$ est trigonalisable si, et seulement s'il existe des sous-espaces vectoriels $F_0, \ldots, F_n$ de $E$, stables par $u$, tels que :

$$
\forall i \in [ [ 0, n ] ] \quad \dim F_{i} = i \qquad \text { et } \qquad \forall i \in [ [ 1, n ] ] \quad F_{i - 1} \subset F_{i}.
$$

### Terminologie

- Trigonaliser un endomorphisme $u$ signifie trouver une base dans laquelle la ma-trice de $u$ est triangulaire supérieure.

- Trigonaliser une matrice signifie trigonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $T$ triangulaire supérieure et une matrice $P$ inversible telles que $A = PTP^{-1}$.

<!-- p. 28 -->

## L28 p. 31, lignes 368-386
En notant $d$ (respectivement $n$ ) l'endomorphisme de $E$ dont la matrice dans $\mathcal{B}$ est $D$ (respectivement $N$ ), on obtient $u = d + n$, avec $d$ diagonalisable, $n$ nilpotent commutant avec $d$. L'exercice 3.35 montre l'unicité d'un tel couple $(d, n)$. Cette décomposition $u = d + n$ s'appelle la décomposition de Dunford de $u$.

<!-- p. 32 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

Soit $\lambda$ une valeur propre de $u$ ; comme $u$ et $v$ commutent, il en est de même de $u - \lambda \mathrm{Id}_E$ et $v$. D'après la proposition 11 de la page 57, $E_{\lambda}(u) = \mathrm{Ker}(u - \lambda \mathrm{Id}_E)$ est stable par $v$.

Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

## L28 p. 32, lignes 412-430
$$
\left(X - a_{1, 1}\right) \dots \left(X - a_{n, n}\right),
$$

soit respectivement $X^{n}$ et $-(a_{1,1}+\cdots+a_{n,n})X^{n-1}=-\operatorname{tr}(A)X^{n-1}$.

On obtient finalement le terme constant de $\chi_{A}$ en évaluant en 0.

Proposition 19 Soit p la dimension de F et $\mathcal{B} = (e_{1}, \ldots, e_{n})$ une base de E adaptée à F, c'est-à-dire telle que $\mathcal{B}_{\mathcal{F}} = (e_{1}, \ldots, e_{p})$ soit une base de F.

La matrice de u dans B est alors de la forme $\left(\begin{array}{cc}A & B \\ 0 & D\end{array}\right)$, où A est la matrice de $u_{F}$ dans la base $B_{F}$. Le polynôme caractéristique de u, égal à $\chi_{A}\chi_{D}$ (cf. exemple 15 de la page 102), est donc divisible par le polynôme caractéristique $\chi_{A}$ de $u_{F}$.

<!-- p. 33 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 25 Supposons que u possède n valeurs propres $\lambda_{1},\ldots,\lambda_{n}$ distinctes.

Pour chaque $i \in [1, n]$, il existe un vecteur propre $e_i$ associé à $\lambda_i$, et les vecteurs $e_1, \ldots, e_n$ sont linéairement indépendants puisque ce sont des vecteurs propres associés à des valeurs propres distinctes (cf. corollaire 4 de la page 95). Donc $(e_1, \ldots, e_n)$ est une base de $E$, puisque $\dim E = n$, constituée de vecteurs propres pour $u$, ce qui prouve que $u$ est diagonalisable.
