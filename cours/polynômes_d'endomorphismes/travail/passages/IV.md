# Dossier de la partie IV

## Plan

I. Polynômes d'endomorphismes et sous-espaces stables
II. Polynômes annulateurs et polynôme minimal
III. Théorème de Cayley-Hamilton
IV. Lemme des noyaux et diagonalisation
  A. Lemme des noyaux
    1. Cas de deux polynômes
    2. Cas général et décomposition de l'espace
    3. Projecteurs associés
  B. Diagonalisation par un polynôme annulateur
    1. Rappels sur les polynômes scindés
    2. Critères de diagonalisabilité
    3. Exemples
    4. Endomorphisme induit et matrices par blocs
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
| D9 | IV, V | R120,R130 | un endomorphisme induit est toujours pris sur F stable et non réduit au vecteur nul |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L16:l1-743 | E est de dimension finie, K = Q, R ou C, χ_A = det(A-XI_n) dans cette source |
| L17:l17-735 | E est de dimension finie n, u est un endomorphisme de E |
| L22:l1-126 | E est de dimension finie |
| L24:l173-555 | E est de dimension finie n, A est dans M_n(K) |
| L28:l173-555 | E est de dimension finie n, A est dans M_n(K) |
| L25:l27-388 | K = R ou C |

## Énoncés des autres parties (pour les renvois)

R7 P donne P(u) est un morphisme d'algèbres : linéarité, (PQ)(u
R9 P(u) et Q(u) commutent ; P(A) et Q(A) commutent
R11 Polynôme d'une matrice diagonale
R12 Polynôme d'une matrice triangulaire : coefficients diagonaux
R13 Si B = Q^-1AQ alors P(B) = Q^-1P(A)Q : P(A) et P(B) sont sem
R15 Si M est diagonalisable, P(M) l'est aussi
R17 K[u] et K[M] sont des algèbres commutatives
R18 K[u] est la plus petite sous-algèbre de L(E) contenant u
R19 K[u] et K[M] sont de dimension finie si E l'est
R25 Une droite est stable par u ssi l'endomorphisme induit est u
R27 F est stable par u ssi la matrice de u dans une base adaptée
R28 E somme directe de E_1,…,E_p : tous stables ssi matrice diag
R29 Matrice de u diagonale dans une base ssi chaque droite Ke_i
R31 Matrice de u triangulaire supérieure dans (e_1,…,e_n) ssi to
R32 Déterminant d'une matrice triangulaire par blocs (deux blocs
R33 Déterminant d'une matrice diagonale par blocs et déterminant
R34 Le polynôme caractéristique de l'endomorphisme induit sur F
R35 Si u et v commutent, Ker v et Im v sont stables par u ; en p
R36 Si u et v commutent, les sous-espaces propres de u sont stab
R37 Si F est stable par u, F est stable par P(u)
R38 Im P(u) et Ker P(u) sont stables par u
R39 Im P(u) et Ker P(u) sont stables par Q(u)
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
| R98 | Lemme des noyaux pour deux polynômes premiers entre eux | théorème + preuve | L17:l390-400,L17:l402-428 | IV.A.1 | garder L17, vrai en toute dimension ; HP PT/PTSI |
| R99 | Lemme des noyaux pour des polynômes deux à deux premiers entre eux | théorème | L17:l430-438,L25:l125-127 | IV.A.2 | mixte ; à compléter : récurrence, P_r premier avec P_1…P_(r-1) ; HP PT/PTSI |
| R100 | Si de plus P annule u, E est somme directe des Ker P_i(u), stables par u | corollaire | L17:l440-448 | IV.A.2 | garder L17 ; HP PT/PTSI |
| R101 | Les sous-espaces propres sont en somme directe, par le lemme des noyaux | propriété + preuve | L24:l380-386,L28:l380-386 | IV.A.2 | garder L24 ; HP PT/PTSI |
| R102 | Le projecteur sur Ker P_i(u) parallèlement à la somme des autres est un polynôme en u | propriété | L17:l458-464 | IV.A.3 | à compléter : preuve par Bézout, comme en R98 ; HP PT/PTSI |
| R103 | Racine et multiplicité d'une racine d'un polynôme | définition | L22:l22-38 | IV.B.1 | garder L22 ; rappel bref |
| R104 | Multiplicités des racines de (X-2)^3(X^2+X+1) dans R[X] et C[X], et d'un produit de facteurs | exemple | L22:l40-50,L22:l52-60 | IV.B.1 | garder L22 |
| R105 | Polynôme scindé sur K ; scindé à racines simples | définition | L22:l62-79,L16:l613-619 | IV.B.1 | mixte |
| R106 | Polynômes scindés ou non sur R et sur C | exemple | L22:l81-85 | IV.B.1 | garder L22 |
| R107 | Scindé ssi la somme des multiplicités des racines vaut le degré ; tout polynôme non constant est scindé sur C | propriété | L22:l87-103 | IV.B.1 | garder L22 |
| R108 | Limite du polynôme caractéristique pour diagonaliser, intérêt des annulateurs | remarque | L24:l104-108,L28:l104-108 | IV.B.2 | garder L24 ; HP PT/PTSI |
| R109 | u est diagonalisable ssi il possède un annulateur scindé à racines simples ; de même pour A | théorème + preuve | L24:l110-120,L24:l461-468,L17:l467-475,L17:l477-495,L16:l712-714,L16:l710,L28:l110-120,L28:l461-468 | IV.B.2 | mixte ; HP PT/PTSI |
| R110 | u est diagonalisable ssi son polynôme minimal est scindé à racines simples | corollaire + preuve | L24:l146-150,L16:l607-611,L17:l467-475,L17:l477-495,L28:l146-150 | IV.B.2 | mixte ; preuve de L17 : un diviseur d'un scindé simple l'est aussi ; HP PT/PTSI |
| R111 | Critère de diagonalisabilité par décomposition en éléments simples de 1/π_A | preuve | L16:l643-706 | IV.B.2 | autre preuve de R110 ; HP PT/PTSI |
| R112 | Inutile de chercher π_M si un annulateur simplement scindé est connu ; un facteur (X-λ)^k avec k > 1 dans π_M interdit la diagonalisation | remarque | L17:l497-499 | IV.B.2 | garder L17 ; HP PT/PTSI |
| R113 | Projecteurs et symétries sont diagonalisables | exemple | L17:l501-507,L24:l124,L28:l124 | IV.B.3 | mixte ; HP PT/PTSI |
| R114 | Matrice 3x3 non diagonalisable car π_A = (X-1)^2(X-2) | exemple | L16:l621-641 | IV.B.3 | garder L16, χ unitaire ; HP PT/PTSI |
| R115 | Polynôme minimal d'une matrice 3x3 trouvé par la dimension d'un sous-espace propre | exemple | L25:l158-170 | IV.B.3 | garder L25 ; HP PT/PTSI |
| R116 | A est diagonalisable ssi sa transposée l'est | propriété + preuve | L24:l126-128,L28:l126-128 | IV.B.3 | garder L24 ; HP PT/PTSI |
| R117 | Les matrices de permutation sont diagonalisables sur C | exemple | L24:l130-134,L28:l130-134 | IV.B.3 | garder L24 ; HP PT/PTSI |
| R118 | Tout élément d'un sous-groupe fini de GL_n(C) est diagonalisable | exemple | L17:l513-515 | IV.B.3 | à compléter : A^N = I_n et X^N-1 scindé à racines simples ; HP PT/PTSI |
| R119 | Matrice M de rang 1 : M^2 = tr(M)M ; M diagonalisable ssi tr(M) ≠ 0 | propriété + preuve | L25:l304-316 | IV.B.3 | garder L25 ; HP PT/PTSI |
| R120 | L'endomorphisme induit par un diagonalisable sur F stable non nul est diagonalisable | corollaire + preuve | L16:l716-718,L16:l720-726,L17:l517-521,L17:l523-525,L24:l153-157,L24:l159,L28:l153-157,L28:l159 | IV.B.4 | mixte ; HP PT/PTSI |
| R121 | Si M triangulaire par blocs est diagonalisable, ses blocs diagonaux le sont, par un annulateur | propriété + preuve | L24:l136-144,L28:l136-144 | IV.B.4 | garder L24 ; HP PT/PTSI |
| R122 | Blocs diagonaux diagonalisables, par l'endomorphisme induit et la transposée | preuve | L24:l161-167,L28:l161-167 | IV.B.4 | autre preuve de R121 ; HP PT/PTSI |

