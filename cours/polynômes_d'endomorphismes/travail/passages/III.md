# Dossier de la partie III

## Plan

I. Polynômes d'endomorphismes et sous-espaces stables
II. Polynômes annulateurs et polynôme minimal
III. Théorème de Cayley-Hamilton
  A. Énoncé et vérifications
    1. Théorème
    2. Exemples
  B. Démonstrations
    1. Par le sous-espace engendré par un vecteur
    2. Par trigonalisation
  C. Conséquences
    1. Polynôme minimal et polynôme caractéristique
    2. Recherche du polynôme minimal
    3. Endomorphismes nilpotents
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
| D4 | II, III | R49 | le polynôme minimal existe aussi pour u = 0 (il vaut X si E est non nul) : supprimer l'hypothèse « u non nul » de L17, supposer E non nul de dimension finie |
| D5 | II, III | R71,R49 | ordre imposé : existence du polynôme minimal par la dimension de L(E), racines du polynôme minimal sans Cayley-Hamilton ; les preuves par Cayley-Hamilton sont en III |
| D6 | III, V | R85,R124 | pas de cercle : R85 utilise seulement que toute matrice de M_n(C) est trigonalisable (cours de réduction), jamais le critère R124 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L16:l1-743 | E est de dimension finie, K = Q, R ou C, χ_A = det(A-XI_n) dans cette source |
| L17:l17-735 | E est de dimension finie n, u est un endomorphisme de E |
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

## Erreurs des sources déjà repérées

ERREUR | R85 | - | L24 p.35, L28 p.34 | ((u-λ_1 id_E)∘…∘(u-λ_n id_E))(u) = 0 | (u-λ_1 id_E)∘…∘(u-λ_n id_E) = 0 | la composée est déjà un endomorphisme, elle s'applique à x et non à u

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R79 | Théorème de Cayley-Hamilton : χ_u(u) = 0 et χ_A(A) = 0 | théorème | L16:l287-301,L16:l425-427,L17:l292-302,L24:l214-222,L28:l214-222 | III.A.1 | mixte ; preuves en R83 et R85 ; HP PT/PTSI |
| R80 | Vérification de Cayley-Hamilton sur une matrice 2x2 numérique | exemple | L16:l301-313 | III.A.2 | garder L16 ; HP PT/PTSI |
| R81 | Vérification de Cayley-Hamilton pour une matrice 2x2 quelconque | exemple | L16:l315-334 | III.A.2 | garder L16 ; HP PT/PTSI |
| R82 | Cayley-Hamilton pour la matrice nilpotente N et la matrice cyclique J | exemple | L16:l336-344 | III.A.2 | garder L16, avec χ unitaire : X^n et X^n-1 ; HP PT/PTSI |
| R83 | Cayley-Hamilton par le sous-espace Vect(x, u(x), …, u^(p-1)(x)) et la matrice compagnon | preuve | L16:l346-409,L17:l304-339,L24:l494-498,L28:l494-498 | III.B.1 | preuve de R79 ; mixte ; HP PT/PTSI |
| R84 | Polynôme caractéristique d'une matrice compagnon | propriété + preuve | L17:l304-339,L16:l346-409 | III.B.1 | garder L17 ; à compléter : détail de l'opération sur L_1 |
| R85 | Cayley-Hamilton par trigonalisation : cas trigonalisable, puis passage à C | preuve | L24:l470-492,L28:l470-492 | III.B.2 | autre preuve de R79 ; HP PT/PTSI |
| R86 | Le polynôme minimal divise le polynôme caractéristique, donc son degré est au plus dim E | corollaire + preuve | L16:l535-539,L17:l341-345,L24:l224-228,L24:l230,L28:l224-228,L28:l230 | III.C.1 | mixte ; HP PT/PTSI |
| R87 | Si χ_u = ∏(X-λ_i)^(m_i), alors π_u = ∏(X-λ_i)^(d_i) avec 1 ≤ d_i ≤ m_i | lemme + preuve | L16:l560-578,L17:l353-367 | III.C.1 | mixte ; HP PT/PTSI |
| R88 | Cas χ_u = (X-λ)^n : π_u = (X-λ)^d avec 1 ≤ d ≤ n | remarque | L16:l580 | III.C.1 | garder L16 ; HP PT/PTSI |
| R89 | Existence et unicité du polynôme minimal en partant du polynôme caractéristique | preuve | L16:l515-529 | III.C.1 | autre preuve de R49 ; donner surtout l'unicité par divisibilité mutuelle ; HP PT/PTSI |
| R90 | Racines du polynôme minimal et valeurs propres, par Cayley-Hamilton | preuve | L16:l551-556,L17:l353-367 | III.C.1 | autre preuve de R71 ; HP PT/PTSI |
| R91 | Chercher le polynôme minimal à partir du polynôme caractéristique | méthode | L17:l369 | III.C.2 | garder L17 ; HP PT/PTSI |
| R92 | Trois matrices nilpotentes 4x4 : même χ, polynômes minimaux X^2, X^3, X^4 | exemple | L16:l582-586 | III.C.2 | à compléter : calcul des puissances de chaque matrice ; HP PT/PTSI |
| R93 | Polynôme minimal (X-1)^2 d'une matrice 3x3 | exemple | L25:l150-156 | III.C.2 | garder L25 ; HP PT/PTSI |
| R94 | Matrice diagonale (2, 2, -5) : polynôme minimal et polynôme caractéristique | exemple | L16:l588-602 | III.C.2 | garder L16, χ unitaire ; HP PT/PTSI |
| R95 | u nilpotent ssi χ_u = X^n (dim E = n) ; de même pour A de M_n(K) | corollaire | L17:l371-375,L24:l279-283,L24:l285,L28:l279-283,L28:l285 | III.C.3 | garder L24, énoncé sur K ; preuve de L17 pour K = C, puis cas général par passage à C ; HP PT/PTSI |
| R96 | Matrice complexe nilpotente ssi χ = X^n, par Cayley-Hamilton | preuve | L17:l377-383 | III.C.3 | preuve de R95 ; HP PT/PTSI |
| R97 | L'indice de nilpotence est au plus dim E | propriété | L17:l385 | III.C.3 | garder L17 ; HP PT/PTSI |

# Extraits des sources

## L16 p. 6, lignes 279-435
2. Soit $A = \begin{pmatrix} 1 & -1 & 0 \\ -2 & -1 & -1 \\ -1 & -2 & 1 \end{pmatrix}$. Trouver une valeur propre de A et un vecteur propre associé. Montrer que les vecteurs $w_{1} = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ et $w_{2} = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$ engendrent un sous-espace stable de dimension 2 de cette matrice. En déduire une matrice P telle que $P^{-1}AP$ soit une matrice diagonale par blocs.

3. Soit $f$ l'application linéaire définie par la matrice $A = \begin{pmatrix} -2 & 0 & -2 \\ -1 & 1 & -1 \\ 4 & 0 & 4 \end{pmatrix}$. Soit $g$ l'application linéaire définie par la matrice $B = \begin{pmatrix} 2 & 0 & 1 \\ 3 & 3 & 3 \\ -2 & 0 & -1 \end{pmatrix}$. Montrer que $f \circ g = g \circ f$. Calculer Ker $g$ et Im $g$, et vérifier qu'ils sont stables par $f$. Calculer Ker $f$ et Im $f$, et vérifier qu'ils sont stables par $g$.

### 3. Théorème de Cayley-Hamilton

### 3.1. Énoncé

Théorème 1 (de Cayley-Hamilton).

Soit $A\in M_{n}(\mathbb{K})$ .Alors

$$
\chi_{A} (A) = 0.
$$

De même, soit $f \in \mathcal{L}(E)$, avec $E$ de dimension finie. Alors

$$
\chi_{f} (f) = 0.
$$

L'égalité $\chi_{A}(A)=0$ signifie que le polynôme caractéristique appliqué à A donne la matrice nulle. L'égalité $\chi_{f}(f)=0$ signifie que le polynôme caractéristique appliqué à f donne l'application nulle. Exemple 6.

Soit $A = \begin{pmatrix} 1 & -2 \\ 1 & -1 \end{pmatrix} \in M_2(\mathbb{R})$. Le polynôme caractéristique de $A$ est

$$
\chi_{A} (X) = \det (A - X I_{2}) = \left| \begin{array}{cc} 1 - X & -2 \\ 1 & -1 - X \end{array} \right| = (1 - X) (-1 - X) + 2 = X^{2} + 1.
$$

Vérifions le théorème de Cayley-Hamilton sur cet exemple, en calculant $\chi_{A}(A)$ :

$$
\chi_{A} (A) = A^{2} + I_{2} = -I_{2} + I_{2} = 0.
$$

Exemple 7.

Plus généralement, en dimension 2, posons

$$
A = \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) \in M_{2} (\mathbb {R}).
$$

On sait que

$$
\chi_{A} (X) = X^{2} - (a + d) X + a d - b c.
$$

Vérifions que $\chi_{A}(A)=0$ :

<!-- p. 7 -->
$$
\begin{array}{l} \chi_{A} (A) = A^{2} - (a + d) A + (a d - b c) I_{2} \\ \qquad = \left( \begin{array}{cc} a^{2} + b c & a b + b d \\ a c + c d & b c + d^{2} \end{array} \right) - (a + d) \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) + \left( \begin{array}{cc} a d - b c & 0 \\ 0 & a d - b c \end{array} \right) \\ \qquad = \left( \begin{array}{cc} 0 & 0 \\ 0 & 0 \end{array} \right) \end{array}
$$

Exemple 8.

Soient les deux matrices de $M_{n}(\mathbb{K})$ suivantes :

$$
N = \left( \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & \ddots & \ddots & 0 \\ \vdots & & & \ddots & 1 \\ 0 & \dots & \dots & \dots & 0 \end{array} \right) \qquad \text {et} \qquad J = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & 1 \\ 1 & 0 & \dots & \dots & 0 \\ 0 & 1 & \ddots & & \vdots \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \dots & 0 & 1 & 0 \end{array} \right).
$$

D'une part, $\chi_N(X) = (-1)^n X^n$ et on a bien $N^n = 0$. D'autre part, $\chi_J(X) = (-1)^n (X^n - 1)$ et on a bien $J^n = I_n$.

### 3.2. Preuve

Démonstration du théorème de Cayley-Hamilton.

On suppose $E$ de dimension finie $n$. Soit $f$ un endomorphisme de $E$. Soit $x$ un vecteur non nul de $E$. Soit $1 \leqslant p \leqslant n$ le plus grand entier tel que la famille

$$
\left(x, f (x), \dots , f^{p - 1} (x)\right)
$$

soit libre. Alors, forcément, la famille