# Extraits des sources

## L16 p. 11, lignes 599-734
D = \left( \begin{array}{ccc} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -5 \end{array} \right),
$$

alors $\lambda_1 = 2$, $\lambda_2 = 2$ et $\lambda_3 = -5$. Donc $\operatorname{sp}(D) = \{2, -5\}$. Le polynôme minimal est $\mu_D(X) = (X - 2)(X + 5)$. Le polynôme caractéristique, quant à lui, est $\chi_D(X) = -(X - 2)^2(X + 5)$.

<!-- p. 12 -->
### 4.3. Diagonalisation

Nous arrivons à une nouvelle condition nécessaire et suffisante de diagonalisation.

### Théorème 2.

Une matrice $A \in M_{n}(\mathbb{K})$ (resp. un endomorphisme $f \in \mathcal{L}(E)$ ) est diagonalisable sur K si et seulement si son polynôme minimal est scindé à racines simples dans K.

On rappelle qu'un polynôme $P(X)\in\mathbb{K}[X]$ est scindé à racines simples dans $\mathbb{K}$ s'il se factorise en :

$$
P (X) = a (X - \lambda_{1}) \dots (X - \lambda_{r})
$$

où $a \in \mathbb{K}^*$ et $\lambda_1, \ldots, \lambda_r \in \mathbb{K}$ sont deux à deux distincts.

Exemple 13.

Soit

$$
A = \left( \begin{array}{ccc} 2 & 1 & -1 \\ -1 & -1 & 3 \\ 0 & -1 & 3 \end{array} \right).
$$

On a

$$
\chi_{A} (X) = \left| \begin{array}{ccc} 2 - X & 1 & -1 \\ -1 & -1 - X & 3 \\ 0 & -1 & 3 - X \end{array} \right| = (2 - X) (1 - X)^{2}.
$$

Le polynôme minimal $\mu_A$ de $A$ divise $\chi_A$ et admet les mêmes racines : il est donc égal à $(X-1)(X-2)$ ou $(X-1)^2(X-2)$. Or

$$
(A - I_{3}) (A - 2 I_{3}) = \left( \begin{array}{ccc} - 1 & -1 & 1 \\ 2 & 2 & -2 \\ 1 & 1 & -1 \end{array} \right) \neq 0,
$$

donc le polynôme minimal de A n'est pas $(X-1)(X-2)$. Ainsi, le polynôme minimal est égal à $(X-1)^{2}(X-2)$, et en particulier il admet une racine double. Par conséquent, le théorème 2 implique que A n'est diagonalisable ni dans R ni dans C.

### Démonstration.

- $\Longrightarrow$. Si $A$ est diagonalisable, $A$ est semblable à une matrice diagonale. Or deux matrices semblables ont le même polynôme minimal (à faire en exercice). Donc il suffit de calculer le polynôme minimal d'une matrice diagonale, ce qui est l'objet d'un exercice précédent (exemple 12) : ce polynôme est scindé à racines simples.

- $\Longleftarrow$. On suppose que le polynôme minimal de $A$ est scindé à racines simples: $\mu_A(X) = (X - \lambda_1) \cdots (X - \lambda_r)$ avec $\lambda_1, \ldots, \lambda_r \in \mathbb{K}$ deux à deux distincts.

— La décomposition en éléments simples de la fraction $\frac{1}{\mu_{A}(X)}$ donne :