$$
\left(x, f (x), \dots , f^{p - 1} (x), f^{p} (x)\right)
$$

est liée et, plus précisément,

$$
c_{0} x + c_{1} f (x) + \dots + c_{p - 1} f^{p - 1} (x) + f^{p} (x) = 0\tag{1}
$$

(1)

pour certains coefficients $c_{0},\ldots ,c_{p - 1}\in \mathbb{K}$

Posons $F = \text{Vect}(x, f(x), \ldots, f^{p-1}(x))$. C'est un sous-espace vectoriel de $E$ (de dimension $p$ ) stable par $f$. En effet, notons $v_0 = x$, $v_1 = f(x)$, ..., $v_{p-1} = f^{p-1}(x)$. Alors, pour $0 \leqslant k \leqslant p-2$, on a $f(v_k) = v_{k+1} \in F$ ; et, par la relation (1),

$$
f (\nu_{p - 1}) = f^{p} (x) = -c_{0} \nu_{0} - c_{1} \nu_{1} - \dots - c_{p - 1} \nu_{p - 1} \in F.
$$

De plus, la matrice de la restriction $f_{|F}$ dans la base

$$
\left(x, f (x), \dots , f^{p - 1} (x)\right)
$$

est la matrice

$$
A = \left( \begin{array}{ccccc} 0 & \dots & \dots & 0 & -c_{0} \\ 1 & \ddots & & \vdots & \vdots \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & \vdots \\ 0 & \dots & 0 & 1 & -c_{p - 1} \end{array} \right).
$$

<!-- p. 8 -->
C'est une matrice compagnon, donc

$$
\chi_{A} (X) = \pm (X^{p} + c_{p - 1} X^{p - 1} + \dots + c_{0}).
$$

D'après le lemme 2, $\chi_A(X)$ divise $\chi_f(X)$, c'est-à-dire

$$
\chi_{f} (X) = Q (X) \chi_{A} (X)
$$

pour un certain polynôme $Q(X)\in\mathbb{K}[X]$. On a alors :

$$
\begin{array}{r l} & {\chi_{f} (f) (x) = \big (Q (f) \circ \chi_{A} (f) \big) (x)} \\ & {\qquad = Q (f) \big (\chi_{A} (f) (x) \big)} \\ & {\qquad = Q (f) \big (\pm (f^{p} (x) + c_{p - 1} f^{p - 1} (x) + \dots + c_{0} x) \big)} \\ & {\qquad = Q (f) (0)} \\ & {\qquad = 0} \end{array}
$$

Finalement, $\chi_f(f)(x) = 0$ pour tout vecteur $x$ de $E$, et donc $\chi_f(f) = 0$.

### 3.3. Polynôme annulateur

Définition 2.

On dit qu'un polynôme $P(X)$ est un polynôme annulateur de la matrice $A$ (ou de l'endomorphisme $f$ ) si $P(A) = 0$ (ou $P(f) = 0$ ).

Exemple 9.