$$
\frac {1}{\mu_{A} (X)} = \frac {a_{1}}{X - \lambda_{1}} + \dots + \frac {a_{r}}{X - \lambda_{r}}
$$

où $a_{i}\in\mathbb{K}^{*}$ pour tout $1\leqslant i\leqslant r$. On multiplie par $\mu_{A}(X)$ des deux côtés :

$$
1 = a_{1} \frac {\mu_{A} (X)}{X - \lambda_{1}} + \dots + a_{r} \frac {\mu_{A} (X)}{X - \lambda_{r}}
$$

On définit les polynômes :

$$
Q_{i}(X) = \frac{\mu_{A}(X)}{X - \lambda_{i}} = \prod_{\substack{j = 1,\ldots ,r\\ j\neq i}}(X - \lambda_{j})
$$

<!-- p. 13 -->
Donc

$$
1 = a_{1} Q_{1} (X) + \dots + a_{r} Q_{r} (X).
$$

— Si on applique cette égalité à la matrice A, on trouve :

$$
I_{n} = a_{1} Q_{1} (A) + \dots + a_{r} Q_{r} (A).
$$

Soit un vecteur $v \in K^{n}$. On a :

$$
\nu = a_{1} Q_{1} (A) (\nu) + \dots + a_{r} Q_{r} (A) (\nu).\tag{2}
$$

(2)

— Or, pour tout $1 \leqslant i \leqslant r$, $Q_{i}(A)(v) \in \text{Ker}(A - \lambda_{i} I_{n})$. En effet,

$$
(A - \lambda_{i} I_{n}) (Q_{i} (A) (\nu)) = \mu_{A} (A) (\nu) = 0.
$$

— Par conséquent, l'égalité (2) implique que $v \in \text{Ker}(A - \lambda_1 I_n) + \cdots + \text{Ker}(A - \lambda_r I_n)$. Ceci étant vrai quel que soit $v \in K^n$, alors

$$
\mathbb {K}^{n} = \operatorname{Ker} (A - \lambda_{1} I_{n}) + \dots + \operatorname{Ker} (A - \lambda_{r} I_{n}).
$$

Mais, d'autre part, les valeurs propres étant distinctes, les sous-espaces propres sont en somme directe (voir le chapitre « Diagonalisation »). En conclusion :

$$
\mathbb {K}^{n} = \mathrm{Ker} (A - \lambda_{1} I_{n}) \oplus \dots \oplus \mathrm{Ker} (A - \lambda_{r} I_{n})
$$

C'est exactement dire que $A$ est diagonalisable.

Remarque : pour la réciproque, on peut aussi utiliser le lemme des noyaux (voir le chapitre « Décomposition de Dunford et réduction de Jordan »).

### Corollaire 1.

Une matrice $A \in M_{n}(\mathbb{K})$ est diagonalisable sur K si et seulement si elle admet un polynôme annulateur scindé à racines simples dans K.

### Corollaire 2.

Soit $f$ un endomorphisme de $E$, diagonalisable sur $\mathbb{K}$. Si $F$ est un sous-espace vectoriel de $E$ stable par $f$, alors la restriction $f_{|F}$ est encore diagonalisable sur $\mathbb{K}$.

Démonstration. En effet,

$$
\mu_{f} (f) = 0 \implies \mu_{f} (f_{| F}) = 0 \implies \mu_{f_{| F}} \text { divise } \mu_{f}.
$$

Mais si $\mu_{f}$ est scindé à racines simples dans $\mathbb{K}$, tous ses diviseurs le sont aussi. En particulier, $\mu_{f|_{F}}$ est scindé à racines simples dans $\mathbb{K}$, donc $f_{|F}$ est diagonalisable.

### Mini-exercices.

1. Soit $P$ un polynôme annulateur d'un endomorphisme $f$. Montrer que, pour tout $\lambda \in \mathrm{sp}(f)$, $P(\lambda) = 0$.

2. Montrer que deux matrices semblables ont le même polynôme minimal.

3. Trouver le polynôme minimal de $A = \begin{pmatrix} -1 & 1 \\ -4 & 3 \end{pmatrix}$. Cette matrice est-elle diagonalisable? Même exercice avec $B = \begin{pmatrix} 12 & -5 \\ 30 & -13 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 1 & -2 \\ 0 & 2 & 0 \\ -1 & 1 & 0 \end{pmatrix}$, $D = \begin{pmatrix} 1 & 0 & -1 \\ 3 & -2 & 5 \\ 0 & 0 & 1 \end{pmatrix}$.

## L17 p. 6, lignes 382-533
$\Longleftarrow$ Si $\chi_{M}=X^{n}$, d'après le théorème de Cayley-Hamilton, $M^{n}=0$ donc $M$ est nilpotente.

On retrouve à nouveau la majoration de l'indice de nilpotence par la dimension de l'espace.

<!-- p. 7 -->
### II | Polynômes annulateurs et réduction

### A – Lemme des noyaux

Faisons un (grand) pas vers la réduction à l'aide du lemme fondamental suivant.

Théorème 7.18 : Lemme de décomposition des noyaux (1)

Si $P_{1}$ et $P_{2}$ sont deux polynômes premiers entre eux et $u \in \mathcal{L}(E)$, alors :

$$
\operatorname{Ker} (P_{1} P_{2} (u)) = \operatorname{Ker} (P_{1} (u)) \oplus \operatorname{Ker} (P_{2} (u))
$$

### Démonstration

Tout repose sur la relation de Bézout. $P_{1}$ et $P_{2}$ étant premiers entre eux, il existe $A, B \in \mathbb{K}[X]$ tels que :

$$
A P_{1} + B P_{2} = 1, \quad \text { ce qui implique }, \quad A (u) \circ P_{1} (u) + B (u) \circ P_{2} (u) = \mathrm{id}_{E} (*)
$$

- Montrons que $\operatorname{Ker}(P_1(u)) \cap \operatorname{Ker}(P_2(u)) = \{0_E\}$. Soit donc $x \in \operatorname{Ker}(P_1(u)) \cap \operatorname{Ker}(P_2(u))$. D'après (\*),

$$
x = A P_{1} (u) (x) + B P_{2} (u) (x) = 0_{E}
$$

- Montrons que $\operatorname{Ker}(P_1(u)) + \operatorname{Ker}(P_2(u)) \subset \operatorname{Ker}(P_1P_2(u))$. L'inclusion découle directement du fait que $\operatorname{Ker}(P_1(u))$ et $\operatorname{Ker}(P_2(u))$ sont tous les deux inclus dans $\operatorname{Ker}(P_1P_2(u))$, ce qui se montre aisément :

$$
\forall x \in \operatorname{Ker} (P_{1} (u)), \quad P_{1} P_{2} (u) (x) = P_{2} P_{1} (u) (x) = P_{2} (u) (0_{E}) = 0_{E}
$$

- Montrons enfin que $\operatorname{Ker}(P_1P_2(u)) \subset \operatorname{Ker}(P_1(u)) + \operatorname{Ker}(P_2(u))$. Soit $x \in \operatorname{Ker}(P_1P_2(u))$. Guidés par (\*), posons $x_1 = AP_1(u)(x)$ et $x_2 = BP_2(u)(x)$. On a directement $x = x_1 + x_2$ et

$$
P_{2} (u) \left(x_{1}\right) = A P_{1} P_{2} (u) (x) = 0_{E} \quad \text {et} \quad P_{1} (u) \left(x_{2}\right) = B P_{1} P_{2} (u) (x) = 0_{E}
$$

Ainsi, $x_{1} \in \text{Ker}(P_{2}(u))$ et $x_{2} \in \text{Ker}(P_{1}(u))$.

Ce théorème est valable sans hypothèse sur la dimension de E. On aboutit, par récurrence, au résultat suivant.

Théorème 7.19 : Lemme de décomposition des noyaux (2)

Si $P_{1},\ldots,P_{r}$ sont des polynômes deux à deux premiers entre eux de produit égal à $P$, alors :

$$
\operatorname{Ker} (P (u)) = \bigoplus_{i = 1}^{r} \operatorname{Ker} (P_{i} (u))
$$

Corollaire 7.20

Si $P_{1},\ldots,P_{r}$ sont des polynômes deux à deux premiers entre eux de produit $P$ et si $P$ annule $u\in\mathscr{L}(E)$,

$$
E = \bigoplus_{i = 1}^{r} \mathrm{Ker} (P_{i} (u))
$$

On peut de cette façon décomposer $E$ en somme de sous-espaces stables par $u$.

### Exercice 9

Trouver l'ensemble des solutions réelles de l'équation différentielle $y^{(3)} = y'' + y' + 2y$.

### Exercice 10

Soit $A \in \mathcal{M}_3(\mathbb{R})$ non nulle, non inversible et vérifiant $A^3 = -A$. Montrer que $A$ est semblable à $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$.

### Exercice 11

Soient $P_{1},\ldots,P_{r}$ des polynômes deux à deux premiers entre eux, de produit $P$, tels que $P$ annule $u\in\mathscr{L}(E)$. Prouver que le projecteur sur $\operatorname{Ker}(P_{i}(u))$ parallèlement à $\bigoplus\operatorname{Ker}\big(P_{j}(u)\big)$ est un polynôme en $u$.

$$
j \neq i
$$

<!-- p. 8 -->
### B – Polynômes annulateurs et diagonalisabilité

Théorème 7.21 : Condition nécessaire et suffisante de diagonalisabilité (3)

Un endomorphisme $u$ est diagonalisable si et seulement si l'une des deux conditions suivantes est vérifiée :

- Il existe un polynôme scindé à racines simples annulant $u$.

- Le polynôme minimal de $u$ est scindé à racines simples.

### Démonstration

Remarquons d'abord que les deux conditions sont équivalentes puisque tout diviseur d'un polynôme scindé à racines simples est lui-même scindé à racines simples.

Supposons que $P = (X - \lambda_{1}) \times \cdots \times (X - \lambda_{r})$ annule u, les $\lambda_{i}$ étant supposés distincts. Les facteurs étant deux à deux premiers entre eux, le lemme des noyaux indique alors que :

$$
E = \operatorname{Ker} (P (u)) = \bigoplus_{i = 1}^{r} \operatorname{Ker} (u - \lambda_{i} \mathrm{id}_{E})
$$

u est donc diagonalisable. Attention, $\operatorname{Ker}(u - \lambda_{i} id_{E})$ n'est pas nécessairement un sous-espace propre.

$\Longrightarrow$ Supposons $u$ diagonalisable et notons $\lambda_1, \ldots, \lambda_r$ ses valeurs propres toutes supposées distinctes.

On pose alors $P = (X - \lambda_{1}) \times \cdots \times (X - \lambda_{r})$. Il suffit de montrer que P annule u, ce qui est bien le cas puisque $E = \bigoplus_{i=1}^{r} E_{\lambda_{i}}(u)$ et pour tout $x \in E_{\lambda_{i}}$,

$$
P(u)(x) = \left[\prod_{\substack{k = 1\\ k\neq i}}^{r}(u - \lambda_{k}\mathbf{id}_{E})\right]\circ (u - \lambda_{i}\mathbf{id}_{E})(x) = 0_{E}
$$

De la même manière, une matrice est diagonalisable si, et seulement si elle est annulée par un polynôme simplement scindé. Inutile d'aller chercher le polynôme minimal si les racines sont simples...

Ce théorème montre également que pour que $M$ soit diagonalisable, $\pi_M$ ne doit pas contenir de facteur de la forme $(X - \lambda)^{\alpha}$ avec $\alpha > 1$.

### Exemples