- Soit $p: E \to E$ tel que $p^2 = p$ (c'est une projection). Alors $X^2 - X$ est un polynôme annulateur de $p$.

- Soit $r: E \to E$ tel que $r^2 = \mathrm{id}_E$ (c'est une réflexion). Alors $X^2 - 1$ est un polynôme annulateur de $r$.

Reformulation du théorème de Cayley-Hamilton :

Le polynôme caractéristique de la matrice A (resp. de l'endomorphisme f) est un polynôme annulateur de A (resp. de f).

Où chercher les valeurs propres, connaissant un polynôme annulateur mais ne connaissant pas le polynôme caractéristique ?

Proposition 3.

Si P est un polynôme annulateur de f, alors

$$

## L16 p. 10, lignes 507-610
Soient P, Q deux polynômes dans K[X]. Si $Q \neq 0$, alors il existe un unique couple $(B, R)$ tels que $B, R \in K[X]$ et :

$$
P = B Q + R \quad \text { et } \quad \deg R < \deg Q.
$$

Le polynôme R peut éventuellement être nul. En plus, R = 0 si et seulement si Q divise P. Nous prouvons les propositions 4 et 5 en même temps.

Démonstration.

- Notons $n = \dim E$. Soit $f$ un endomorphisme de $E$ et soit $\chi_f$ son polynôme caractéristique. Par le théorème de Cayley-Hamilton, le polynôme $\chi_f$ annule $f$. Ainsi, l'ensemble des polynômes $P$ non nuls vérifiant $P(f) = 0$ n'est pas vide. Choissons dans cet ensemble un polynôme $Q$ de degré minimal.

- Il est clair que tout polynôme multiple de $Q$ s'annule également en $f$. En effet, si $P = BQ$, alors $P(f) = B(f) \circ Q(f) = 0$ car $Q(f) = 0$.

- Réciproquement, soit $P \in \mathbb{K}[X]$ tel que $P(f) = 0$. On effectue la division euclidienne de $P$ par $Q$ : on obtient $P = BQ + R$ avec $\deg R < \deg Q$. Ainsi

$$
P (f) = B (f) \circ Q (f) + R (f) = 0.
$$

Comme de plus $Q(f) = 0$, alors on déduit de la division euclidienne que l'on a aussi $R(f) = 0$. Par l'absurde, si $R(X)$ n'est pas le polynôme nul, alors on a obtenu un polynôme non nul qui annule f et qui est de degré strictement inférieur à celui de Q; c'est contradictoire avec le choix de Q. Bilan : R = 0. D'où P = BQ, c'est-à-dire Q divise P.

- Vérifions l'unicité d'un tel $Q$ s'il est choisi unitaire. Supposons qu'il existe $Q_1$ et $Q_2$, tous deux de degré minimal, unitaires et annulant $f$. Alors, par ce qui précède, $Q_1$ divise $Q_2$ et de même $Q_2$ divise $Q_1$, ce qui prouve que $Q_1 = Q_2$.

### 4.2. Lien avec le polynôme caractéristique

Une conséquence immédiate de la section précédente (proposition 5) et du théorème de Cayley-Hamilton est que le polynôme minimal divise le polynôme caractéristique :

$$
\mu_{f} (X) \mathrm{divise} \chi_{f} (X)
$$

Cela va impliquer que les racines du polynôme minimal sont exactement les valeurs propres :

Proposition 6.

Soit $\lambda \in \mathbb{K}$. Alors :

$$
\lambda \text { valeur propre de } f \quad \iff \quad \mu_{f} (\lambda) = 0
$$

Démonstration.

- $\Longleftarrow$. On sait que $\mu_f$ divise $\chi_f$. Comme $\chi_f(X) = B(X) \times \mu_f(X)$ alors, si $\lambda$ est racine du polynôme minimal, $\mu_f(\lambda) = 0$ et donc $\chi_f(\lambda) = B(\lambda) \times \mu_f(\lambda) = 0$. Donc $\lambda$ est racine du polynôme caractéristique : c'est donc une valeur propre de $f$.

<!-- p. 11 -->
- $\Longrightarrow$. Réciproquement, supposons que $\lambda$ soit une valeur propre de $f$ et notons $x$ un vecteur propre, de sorte que $f(x) = \lambda x$. Alors, pour tout $k \geqslant 0$, $f^k(x) = \lambda^k x$ et plus généralement, pour tout polynôme $P \in \mathbb{K}[X]$, $P(f)(x) = P(\lambda)x$. Donc $P(\lambda)$ est valeur propre de l'endomorphisme $P(f)$. On applique ceci au polynôme minimal $\mu_f(X): \mu_f(f)(x) = \mu_f(\lambda)x$. Or, par définition du polynôme minimal, $\mu_f(f)$ est l'endomorphisme identiquement nul. Ainsi $\mu_f(f)(x) = 0$, donc par l'égalité précédente $\mu_f(\lambda)x = 0$. Comme $x \neq 0$, alors $\mu_f(\lambda) = 0$.

### Comment trouver le polynôme minimal d'une matrice?

Comme le polynôme minimal divise le polynôme caractéristique, alors on a le résultat suivant :

### Lemme 3.

Soit $A \in M_{n}(\mathbb{K})$. On suppose que le polynôme caractéristique de $A$ est scindé :

$$
\chi_{A} (X) = \pm (X - \lambda_{1})^{m_{1}} \dots (X - \lambda_{r})^{m_{r}}
$$

$où m_{1},\ldots,m_{r}\geqslant1,\lambda_{1},\ldots,\lambda_{r}\in\mathbb{K}$ sont deux à deux distincts. Alors :

$$
\mu_{A} (X) = (X - \lambda_{1})^{k_{1}} \dots (X - \lambda_{r})^{k_{r}}
$$

pour certains entiers $1 \leqslant k_{i} \leqslant m_{i}$ ( $i = 1, \ldots, r$ ).

Un cas particulier important : si le polynôme caractéristique est $\pm(X-\lambda)^{n}$, alors le polynôme minimal est $(X-\lambda)^{d}$ avec $1\leqslant d\leqslant n$.

### Exemple 11.

Voici trois exemples, à vous de faire les calculs.

<table><tr><td>A</td><td> $\begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$ </td><td> $\begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$ </td><td> $\begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$ </td></tr><tr><td> $\chi_A(X)$ </td><td> $X^4$ </td><td> $X^4$ </td><td> $X^4$ </td></tr><tr><td> $\mu_A(X)$ </td><td> $X^2$ </td><td> $X^3$ </td><td> $X^4$ </td></tr></table>

Exemple 12 (Polynôme minimal d'une matrice diagonale).

Soit

$$
D = \left( \begin{array}{cccc} \lambda_{1} & 0 & \dots & 0 \\ 0 & \lambda_{2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right).
$$

Alors $\mu_{D}(X)=\prod_{\lambda\in\mathrm{sp}(D)}(X-\lambda)$ où $\mathrm{sp}(D)=\{\lambda_{1},\ldots,\lambda_{n}\}$ et les valeurs propres sont comptées sans multiplicité. Par exemple, si

$$
D = \left( \begin{array}{ccc} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -5 \end{array} \right),
$$

alors $\lambda_1 = 2$, $\lambda_2 = 2$ et $\lambda_3 = -5$. Donc $\operatorname{sp}(D) = \{2, -5\}$. Le polynôme minimal est $\mu_D(X) = (X - 2)(X + 5)$. Le polynôme caractéristique, quant à lui, est $\chi_D(X) = -(X - 2)^2(X + 5)$.

<!-- p. 12 -->
### 4.3. Diagonalisation

Nous arrivons à une nouvelle condition nécessaire et suffisante de diagonalisation.

### Théorème 2.

## L17 p. 5, lignes 284-393
- Le polynôme $X^2 - 1$ annule toute symétrie vectorielle $s$ mais on peut avoir $\mathrm{Sp}(s) = \{1\}$ ou $\mathrm{Sp}(s) = \{-1\}$.

### Exercice 8

Trouver les valeurs propres de la matrice de taille $n \times n$ qui ne contient que des 1.

### D – Théorème de Cayley-Hamilton

Il est un polynôme que l'on a laissé de côté depuis bien longtemps et dont les racines sont exactement les valeurs propres de l'endomorphisme $u$ : son polynôme caractéristique. Mettons fin au suspense, le polynôme caractéristique est un polynôme annulateur! C'est l'objet du fameux théorème de Cayley-Hamilton.

### Théorème 7.14 : Théorème de Cayley-Hamilton

Le polynôme caractéristique d'un endomorphisme en dimension finie (ou d'une matrice) est un polynôme annulateur. Autrement dit, si E est de dimension finie,

$$
\forall u \in \mathcal {L} (E), \quad \chi_{u} (u) = 0_{\mathcal {L} (E)}
$$

Voici une démonstration classique et instructive du théorème; cette dernière n'est pas exigible aux concours.

### Démonstration

Soit $u \in \mathcal{L}(E)$, $E$ étant supposé de dimension finie. Montrer que $\chi_u(u) = 0_{\mathcal{L}(E)}$ revient à montrer que :

$$
\forall x \in E, \quad \chi_{u} (u) (x) = 0_{E}
$$

La propriété étant immédiate pour $x=0_{E}$, nous allons considérer par la suite un vecteur $x$ fixé non nul.

- $E$ étant de dimension finie, l'ensemble non vide $\mathcal{N}_x = \{k \in \mathbb{N}^* \mid (x, u(x), \ldots, u^{k-1}(x)) \text{ libre}\}$ est majoré. Notons $p$ son plus grand élément et $F = \text{Vect}(x, u(x), \ldots, u^{p-1}(x))$. Par maximalité de $p$,

$$
\exists \lambda_{0}, \lambda_{1}, \ldots , \lambda_{p - 1} \in \mathbb {K}, u^{p} (x) = \lambda_{0} x + \lambda_{1} u (x) + \dots + \lambda_{p - 1} u^{p - 1} (x)
$$

- $F$ est stable par $u$. En effet, $u(F) = \text{Vect}(u(x), \ldots, u^{p-1}(x), u^p(x)) \subset F$.

<!-- p. 6 -->
- Considérons la matrice de l'endomorphisme induit $u_{|F}$ dans la base $(x, u(x), \ldots, u^{p-1}(x))$ et son polynôme caractéristique :

$$
M = \operatorname{Mat} (u_{| F}) = \left[ \begin{array}{ccccc} 0 & 0 & \dots & 0 & \lambda_{0} \\ 1 & \ddots & \ddots & \vdots & \lambda_{1} \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & 0 & \vdots \\ 0 & \dots & 0 & 1 & \lambda_{p - 1} \end{array} \right] \quad \text {et} \quad \chi_{u_{| F}} = \chi_{M} = \left| \begin{array}{ccccc} X & 0 & \dots & 0 & -\lambda_{0} \\ -1 & \ddots & \ddots & \vdots & -\lambda_{1} \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & X & \vdots \\ 0 & \dots & 0 & -1 & X - \lambda_{p - 1} \end{array} \right| = X^{p} - \sum_{k = 0}^{p - 1} \lambda_{k} X^{k}
$$

par exemple au moyen de l'opération $L_{1} \leftarrow \sum_{k=1}^{p} X^{k-1} L_{k}$.

Comme $u^{p}(x)=\lambda_{0}x+\lambda_{1}u(x)+\cdots+\lambda_{p-1}u^{p-1}(x)$, on vient de montrer que $\chi_{u|_{F}}(u)(x)=0_{E}$.

- Comme $\chi_{u|_F}$ divise $\chi_u$, il existe $P \in \mathbb{K}[X]$ tel que $\chi_u = P \times \chi_{u|_F} \cdot \chi_u(u) = P(u) \circ \chi_{u|_F}(u)$ donc:

$$
\chi_{u} (u) (x) = P (u) \big (\chi_{u_{| F}} (u) (x) \big) = P (u) (0_{E}) = 0_{E}
$$

C'est bien ce que nous cherchions à démontrer.

Le polynôme minimal d'un endomorphisme divise donc le polynôme caractéristique. Ainsi, $\deg(\pi_u) \leqslant \dim(E)$.

### Corollaire 7.15

Le degré du polynôme minimal est inférieur ou égal à $\dim(E)$.

On peut déduire directement du théorème de Cayley-Hamilton un nouveau résultat (même si l'on peut démontrer ce dernier par des moyens plus élémentaires).

### Théorème 7.16

Les racines du polynôme minimal d'un endomorphisme sont, comme pour le polynôme caractéristique, exactement ses valeurs propres.

### Démonstration

Notons $\lambda_1, \ldots, \lambda_r$ les $r$ valeurs propres distinctes de $u \in \mathcal{L}(E)$. Elles sont déjà racines de $\pi_u$ en tant que polynôme annulateur :

$$
(X - \lambda_{1}) \times \dots \times (X - \lambda_{r}) | \pi_{u}
$$

Mais comme le polynôme minimal divise le polynôme caractéristique, on peut écrire, en notant $m_{i}$ la multiplicité de la valeur propre $\lambda_{i}$,

$$
\pi_{u} \mid (X - \lambda_{1})^{m_{1}} \times \dots \times (X - \lambda_{r})^{m_{r}}
$$

$\pi_{u}$ est donc de la forme $(X-\lambda_{1})^{d_{1}}\times\cdots\times(X-\lambda_{r})^{d_{r}}$ avec, pour tout $i\in[1,r]$, $1\leqslant d_{i}\leqslant m_{i}$.

La recherche d'un polynôme minimal s'en trouve ainsi facilitée. En effet, si $\chi_{M} = (X - 2)^{2}(X - 5)$, il n'y a que deux expressions possibles pour $\pi_{M}: \quad \pi_{M} = (X - 2)(X - 5) \quad \text{ou} \quad \pi_{M} = (X - 2)^{2}(X - 5)$. Il suffit alors de calculer $(M - 2I_{n})(M - 5I_{n})$ pour pouvoir conclure.

— Proposition 7.17

Une matrice de $\mathcal{M}_{n}(\mathbb{C})$ est nilpotente si, et seulement si, son polynôme caractéristique est $X^{n}$.

Donnons une nouvelle preuve de ce résultat déjà démontré dans le précédent chapitre de réduction.

### Démonstration

$\implies$ Si $M$ est nilpotente, il existe $p \in \mathbb{N}^*$ tel que $X^p$ annule $M$. 0 est donc la seule valeur propre possible de $M$. Comme $M$ admet au moins une valeur propre (complexe), $\operatorname{Sp}(M) = \{0\}$ puis $\chi_M = X^n$.

$\Longleftarrow$ Si $\chi_{M}=X^{n}$, d'après le théorème de Cayley-Hamilton, $M^{n}=0$ donc $M$ est nilpotente.

On retrouve à nouveau la majoration de l'indice de nilpotence par la dimension de l'espace.

<!-- p. 7 -->
### II | Polynômes annulateurs et réduction

### A – Lemme des noyaux

Faisons un (grand) pas vers la réduction à l'aide du lemme fondamental suivant.

## L24 p. 29, lignes 206-238
$$
P^{-1} A P = \left( \begin{array}{ccc} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{array} \right) \qquad \text { avec } \qquad \gamma = -1 \quad \text { puisque tr } A = -2.
$$

On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à A, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

Théorème 37 (Théorème de Cayley-Hamilton)

Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_{u}(u)=0$.

De même, si $A \in \mathcal{M}_n(\mathbb{K})$, alors $\chi_A(A) = 0$.

-Démonstration (non exigible) page 125.

Corollaire 38

Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie n est de degré inférieur ou égal à n.

On a le même résultat pour une matrice carrée de taille n.

Démonstration. En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré n.

### 4 Utilisation d'un polynôme annulateur

Remarque Rappelons qu'un polynôme scindé est non nul par définition.

Théorème 39

L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.

## L24 p. 30, lignes 271-293
- Soit $u$ un endomorphisme trigonalisable ayant toutes ses valeurs propres nulles. Son polynôme caractéristique est donc $X^n$ et d'après le théorème de Cayley-Hamilton, on a donc $u^n = 0$, ce qui prouve que $u$ est nilpotent.

Le deuxième résultat est la traduction matricielle de ce que l'on vient de montrer.

Remarque En particulier, une matrice triangulaire supérieure stricte est nilpotente.

### Çorollaire 42

- Si $\dim E = n$, un endomorphisme de $E$ est nilpotent si, et seulement si, son polynôme caractéristique est $X^n$.

- Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est nilpotente si, et seulement si, son polynôme caractéristique est $X^{n}$.

Démonstration. C'est une reformulation de la proposition précédente en utilisant le théorème 35 de la page 117.

### 5 Sous-espaces caractéristiques

### Théorème 43

Soit $u \in \mathcal{L}(E)$ dont le polynôme caractéristique $\chi_u = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)^{m(\lambda)}$ est scindé.

On a la décomposition :

## L24 p. 34, lignes 462-506
- Supposons $u$ diagonalisable et montrons que le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$, qui est scindé à racines simples, est annulateur de $u$. Comme $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ par hypothèse, il suffit de montrer que la restriction de l'endomorphisme $v = \prod_{\lambda \in \mathrm{Sp}(u)} (u - \lambda \operatorname{Id}_E)$ à chaque sous-espace propre est nulle. Soit donc $\mu \in \mathrm{Sp}(u)$ et $x \in E_{\mu}(u)$. On a alors $(u - \mu \operatorname{Id}_E)(x) = 0$ et puisque $v = \left( \prod_{\lambda \neq \mu} (u - \lambda \operatorname{Id}_E) \right) \circ (u - \mu \operatorname{Id}_E)$, on en déduit $v(x) = 0$.

<!-- p. 35 -->
- Supposons $u$ annulé par un polynôme $P = \prod_{i=1}^{p} (X - \lambda_i)$ scindé à racines simples. Comme $P$ est annulateur de $u$, on sait que $\operatorname{Sp}(u) \subset \{\lambda_1, \ldots, \lambda_p\}$ (cf. proposition 12 de la page 100). Comme les $\lambda_i$ sont deux à deux distincts, les polynômes $X - \lambda_i$ sont deux à deux premiers entre eux et le lemme de décomposition des noyaux donne $E = \bigoplus_{i=1}^{p} E_{\lambda_i}(u)$.

En supprimant les $\lambda_{i}$ non valeurs propres de u, pour lesquels $E_{\lambda_{i}}(u)=\{0\}$, on obtient que la somme des sous-espaces propres de u est égale à E, donc que u est diagonalisable.

Théorème 37 On commence par montrer le résultat dans le cas d'un endomorphisme trigonalisable, puis pour toute matrice de $\mathcal{M}_{n}(\mathbb{IK})$, ce qui le prouvera également pour tout endomorphisme.

- Montrons le résultat pour un endomorphisme trigonalisable.

Supposons donc que la matrice de $u$ dans une base $(e_1, \ldots, e_n)$ soit triangulaire supérieure de diagonale $(\lambda_1, \ldots, \lambda_n)$. Posons $F_k = \operatorname{Vect}(e_1, \ldots, e_k)$, pour tout $k \in [0, n]$, avec donc $F_0 = \{0\}$ et $F_n = E$.

Soit $k \in [1, n]$. Par la forme triangulaire supérieure de la matrice de $u$ dans $\mathcal{B}$, on a :

\* pour tout $i \in [[1, k - 1]]$, $(u - \lambda_k \operatorname{Id}_E)(e_i) \in F_i \subset F_{k-1}$,

\* $u(e_k) = \lambda_k e_k + x$, avec $x \in F_{k-1}$. Donc $(u - \lambda_k \operatorname{Id}_E)(e_k) \in F_{k-1}$.

On a alors :

$$
E = F_{n} \xrightarrow {u - \lambda_{n} \operatorname{Id}_{E}} F_{n - 1} \to \dots \to F_{1} \xrightarrow {u - \lambda_{1} \operatorname{Id}_{E}} F_{0} = \{0 \},
$$

ce qui donne $\left((u-\lambda_{1}\operatorname{Id}_{E})\circ\cdots\circ(u-\lambda_{n}\operatorname{Id}_{E})\right)(u)=0$, c'est-à-dire $\chi_{u}(u)=0$.

Lorsque $\mathbb{K} = \mathbb{C}$, on a donc le résultat puisque tout endomorphisme est trigonalisable.

- Dans le cas général, puisque $\mathbb{K}$ est supposé être un sous-corps de $\mathbb{C}$, il suffit de considérer toute matrice de $\mathcal{M}_n(\mathbb{IK})$ comme matrice de $\mathcal{M}_n(\mathbb{C})$ et d'appliquer le résultat précédent.

Autre démonstration $^{1}$ Soit x un vecteur non nul de E. L'exemple 33 de la page 64 montre que le plus petit sous-espace vectoriel $E_{x}$ de E contenant x et stable par u possède une base de la forme $\mathcal{B}_{x} = (x, u(x), \ldots, u^{p-1}(x))$. Dans cette base, la matrice de l'endomorphisme $u_{x}$ induit par u est la matrice compagnon d'un certain polynôme P. Or, P est le polynôme minimal de cette matrice (exemple 40 de la page 66) ainsi que son polynôme caractéristique (exemple 16 de la page 103). Donc le polynôme caractéristique de $u_{x}$ est annulateur de $u_{x}$ et comme il divise $\chi_{u}$, on a $\chi_{u}(u_{x}) = 0$.

Cela donne, en particulier, $\chi_{u}(u)(x) = \chi_{u}(u_{x})(x) = 0$. Comme $x$ est quelconque non nul, on obtient bien $\chi_{u}(u) = 0$ (on a $\chi_{u}(u)(0) = 0$ par linéarité).

1. valable sans supposer que $\mathbb{K}$ est un sous-corps de $\mathbb{C}$

<!-- p. 36 -->
### Chapitre 3. Réduction des endomorphismes

### Théorème 39

Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

## L25 p. 4, lignes 142-164
Proposition 4.15.— En dimension finie, λ est valeur propre de u si, et seulement si,  $u - \lambda Id_{E}$  n'est pas bijectif.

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

## L28 p. 28, lignes 206-238
$$
P^{-1} A P = \left( \begin{array}{ccc} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{array} \right) \quad \text { avec } \quad \gamma = -1 \quad \text { puisque tr } A = -2.
$$

On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à A, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

Théorème 37 (Théorème de Cayley-Hamilton)

Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_{u}(u)=0$.

De même, si $A \in \mathcal{M}_n(\mathbb{K})$, alors $\chi_A(A) = 0$.

-Démonstration (non exigible) page 125.

Corollaire 38

Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie n est de degré inférieur ou égal à n.

On a le même résultat pour une matrice carrée de taille n.

Démonstration. En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré n.

### 4 Utilisation d'un polynôme annulateur

Remarque Rappelons qu'un polynôme scindé est non nul par définition.

Théorème 39

L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.

## L28 p. 29, lignes 271-293
- Soit $u$ un endomorphisme trigonalisable ayant toutes ses valeurs propres nulles. Son polynôme caractéristique est donc $X^n$ et d'après le théorème de Cayley-Hamilton, on a donc $u^n = 0$, ce qui prouve que $u$ est nilpotent.

Le deuxième résultat est la traduction matricielle de ce que l'on vient de montrer.

Remarque En particulier, une matrice triangulaire supérieure stricte est nilpotente.

### Çorollaire 42

- Si $\dim E = n$, un endomorphisme de $E$ est nilpotent si, et seulement si, son polynôme caractéristique est $X^n$.

- Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est nilpotente si, et seulement si, son polynôme caractéristique est $X^{n}$.

Démonstration. C'est une reformulation de la proposition précédente en utilisant le théorème 35 de la page 117.

### 5 Sous-espaces caractéristiques

### Théorème 43

Soit $u \in \mathcal{L}(E)$ dont le polynôme caractéristique $\chi_u = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)^{m(\lambda)}$ est scindé.

On a la décomposition :

## L28 p. 33, lignes 462-506
- Supposons $u$ diagonalisable et montrons que le polynôme $P = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)$, qui est scindé à racines simples, est annulateur de $u$. Comme $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$ par hypothèse, il suffit de montrer que la restriction de l'endomorphisme $v = \prod_{\lambda \in \mathrm{Sp}(u)} (u - \lambda \operatorname{Id}_E)$ à chaque sous-espace propre est nulle. Soit donc $\mu \in \mathrm{Sp}(u)$ et $x \in E_{\mu}(u)$. On a alors $(u - \mu \operatorname{Id}_E)(x) = 0$ et puisque $v = \left( \prod_{\lambda \neq \mu} (u - \lambda \operatorname{Id}_E) \right) \circ (u - \mu \operatorname{Id}_E)$, on en déduit $v(x) = 0$.

<!-- p. 34 -->
- Supposons $u$ annulé par un polynôme $P = \prod_{i=1}^{p} (X - \lambda_i)$ scindé à racines simples. Comme $P$ est annulateur de $u$, on sait que $\operatorname{Sp}(u) \subset \{\lambda_1, \ldots, \lambda_p\}$ (cf. proposition 12 de la page 100). Comme les $\lambda_i$ sont deux à deux distincts, les polynômes $X - \lambda_i$ sont deux à deux premiers entre eux et le lemme de décomposition des noyaux donne $E = \bigoplus_{i=1}^{p} E_{\lambda_i}(u)$.

En supprimant les $\lambda_{i}$ non valeurs propres de u, pour lesquels $E_{\lambda_{i}}(u)=\{0\}$, on obtient que la somme des sous-espaces propres de u est égale à E, donc que u est diagonalisable.

Théorème 37 On commence par montrer le résultat dans le cas d'un endomorphisme trigonalisable, puis pour toute matrice de $\mathcal{M}_{n}(\mathbb{IK})$, ce qui le prouvera également pour tout endomorphisme.

- Montrons le résultat pour un endomorphisme trigonalisable.

Supposons donc que la matrice de $u$ dans une base $(e_{1},\ldots,e_{n})$ soit triangulaire supérieure de diagonale $(\lambda_{1},\ldots,\lambda_{n})$. Posons $F_{k}=\mathrm{Vect}(e_{1},\ldots,e_{k})$, pour tout $k\in[[0,n]]$, avec donc $F_{0}=\{0\}$ et $F_{n}=E$.

Soit $k \in [1, n]$. Par la forme triangulaire supérieure de la matrice de $u$ dans $\mathcal{B}$, on a :

\* pour tout $i \in [[1, k - 1]]$, $(u - \lambda_k \operatorname{Id}_E)(e_i) \in F_i \subset F_{k-1}$,

\* $u(e_k) = \lambda_k e_k + x$, avec $x \in F_{k-1}$. Donc $(u - \lambda_k \operatorname{Id}_E)(e_k) \in F_{k-1}$.

On a alors :

$$
E = F_{n} \xrightarrow {u - \lambda_{n} \operatorname{Id}_{E}} F_{n - 1} \to \dots \to F_{1} \xrightarrow {u - \lambda_{1} \operatorname{Id}_{E}} F_{0} = \{0 \},
$$

ce qui donne $\left((u-\lambda_{1}\operatorname{Id}_{E})\circ\cdots\circ(u-\lambda_{n}\operatorname{Id}_{E})\right)(u)=0$, c'est-à-dire $\chi_{u}(u)=0$.

Lorsque $\mathbb{K} = \mathbb{C}$, on a donc le résultat puisque tout endomorphisme est trigonalisable.

- Dans le cas général, puisque $\mathbb{K}$ est supposé être un sous-corps de $\mathbb{C}$, il suffit de considérer toute matrice de $\mathcal{M}_n(\mathbb{IK})$ comme matrice de $\mathcal{M}_n(\mathbb{C})$ et d'appliquer le résultat précédent.

Autre démonstration $^{1}$ Soit x un vecteur non nul de E. L'exemple 33 de la page 64 montre que le plus petit sous-espace vectoriel $E_{x}$ de E contenant x et stable par u possède une base de la forme $\mathcal{B}_{x} = (x, u(x), \ldots, u^{p-1}(x))$. Dans cette base, la matrice de l'endomorphisme $u_{x}$ induit par u est la matrice compagnon d'un certain polynôme P. Or, P est le polynôme minimal de cette matrice (exemple 40 de la page 66) ainsi que son polynôme caractéristique (exemple 16 de la page 103). Donc le polynôme caractéristique de $u_{x}$ est annulateur de $u_{x}$ et comme il divise $\chi_{u}$, on a $\chi_{u}(u_{x}) = 0$.

Cela donne, en particulier, $\chi_{u}(u)(x)=\chi_{u}(u_{x})(x)=0$. Comme x est quelconque non nul, on obtient bien $\chi_{u}(u)=0$ (on a $\chi_{u}(u)(0)=0$ par linéarité).

1. valable sans supposer que $\mathbb{K}$ est un sous-corps de $\mathbb{C}$

<!-- p. 35 -->
### Chapitre 3. Réduction des endomorphismes

### Théorème 39

Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.