- Si $p$ est un projecteur, $X(X - 1)$ annule $p$. Comme il est simplement scindé, $p$ est diagonalisable.

- Si $s$ est une symétrie, $(X - 1)(X + 1)$ annule $s$. Comme il est simplement scindé, $s$ est diagonalisable.

Attention, les polynômes précédents ne sont pas toujours minimaux (mais peu importe!).

### Exercice 12

Préciser si les matrices suivantes sont diagonalisables: $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 2 \end{bmatrix}$, $C = \begin{bmatrix} -1 & 3 & 2 \\ -1 & 3 & 1 \\ -3 & 3 & 4 \end{bmatrix}$.

### Exercice 13

| Montrer que tous les éléments d'un sous-groupe fini de $(\mathrm{GL}_{n}(\mathbb{C}), \times)$ sont diagonalisables.

Nous pouvons alors démontrer un précieux corollaire de ce théorème.

Corollaire 7.22

Si $u$ est diagonalisable, alors pour tout sous-espace vectoriel $F$ non réduit à $\{0_E\}$ et stable par $u$, l'endomorphisme induit par $u$ sur $F$ est diagonalisable.

### Démonstration

$\pi_{u}$ annule $u_{|F}$. $\pi_{u}$ étant scindé à racines simples (puisque u diagonalisable), $u_{|F}$ est diagonalisable.

### Exercice 14

Trouver, pour les matrices $A$ et $C$ de l'exercice 12, l'ensemble des sous-espaces stables.

<!-- p. 9 -->
### C – Réduction des endomorphismes à polynômes annulateurs scindés

## L22 p. 12, lignes 14-111
### Démonstration.

- $\Longrightarrow$. Par le théorème 1, les sous-espaces propres de $f$ sont en somme directe. Notons $F = E_{\lambda_1} \oplus \cdots \oplus E_{\lambda_r}$. Comme $f$ est supposé diagonalisable, alors il existe une base de $E$ formée de vecteurs propres de $f$. Mais ces vecteurs propres sont aussi des éléments de $F$. Ainsi $F$ contient une base de $E$. On en conclut que $E = F = E_{\lambda_1} \oplus \cdots \oplus E_{\lambda_r}$.

- $\Longleftarrow$. Par hypothèse, les sous-espaces propres sont en somme directe dans $E$. On choisit une base pour chacun des sous-espaces propres $E_{\lambda} = \operatorname{Ker}(f - \lambda \operatorname{id}_E)$. Les vecteurs de chacune de ces bases sont des vecteurs propres de $f$. L'union de ces bases est une base de $E$ formée de vecteurs propres de $f$, donc $f$ est diagonalisable.

### 3.2. Rappels sur les polynômes

Rappelons quelques définitions. Soit $P(X)\in\mathbb{K}[X]$ un polynôme.

- $\lambda \in \mathbb{K}$ est racine de $P$ si $P(\lambda) = 0$.

- $\lambda \in \mathbb{K}$ est racine de $P$ si et seulement si $P(X) = (X - \lambda)Q(X)$ pour un polynôme $Q \in \mathbb{K}[X]$.

- La multiplicité de $\lambda \in \mathbb{K}$ dans $P$ est le plus grand entier $m$ tel que $P(X) = (X - \lambda)^m Q(X)$ pour un polynôme $Q \in \mathbb{K}[X]$.

Notation. On note $m(\lambda)$ la multiplicité de $\lambda$ comme racine de P.

- Une racine de multiplicité 1 est une racine simple.

- Une racine de multiplicité 2 est une racine double...

- Si $\lambda$ n'est pas racine de $P$, on posera $m(\lambda) = 0$.

Exemple 13.

- $P(X) = (X - 2)^3 (X^2 + X + 1) \in \mathbb{R}[X]$ admet 2 comme racine, et sa multiplicité est 3.

- Le même polynôme considéré cette fois dans $\mathbb{C}[X]$ s'écrit

$$
P (X) = (X - 2)^{3} \left(X + \frac {1}{2} + \mathrm{i} \frac {\sqrt {3}}{2}\right) \left(X + \frac {1}{2} - \mathrm{i} \frac {\sqrt {3}}{2}\right).
$$

Les racines complexes $-\frac{1}{2} \pm i \frac{\sqrt{3}}{2}$ sont chacune de multiplicité 1.

Exemple 14.

Si $\lambda_1, \ldots, \lambda_r$ sont deux à deux distincts et si

$$
P (X) = (X - \lambda_{1})^{m_{1}} \dots (X - \lambda_{r})^{m_{r}},
$$

alors $m_{i}$ est la multiplicité de $\lambda_{i}$ dans $P(X)$, pour tout i ( $1 \leqslant i \leqslant r$ ).

### Définition 8.

Un polynôme $P(X)\in\mathbb{K}[X]$ est scindé sur $\mathbb{K}$ s'il s'écrit

$$
P (X) = a_{n} (X - \lambda_{1}) \dots (X - \lambda_{n})
$$

<!-- p. 13 -->
pour certains $\lambda_{i}\in\mathbb{K}$ et un $a_{n}\in\mathbb{K}^{*}$.

Souvent, on regroupe les racines égales et on écrit :

$$
P (X) = a_{n} (X - \lambda_{1})^{m (\lambda_{1})} \dots (X - \lambda_{r})^{m (\lambda_{r})}
$$

avec les $\lambda_{i}$ deux à deux distinctes et leurs multiplicités $m(\lambda_{i})\geqslant 1$.

Exemple 15.

- Le polynôme $P(X) = (X - 2)^3 (X^2 + X + 1) \in \mathbb{R}[X]$ n'est pas scindé sur $\mathbb{R}$, car $X^2 + X + 1$ n'a pas de racine réelle. Par contre, il est scindé sur $\mathbb{C}$ (voir le commentaire ci-dessous).

- Le polynôme $P(X) = X^2 + 4X - 3$ est scindé sur $\mathbb{R}$ car ses racines sont les réels $\lambda_1 = -2 - \sqrt{7}$, $\lambda_2 = -2 + \sqrt{7}$. Il s'écrit donc aussi $P(X) = (X - \lambda_1)(X - \lambda_2)$.

Quelques commentaires importants :

- Pour un polynôme $P \in \mathbb{K}[X]$ non nul, on a :

$$
P \text { scindé sur } \mathbb {K} \quad \Longleftrightarrow \quad \sum_{\lambda \text { racine de } P} m (\lambda) = \deg P
$$

- D'après le théorème de d'Alembert-Gauss :

Tous les polynômes sont scindés lorsque le corps de base est C.

- Et donc, si $\mathbb{K} = \mathbb{C}$, on a toujours :

$$
\deg P = \sum_{\lambda \text { racine de } P} m (\lambda).
$$

### 3.3. Diagonalisation

Nous allons énoncer un critère simple qui caractérise si un endomorphisme est diagonalisable ou pas. Ce critère se base sur le polynôme caractéristique et la dimension des sous-espaces propres, pour lesquels on établit un premier lien dans la proposition suivante. Les preuves seront faites dans la section 3.6.

Proposition 7.

Soient $f$ un endomorphisme de $E$ et $\chi_f$ son polynôme caractéristique. Soit $\lambda$ une valeur propre de $f$, de multiplicité $m(\lambda)$ comme racine de $\chi_f$, et soit $E_\lambda$ le sous-espace propre associé. Alors on a

## L24 p. 10, lignes 96-175
Si un endomorphisme $u$ admet un polynôme minimal $\pi_u$, ses valeurs propres sont les racines de $\pi_u$.

Démonstration page 123

Principe de démonstration. Écrire $\pi_{u} = (X - \mu)P$, et prendre $x$ tel que $P(u)(x) \neq 0$.

<!-- p. 24 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

Le théorème suivant donne une condition nécessaire et suffisante pour être diagonalisable, en utilisant cette fois-ci les polynômes annulateurs.

Théorème 30

L'endomorphisme $u$ est diagonalisable si, et seulement s'il possède un polynôme annulateur scindé à racines simples.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 124

Principe de démonstration. Considérer le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$ pour le sens

direct et utiliser le lemme de décomposition des noyaux pour la réciproque.

Ex. 34. On retrouve que les projecteurs et les symétries sont diagonalisables puisque annulés respectivement par les polynômes $X^{2} - X$ et $X^{2} - 1$ scindés à racines simples.

Ex. 35. On retrouve qu'une matrice est diagonalisable si, et seulement si, sa transposée l'est. En effet, si A est diagonalisable, on peut donc trouver un polynôme P scindé à racines simples tel que $P(A) = 0$ et alors $P(A^{T}) = P(A)^{T} = 0$, ce qui prouve que $A^{T}$ est diagonalisable.

La réciproque s'obtient en appliquant ce résultat à $A^{T}$.

Ex. 36. Soit $\sigma \in S_n$. Considérons la matrice $A_{\sigma} \in \mathcal{M}_n(\mathbb{C})$ dont tous les coefficients sont nuls excepté ceux d'indices $(\sigma(j), j)$ qui sont égaux à 1. L'endomorphisme $u_{\sigma}$ associé à $A_{\sigma}$ dans la base canonique $(e_1, \ldots, e_n)$ de $\mathbb{C}^n$ vérifie: $\forall j \in [[1, n]] u_{\sigma}(e_j) = e_{\sigma(j)}$.

Soit $k \in \mathbb{N}$. Il est donc clair que $u_{\sigma}^{k}(e_{j}) = e_{\sigma^{k}(j)}$ pour tout $j \in [1, n]$, ce qui prouve que $u_{\sigma}^{k} = u_{\sigma^{k}}$. Comme $\sigma$ appartient au groupe fini $S_{n}$, il est d'ordre fini et il existe donc $N \in \mathbb{N}^*$ tel que $\sigma^{N} = \mathrm{Id}_{[1,n]}$. Cela prouve que $u_{\sigma}^{N} = \mathrm{Id}_{\mathbb{C}^{n}}$ et donc que $u_{\sigma}$ est annulé par le polynôme scindé à racines simples $X^{N} - 1$ (ses racines sont les $N$ racines $N$ -ièmes de l'unité).

Ainsi, $u_{\sigma}$ est diagonalisable, et donc aussi $A_{\sigma}$.

Ex. 37. Soit $M = \left( \begin{array}{cc} A & C \\ 0 & B \end{array} \right)$ une matrice triangulaire par blocs. Supposons $M$ diagonalisable et montrons qu'il en est de même de $A$ et $B$.

Considérons un polynôme $P$ scindé simple annulateur de $M$. Par opérations par blocs, on a :

$$
0 = P (M) = \left( \begin{array}{cc} P (A) & * \\ 0 & P (B) \end{array} \right).
$$

Ainsi $A$ et $B$ sont annulées par le polynôme $P$ scindé simple, donc sont diagonalisables.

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

## L24 p. 32, lignes 372-394
<!-- p. 33 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

Soit $\lambda$ une valeur propre de $u$ ; comme $u$ et $v$ commutent, il en est de même de $u - \lambda \mathrm{Id}_E$ et $v$. D'après la proposition 11 de la page 57, $E_{\lambda}(u) = \mathrm{Ker}(u - \lambda \mathrm{Id}_E)$ est stable par $v$.

Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

### Proposition 13

- On sait, d'après la proposition 12, que toute valeur propre de $u$ est racine de $\pi_u$.

- Réciproquement, soit $\mu$ une racine de $\pi_{u}$.

On peut alors écrire $\pi_u = (X - \mu)P$, avec $0 \leqslant \deg(P) < \deg(\pi_u)$. Par minimalité de $\pi_u$, le polynôme $P$ n'est pas annulateur de $u$, donc $P(u) \neq 0$ et il existe $x \in E$ tel que $y = P(u)(x) \neq 0$. Alors, $u(y) - \mu y = (u - \mu \mathrm{Id}_E)(P(u)(x)) = \pi_u(u)(x) = 0$, ce qui prouve que $\mu$ est valeur propre de $u$.

## L24 p. 34, lignes 453-476
Théorème 29 Écrivons $\chi_{u}=Q\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine dans $\mathbb{K}$. On a :

$$
\sum_{\lambda \in \operatorname{Sp} (u)} \dim E_{\lambda} (u) \leqslant \sum_{\lambda \in \operatorname{Sp} (u)} m (\lambda) = \dim E - \deg Q.
$$

L'endomorphisme $u$ est diagonalisable si, et seulement si, $\sum_{\lambda \in \mathrm{Sp}(u)} \dim E_{\lambda}(u) = \dim E$ d'après la proposition 26 de la page 110, c'est-à-dire si, et seulement si, $\deg Q = 0$ et $\dim E_{\lambda}(u) = m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$, ce qui est la caractérisation annoncée.

### Théorème 30

- Supposons $u$ diagonalisable et montrons que le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$, qui est scindé à racines simples, est annulateur de $u$. Comme $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ par hypothèse, il suffit de montrer que la restriction de l'endomorphisme $v = \prod_{\lambda \in \mathrm{Sp}(u)} (u - \lambda \operatorname{Id}_E)$ à chaque sous-espace propre est nulle. Soit donc $\mu \in \mathrm{Sp}(u)$ et $x \in E_{\mu}(u)$. On a alors $(u - \mu \operatorname{Id}_E)(x) = 0$ et puisque $v = \left( \prod_{\lambda \neq \mu} (u - \lambda \operatorname{Id}_E) \right) \circ (u - \mu \operatorname{Id}_E)$, on en déduit $v(x) = 0$.

<!-- p. 35 -->
- Supposons $u$ annulé par un polynôme $P = \prod_{i=1}^{p} (X - \lambda_i)$ scindé à racines simples. Comme $P$ est annulateur de $u$, on sait que $\operatorname{Sp}(u) \subset \{\lambda_1, \ldots, \lambda_p\}$ (cf. proposition 12 de la page 100). Comme les $\lambda_i$ sont deux à deux distincts, les polynômes $X - \lambda_i$ sont deux à deux premiers entre eux et le lemme de décomposition des noyaux donne $E = \bigoplus_{i=1}^{p} E_{\lambda_i}(u)$.

En supprimant les $\lambda_{i}$ non valeurs propres de u, pour lesquels $E_{\lambda_{i}}(u)=\{0\}$, on obtient que la somme des sous-espaces propres de u est égale à E, donc que u est diagonalisable.

Théorème 37 On commence par montrer le résultat dans le cas d'un endomorphisme trigonalisable, puis pour toute matrice de $\mathcal{M}_{n}(\mathbb{IK})$, ce qui le prouvera également pour tout endomorphisme.

- Montrons le résultat pour un endomorphisme trigonalisable.

Supposons donc que la matrice de $u$ dans une base $(e_1, \ldots, e_n)$ soit triangulaire supérieure de diagonale $(\lambda_1, \ldots, \lambda_n)$. Posons $F_k = \operatorname{Vect}(e_1, \ldots, e_k)$, pour tout $k \in [0, n]$, avec donc $F_0 = \{0\}$ et $F_n = E$.

Soit $k \in [1, n]$. Par la forme triangulaire supérieure de la matrice de $u$ dans $\mathcal{B}$, on a :

## L25 p. 4, lignes 117-135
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

## L25 p. 13, lignes 150-178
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

Par exemple, les deux méthodes suivantes illustrent deux utilisations possibles d'un polynôme annulateur non nul d'une matrice $M \in \mathrm{GL}_n(\mathbb{K})$ : calcul des puissances successives, calcul de l'inverse.

<!-- p. 14 -->

## L25 p. 17, lignes 296-324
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

## L28 p. 9, lignes 96-175
Si un endomorphisme $u$ admet un polynôme minimal $\pi_u$, ses valeurs propres sont les racines de $\pi_u$.

Démonstration page 123

Principe de démonstration. Écrire $\pi_{u} = (X - \mu)P$, et prendre $x$ tel que $P(u)(x) \neq 0$.

<!-- p. 23 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

Le théorème suivant donne une condition nécessaire et suffisante pour être diagonalisable, en utilisant cette fois-ci les polynômes annulateurs.

Théorème 30

L'endomorphisme $u$ est diagonalisable si, et seulement s'il possède un polynôme annulateur scindé à racines simples.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 124

Principe de démonstration. Considérer le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$ pour le sens

direct et utiliser le lemme de décomposition des noyaux pour la réciproque.

Ex. 34. On retrouve que les projecteurs et les symétries sont diagonalisables puisque annulés respectivement par les polynômes $X^{2} - X$ et $X^{2} - 1$ scindés à racines simples.

Ex. 35. On retrouve qu'une matrice est diagonalisable si, et seulement si, sa transposée l'est. En effet, si A est diagonalisable, on peut donc trouver un polynôme P scindé à racines simples tel que $P(A) = 0$ et alors $P(A^{T}) = P(A)^{T} = 0$, ce qui prouve que $A^{T}$ est diagonalisable.

La réciproque s'obtient en appliquant ce résultat à $A^{T}$.

Ex. 36. Soit $\sigma \in S_n$. Considérons la matrice $A_{\sigma} \in \mathcal{M}_n(\mathbb{C})$ dont tous les coefficients sont nuls excepté ceux d'indices $(\sigma(j), j)$ qui sont égaux à 1. L'endomorphisme $u_{\sigma}$ associé à $A_{\sigma}$ dans la base canonique $(e_1, \ldots, e_n)$ de $\mathbb{C}^n$ vérifie: $\forall j \in [[1, n]] u_{\sigma}(e_j) = e_{\sigma(j)}$.

Soit $k \in \mathbb{N}$. Il est donc clair que $u_{\sigma}^{k}(e_{j}) = e_{\sigma^{k}(j)}$ pour tout $j \in [1, n]$, ce qui prouve que $u_{\sigma}^{k} = u_{\sigma^{k}}$. Comme $\sigma$ appartient au groupe fini $S_{n}$, il est d'ordre fini et il existe donc $N \in \mathbb{N}^*$ tel que $\sigma^{N} = \mathrm{Id}_{[1,n]}$. Cela prouve que $u_{\sigma}^{N} = \mathrm{Id}_{\mathbb{C}^{n}}$ et donc que $u_{\sigma}$ est annulé par le polynôme scindé à racines simples $X^{N} - 1$ (ses racines sont les $N$ racines $N$ -ièmes de l'unité).

Ainsi, $u_{\sigma}$ est diagonalisable, et donc aussi $A_{\sigma}$.

Ex. 37. Soit $M = \left( \begin{array}{cc} A & C \\ 0 & B \end{array} \right)$ une matrice triangulaire par blocs. Supposons $M$ diagonalisable et montrons qu'il en est de même de $A$ et $B$.

Considérons un polynôme P scindé simple annulateur de M. Par opérations par blocs, on a :

$$
0 = P (M) = \left( \begin{array}{cc} P (A) & * \\ 0 & P (B) \end{array} \right).
$$

Ainsi $A$ et $B$ sont annulées par le polynôme $P$ scindé simple, donc sont diagonalisables.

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

## L28 p. 31, lignes 372-394
<!-- p. 32 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

Soit $\lambda$ une valeur propre de $u$ ; comme $u$ et $v$ commutent, il en est de même de $u - \lambda \mathrm{Id}_E$ et $v$. D'après la proposition 11 de la page 57, $E_{\lambda}(u) = \mathrm{Ker}(u - \lambda \mathrm{Id}_E)$ est stable par $v$.

Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

### Proposition 13

- On sait, d'après la proposition 12, que toute valeur propre de $u$ est racine de $\pi_u$.

- Réciproquement, soit $\mu$ une racine de $\pi_{u}$.

On peut alors écrire $\pi_u = (X - \mu)P$, avec $0 \leqslant \deg(P) < \deg(\pi_u)$. Par minimalité de $\pi_u$, le polynôme $P$ n'est pas annulateur de $u$, donc $P(u) \neq 0$ et il existe $x \in E$ tel que $y = P(u)(x) \neq 0$. Alors, $u(y) - \mu y = (u - \mu \mathrm{Id}_E)(P(u)(x)) = \pi_u(u)(x) = 0$, ce qui prouve que $\mu$ est valeur propre de $u$.

## L28 p. 33, lignes 453-476
Théorème 29 Écrivons $\chi_{u}=Q\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine dans $\mathbb{K}$. On a :

$$
\sum_{\lambda \in \operatorname{Sp} (u)} \dim E_{\lambda} (u) \leqslant \sum_{\lambda \in \operatorname{Sp} (u)} m (\lambda) = \dim E - \deg Q.
$$

L'endomorphisme $u$ est diagonalisable si, et seulement si, $\sum_{\lambda \in \mathrm{Sp}(u)} \dim E_{\lambda}(u) = \dim E$ d'après la proposition 26 de la page 110, c'est-à-dire si, et seulement si, $\deg Q = 0$ et $\dim E_{\lambda}(u) = m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$, ce qui est la caractérisation annoncée.

### Théorème 30

- Supposons $u$ diagonalisable et montrons que le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$, qui est scindé à racines simples, est annulateur de $u$. Comme $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ par hypothèse, il suffit de montrer que la restriction de l'endomorphisme $v = \prod_{\lambda \in \mathrm{Sp}(u)} (u - \lambda \operatorname{Id}_E)$ à chaque sous-espace propre est nulle. Soit donc $\mu \in \mathrm{Sp}(u)$ et $x \in E_{\mu}(u)$. On a alors $(u - \mu \operatorname{Id}_E)(x) = 0$ et puisque $v = \left( \prod_{\lambda \neq \mu} (u - \lambda \operatorname{Id}_E) \right) \circ (u - \mu \operatorname{Id}_E)$, on en déduit $v(x) = 0$.

<!-- p. 34 -->
- Supposons $u$ annulé par un polynôme $P = \prod_{i=1}^{p} (X - \lambda_i)$ scindé à racines simples. Comme $P$ est annulateur de $u$, on sait que $\operatorname{Sp}(u) \subset \{\lambda_1, \ldots, \lambda_p\}$ (cf. proposition 12 de la page 100). Comme les $\lambda_i$ sont deux à deux distincts, les polynômes $X - \lambda_i$ sont deux à deux premiers entre eux et le lemme de décomposition des noyaux donne $E = \bigoplus_{i=1}^{p} E_{\lambda_i}(u)$.

En supprimant les $\lambda_{i}$ non valeurs propres de u, pour lesquels $E_{\lambda_{i}}(u)=\{0\}$, on obtient que la somme des sous-espaces propres de u est égale à E, donc que u est diagonalisable.

Théorème 37 On commence par montrer le résultat dans le cas d'un endomorphisme trigonalisable, puis pour toute matrice de $\mathcal{M}_{n}(\mathbb{IK})$, ce qui le prouvera également pour tout endomorphisme.

- Montrons le résultat pour un endomorphisme trigonalisable.

Supposons donc que la matrice de $u$ dans une base $(e_{1},\ldots,e_{n})$ soit triangulaire supérieure de diagonale $(\lambda_{1},\ldots,\lambda_{n})$. Posons $F_{k}=\mathrm{Vect}(e_{1},\ldots,e_{k})$, pour tout $k\in[[0,n]]$, avec donc $F_{0}=\{0\}$ et $F_{n}=E$.

Soit $k \in [1, n]$. Par la forme triangulaire supérieure de la matrice de $u$ dans $\mathcal{B}$, on a :
