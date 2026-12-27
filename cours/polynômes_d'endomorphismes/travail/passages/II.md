# Dossier de la partie II

## Plan

I. Polynômes d'endomorphismes et sous-espaces stables
II. Polynômes annulateurs et polynôme minimal
  A. Polynômes annulateurs
    1. Définition et exemples
    2. Existence en dimension finie
    3. Multiples, pgcd et idéal annulateur
  B. Polynôme minimal
    1. Existence, unicité et divisibilité
    2. Premiers calculs
    3. Matrices semblables et endomorphisme induit
    4. Base et dimension de K[u]
  C. Polynômes annulateurs et valeurs propres
    1. Valeurs propres et racines d'un annulateur
    2. Racines du polynôme minimal
  D. Calculs avec un polynôme annulateur
    1. Puissances
    2. Inverse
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
| D4 | II, III | R49 | le polynôme minimal existe aussi pour u = 0 (il vaut X si E est non nul) : supprimer l'hypothèse « u non nul » de L17, supposer E non nul de dimension finie |
| D5 | II, III | R71,R49 | ordre imposé : existence du polynôme minimal par la dimension de L(E), racines du polynôme minimal sans Cayley-Hamilton ; les preuves par Cayley-Hamilton sont en III |
| D7 | II | - | un endomorphisme tel que u^2 = id_E s'appelle une symétrie (L17, L24), pas une réflexion (L16) |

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
| R40 | Polynôme annulateur d'un endomorphisme ou d'une matrice | définition | L16:l415-417,L17:l127-129,L25:l113 | II.A.1 | mixte ; HP PT/PTSI |
| R41 | Annulateurs d'une homothétie, d'une projection et d'une symétrie | exemple | L16:l419-423,L17:l131-139 | II.A.1 | mixte ; écrire symétrie, pas réflexion ; HP PT/PTSI |
| R42 | Une matrice triangulaire est annulée par le produit des X-λ_i de sa diagonale | propriété | L17:l151-153 | II.A.1 | à compléter : preuve par les sous-espaces Vect(e_1,…,e_k), comme en R85 ; HP PT/PTSI |
| R43 | En dimension finie, il existe un polynôme annulateur non nul | lemme + preuve | L17:l141-143,L17:l145-147 | II.A.2 | garder L17 ; HP PT/PTSI |
| R44 | On obtient ainsi un annulateur de degré au plus n^2 | remarque | L17:l149 | II.A.2 | garder L17 ; renvoi à R86 pour mieux ; HP PT/PTSI |
| R45 | Tout multiple d'un annulateur est annulateur ; il en existe donc une infinité | propriété + preuve | L17:l155-161 | II.A.3 | garder L17 ; HP PT/PTSI |
| R46 | Le pgcd de deux annulateurs est annulateur, par Bézout | propriété + preuve | L17:l161-167 | II.A.3 | garder L17 ; HP PT/PTSI |
| R47 | Idéal annulateur de u, engendré par le polynôme minimal | définition | L25:l113,L17:l251 | II.A.3 | mixte ; HP PT/PTSI |
| R48 | Rappel : division euclidienne des polynômes | propriété | L16:l505-513 | II.B.1 | garder L16 |
| R49 | Polynôme minimal π_u : existence, unicité, il divise tous les annulateurs ; de même pour une matrice | théorème + preuve | L16:l466-480,L16:l498-503,L17:l167-181,L17:l185-195,L25:l115,L25:l119-121 | II.B.1 | mixte ; preuve de L17, existence d'un annulateur par R43 ; HP PT/PTSI |
| R50 | P(u) = 0 ssi π_u divise P | propriété | L17:l198-204,L16:l498-503 | II.B.1 | garder L17 ; HP PT/PTSI |
| R51 | En dimension infinie, un endomorphisme n'a pas toujours de polynôme minimal | mise en garde | L17:l183,L25:l115 | II.B.1 | à compléter : exemple de la dérivation sur K[X] ; HP PT/PTSI |
| R52 | Polynômes minimaux de l'identité et de l'endomorphisme nul | exemple | L16:l496 | II.B.2 | garder L16 ; HP PT/PTSI |
| R53 | Polynôme minimal X^2-X d'une matrice 3x3 | exemple | L16:l480-494 | II.B.2 | garder L16 ; HP PT/PTSI |
| R54 | Polynôme minimal X^2-3X de la matrice 3x3 pleine de 1 | exemple | L25:l146-148 | II.B.2 | garder L25 ; rappeler que A est la matrice 3x3 dont tous les coefficients valent 1 ; HP PT/PTSI |
| R55 | Polynôme minimal d'une projection, d'une symétrie, d'un nilpotent ; endomorphismes dont le polynôme minimal est de degré 1 | propriété | L17:l206-208 | II.B.2 | à compléter : réponses (X, X-1 ou X^2-X ; X-1, X+1 ou X^2-1 ; X^p avec p indice ; homothéties) ; HP PT/PTSI |
| R56 | Polynôme minimal d'une matrice diagonale | propriété | L16:l588-602 | II.B.2 | garder L16 ; à compléter : preuve par R11 ; HP PT/PTSI |
| R57 | Deux matrices semblables ont même polynôme minimal | proposition | L17:l214-217,L16:l732 | II.B.3 | garder L17 ; preuve par R13 ; HP PT/PTSI |
| R58 | Polynôme minimal de la matrice triangulaire 3x3 de diagonale α, α, β | exemple | L17:l219-221 | II.B.3 | à compléter : (X-α)^2(X-β) si α ≠ β, (X-α)^2 si α = β ; HP PT/PTSI |
| R59 | Polynôme minimal d'une matrice diagonale par blocs : ppcm des polynômes minimaux des blocs | propriété | L17:l219-221 | II.B.3 | à compléter : preuve par P(diag(B_i)) = diag(P(B_i)) ; HP PT/PTSI |
| R60 | Le polynôme minimal de l'endomorphisme induit sur F stable non nul divise celui de u | proposition + preuve | L17:l245-249,L17:l254-262 | II.B.3 | garder L17 ; HP PT/PTSI |
| R61 | Si d est le degré de π_u, (id_E, u, …, u^(d-1)) est une base de K[u], donc dim K[u] = d | proposition + preuve | L17:l223-225,L17:l227-243,L25:l117 | II.B.4 | garder L17 ; HP PT/PTSI |
| R62 | Si u(x) = λx alors P(u)(x) = P(λ)x ; de même pour les matrices | proposition + preuve | L24:l34-44,L24:l46-56,L17:l264-268,L28:l34-44,L28:l46-56 | II.C.1 | mixte ; HP PT/PTSI |
| R63 | Si λ est valeur propre de u, P(λ) est valeur propre de P(u) | propriété | L16:l556 | II.C.1 | garder L16 ; HP PT/PTSI |
| R64 | Toute valeur propre de u est racine de tout polynôme annulateur | théorème + preuve | L16:l429-439,L16:l441-453,L16:l728-730,L17:l264-268,L17:l270-276,L24:l63,L24:l65-67,L28:l63,L28:l65-67 | II.C.1 | mixte ; HP PT/PTSI |
| R65 | Une racine d'un annulateur n'est pas toujours valeur propre : X^2-X et l'identité | mise en garde | L17:l278,L24:l91-93,L28:l91-93 | II.C.1 | mixte ; HP PT/PTSI |
| R66 | X(X-1)(X-2) annule I_n ; X^2-1 annule une symétrie de spectre {1} ou {-1} | exemple | L17:l280-284 | II.C.1 | garder L17 ; HP PT/PTSI |
| R67 | u^2 = 5u-6id_E : valeurs propres parmi 2 et 3 | exemple | L17:l29-35 | II.C.1 | garder L17 ; HP PT/PTSI |
| R68 | Spectre d'un projecteur et d'une symétrie | exemple | L24:l71,L28:l71 | II.C.1 | garder L24 ; HP PT/PTSI |
| R69 | Matrice de permutation circulaire 3x3 : annulateur X^3-1, spectres réel et complexe, vecteurs propres | exemple | L24:l73-87,L28:l73-87 | II.C.1 | garder L24 ; HP PT/PTSI |
| R70 | Chercher les valeurs propres en dimension quelconque avec un polynôme annulateur | méthode | L25:l210-216 | II.C.1 | garder L25 ; HP PT/PTSI |
| R71 | Les racines du polynôme minimal sont exactement les valeurs propres | théorème + preuve | L16:l541-549,L17:l347-351,L24:l95-101,L24:l388-394,L28:l95-101,L28:l388-394 | II.C.2 | garder L24, valable sans Cayley-Hamilton ; HP PT/PTSI |
| R72 | À quoi sert un polynôme annulateur : trigonalisation, puissances, inverse | remarque | L25:l172-176 | II.D.1 | garder L25 ; HP PT/PTSI |
| R73 | Puissances d'une matrice par la division euclidienne de X^k par un annulateur | méthode | L25:l179-185 | II.D.1 | garder L25 ; HP PT/PTSI |
| R74 | Puissances de la matrice J pleine de 1 : J^k = n^(k-1)J | exemple | L25:l187-191 | II.D.1 | garder L25 ; HP PT/PTSI |
| R75 | u^2 = 5u-6id_E : u^n est dans Vect(id_E, u) | exemple | L17:l19-27 | II.D.1 | à compléter : u^n = (3^n-2^n)u + (3×2^n-2×3^n)id_E ; HP PT/PTSI |
| R76 | Inverse d'une matrice par un polynôme annulateur | méthode | L25:l193-199 | II.D.2 | garder L25 ; HP PT/PTSI |
| R77 | u^2 = 5u-6id_E : inverse de u | exemple | L17:l19-27 | II.D.2 | garder L17 ; HP PT/PTSI |
| R78 | Si A est inversible, A^-1 est un polynôme en A | propriété + preuve | L25:l201-207 | II.D.2 | garder L25 ; HP PT/PTSI |

# Extraits des sources

## L16 p. 8, lignes 407-521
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
s p (f) \subset \{\text { racines de } P \}.
$$

Le même énoncé est bien sûr vrai pour les matrices.

Démonstration. Soit x est vecteur propre de f, associé à une valeur propre $\lambda$. Comme $f(x) = \lambda x$, on a :

$$
\forall k \geqslant 0 f^{k} (x) = \lambda^{k} x
$$

et plus généralement, pour tout polynôme $Q(X)$ :

$$
Q (f) (x) = Q (\lambda) x
$$

En particulier, comme $P(f)(x)=0$, alors $P(\lambda)x=0$, ce qui implique $P(\lambda)=0$ car $x\neq0$. ☐

<!-- p. 9 -->
### Mini-exercices.

1. Soit $A = \left( \begin{array}{ccc} -5 & -3 & 3 \\ 7 & 3 & -3 \\ 1 & -2 & 2 \end{array} \right)$. Calculer le polynôme caractéristique de $A$. Vérifier que $\chi_A(A) = 0$.

2. Soit $f: \mathbb{R}^4 \to \mathbb{R}^4$ défini par $f(x_1, x_2, x_3, x_4) = (3x_1 + 5x_2, -2x_1 - 4x_2, -x_4, x_3 + 2x_4)$. Calculer le polynôme caractéristique de $f$. Vérifier que $\chi_f(f) = 0$.

3. Soit $A=\begin{pmatrix}-3 & -2 & 0 & -2 \\ 2 & 1 & 0 & 2 \\ 0 & 0 & 2 & 3 \\ 0 & 0 & 0 & -1\end{pmatrix}$. Montrer que $X^{3}-3X-2$ est un polynôme annulateur de A. En déduire les valeurs propres de A.

### 4. Polynôme minimal

Nous venons de démontrer que si $f$ est un endomorphisme et $\chi_{f}$ est son polynôme caractéristique alors $\chi_{f}(f)=0$ (et de même $\chi_{A}(A)=0$ pour $A\in M_{n}(\mathbb{K})$ ). Nous allons démontrer qu'il existe un plus petit polynôme ayant cette propriété, ce polynôme n'étant pas toujours le polynôme caractéristique.

### 4.1. Définition

### Proposition 4.

Soit f un endomorphisme de E. Il existe un unique polynôme $\mu_{f}(X) \in \mathbb{K}[X]$ qui vérifie les trois conditions suivantes :

- $\mu_{f}(X)$ est un polynôme annulateur pour $f$ ;

- $\mu_{f}(X)$ est unitaire;

- si $P(X) \in \mathbb{K}[X]$ est un polynôme annulateur de $f$ alors $\deg \mu_f(X) \leqslant \deg P(X)$.

Ce polynôme est appelé le polynôme minimal de $f$. C'est donc le polynôme unitaire de degré le plus petit qui annule $f$. On définit de même le polynôme minimal $\mu_{A}(X)$ d'une matrice $A \in M_{n}(\mathbb{K})$. Exemple 10.

Soit

$$
A = \left( \begin{array}{ccc} 0 & -1 & 1 \\ 1 & 2 & -1 \\ 1 & 1 & 0 \end{array} \right) \in M_{3} (\mathbb {R}).
$$

Montrons que $\mu_A(X) = X^2 - X$.

- On vérifie que $A^{2}-A=0$, donc le polynôme $X^{2}-X$ annule $A$.

- On vérifie que $A - \lambda I_3$ n'est jamais la matrice nulle (quel que soit $\lambda \in \mathbb{R}$ ). Donc aucun polynôme de degré 1 n'annule $A$.

- Le polynôme $X^2 - X$ est donc le polynôme unitaire de plus petit degré annulant $A$. Conclusion : $\mu_A(X) = X^2 - X$.

Autres exemples. Le polynôme minimal de la matrice identité $I_{n}$ est $\mu_{A}(X)=X-1$ (quel que soit $n\geqslant1$ ). Le polynôme minimal de la matrice nulle est X.

Non seulement le polynôme minimal est le polynôme annulateur de degré le plus petit, mais c'est aussi le plus petit au sens de la division des polynômes.

Proposition 5.

<!-- p. 10 -->
Le polynôme minimal de $f$, $\mu_{f}(X)$, divise tous les polynômes annulateurs de $f$.

Rappels sur la division euclidienne.

Soient P, Q deux polynômes dans K[X]. Si $Q \neq 0$, alors il existe un unique couple $(B, R)$ tels que $B, R \in K[X]$ et :

$$
P = B Q + R \quad \text { et } \quad \deg R < \deg Q.
$$

Le polynôme R peut éventuellement être nul. En plus, R = 0 si et seulement si Q divise P. Nous prouvons les propositions 4 et 5 en même temps.

Démonstration.

- Notons $n = \dim E$. Soit $f$ un endomorphisme de $E$ et soit $\chi_f$ son polynôme caractéristique. Par le théorème de Cayley-Hamilton, le polynôme $\chi_f$ annule $f$. Ainsi, l'ensemble des polynômes $P$ non nuls vérifiant $P(f) = 0$ n'est pas vide. Choissons dans cet ensemble un polynôme $Q$ de degré minimal.

- Il est clair que tout polynôme multiple de $Q$ s'annule également en $f$. En effet, si $P = BQ$, alors $P(f) = B(f) \circ Q(f) = 0$ car $Q(f) = 0$.

- Réciproquement, soit $P \in \mathbb{K}[X]$ tel que $P(f) = 0$. On effectue la division euclidienne de $P$ par $Q$ : on obtient $P = BQ + R$ avec $\deg R < \deg Q$. Ainsi

## L16 p. 10, lignes 533-564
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

## L16 p. 11, lignes 580-610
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

## L16 p. 13, lignes 720-740
Démonstration. En effet,

$$
\mu_{f} (f) = 0 \implies \mu_{f} (f_{| F}) = 0 \implies \mu_{f_{| F}} \text { divise } \mu_{f}.
$$

Mais si $\mu_{f}$ est scindé à racines simples dans $\mathbb{K}$, tous ses diviseurs le sont aussi. En particulier, $\mu_{f|_{F}}$ est scindé à racines simples dans $\mathbb{K}$, donc $f_{|F}$ est diagonalisable.

### Mini-exercices.

1. Soit $P$ un polynôme annulateur d'un endomorphisme $f$. Montrer que, pour tout $\lambda \in \mathrm{sp}(f)$, $P(\lambda) = 0$.

2. Montrer que deux matrices semblables ont le même polynôme minimal.

3. Trouver le polynôme minimal de $A = \begin{pmatrix} -1 & 1 \\ -4 & 3 \end{pmatrix}$. Cette matrice est-elle diagonalisable? Même exercice avec $B = \begin{pmatrix} 12 & -5 \\ 30 & -13 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 1 & -2 \\ 0 & 2 & 0 \\ -1 & 1 & 0 \end{pmatrix}$, $D = \begin{pmatrix} 1 & 0 & -1 \\ 3 & -2 & 5 \\ 0 & 0 & 1 \end{pmatrix}$.

### Auteurs du chapitre

D'après un cours de Sandra Delaunay et un cours d'Alexis Tchoudjem.

Revu et augmenté par Arnaud Bodin.

## L17 p. 1, lignes 11-43
I Polynômes d'endomorphismes et de matrices 1
II Polynômes annulateurs et réduction 7
III Autour de la commutativité de deux endomorphismes (HP) 10
IV Vers la décomposition de Dunford et la réduction de Jordan (HP) 12

♦ Introduction – Soit E un K-espace vectoriel de dimension finie n. u désigne un endomorphisme de E.

Nous avons à de nombreuses occasions croisé le chemin de polynômes annulateurs d'un endomorphisme ou d'une matrice. Par exemple,

- au détour de calculs d'inverses ou de puissances. Rappelons que si $u$ vérifie $u^{2}=5u-6\mathrm{id}_{E}$, alors:

$$
- \frac {1}{6} \cdot u \circ (u - 5 \mathrm{id}_{E}) = \mathrm{id}_{E} \text { donc } u \text { est bijective et } u^{-1} = \frac {1}{6} \cdot (5 \mathrm{id}_{E} - u)
$$

Par ailleurs, $u^2 \in \text{Vect}(\text{id}_E, u)$. On montre facilement par récurrence que pour tout $n \in \mathbb{N}$, $u^n \in \text{Vect}(\text{id}_E, u)$ et il est même possible d'exprimer explicitement $u^n$ en fonction de $\text{id}_E$ et $u$.

- au détour de la recherche de valeurs propres. Rappelons que si $u$ vérifie $u^2 = 5u - 6\mathrm{id}_E$ et que l'on note $\lambda$ une valeur propre de $u$ et $x$ un vecteur propre associé, il vient :

$$
u^{2} (x) - 5 u (x) + 6 x = (\lambda^{2} - 5 \lambda + 6) x = 0_{E} \mathrm{donc}, x \text {étant non nul}, \lambda^{2} - 5 \lambda + 6 = (\lambda - 3) (\lambda - 2) = 0
$$

Ainsi, $\operatorname{Sp}(u) \subset \{2, 3\}$. Tous les cas de figure sont possibles: $\operatorname{Sp}(u) = \{2\}$, $\operatorname{Sp}(u) = \{3\}$, ou $\operatorname{Sp}(u) = \{2, 3\}$.

Les polynômes d'endomorphismes, en particulier les polynômes annulateurs, vont constituer de précieux outils pour réduire des endomorphismes. La logique de fond restera la même que dans le premier chapitre, nous chercherons à identifier des sous-espaces laissés stables par $u$ sur lesquels l'endomorphisme agira le plus simplement possible, en particulier sur ses sous-espaces propres et ses sous-espaces caractéristiques.

### I | Polynômes d'endomorphismes et de matrices

### A - Algèbre commutative $\mathbb{K}[u]$

### Définition 7.1 : Polynôme d'endomorphisme

## L17 p. 2, lignes 119-292
### Exercice 3

| Adapter la preuve précédente pour montrer que $\operatorname{Im}(P(u))$ et $\operatorname{Ker}(P(u))$ sont stables par $Q(u)$ avec $Q \in \mathbb{K}[X]$.

<!-- p. 3 -->
### B – Polynômes annulateurs et polynôme minimal

Définition 7.7 : Polynôme annulateur

Soient $u \in \mathcal{L}(E)$ et $P \in \mathbb{K}[X]$. $P$ est appelé polynôme annulateur de $u$ si $P(u) = 0_{\mathcal{L}(E)}$.

### Exemple

- Le polynôme $X - \lambda$ annule l'homothétie $\lambda \mathrm{id}_E$.

- Le polynôme $X^{2}-X$ annule toute projection vectorielle.

- Le polynôme $X^{2}-1$ annule toute symétrie vectorielle.

On définit de même un polynôme annulateur pour une matrice de $\mathcal{M}_{n}(\mathbb{K})$. Avant d'étudier les propriétés des polynômes annulateurs, assurons-nous qu'en dimension finie, il en existe d'autres que le seul polynôme nul.

### Lemme 7.8

Soit $u \in \mathcal{L}(E)$. Si $E$ est de dimension finie, il existe $P \in \mathbb{K}[X]$ non nul tel que $P(u) = 0_{\mathcal{L}(E)}$.

### Démonstration

Notons n la dimension de E. $\mathcal{L}(E)$ étant de dimension $n^{2}$, la famille $(\mathrm{id}_{E}, u, \ldots, u^{n^{2}})$ qui comporte $n^{2} + 1$ vecteurs est nécessairement liée. Il existe donc $\lambda_{0}, \ldots, \lambda_{n^{2}}$ non tous nuls tels que $\lambda_{0}\mathrm{id}_{E} + \cdots + \lambda_{n^{2}}u^{n^{2}} = 0_{\mathcal{L}(E)}$. Bref, le polynôme $\lambda_{0} + \cdots + \lambda_{n^{2}}X^{n^{2}}$ est non nul et annule u.

On constate qu'il existe toujours un polynôme annulateur de degré au plus égal à $n^{2}$. On fera nettement mieux!

### Exercice 4

Trouver un polynôme annulateur non nul d'une matrice triangulaire de $\mathcal{M}_{n}(\mathbb{C})$.

On remarquera que si $P$ annule $u$, alors tout multiple de $P$ annule également $u$. En effet, si $P(u)=0_{\mathscr{L}(E)}$, alors:

$$
\forall Q \in \mathbb {K} [ X ], (P Q) (u) = Q (u) \circ P (u) = 0_{\mathscr {L} (E)}
$$

En dimension finie, il existe une infinité de polynômes annulateurs : on a au moins tous les multiples d'un polynôme annulateur donné. Maintenant, si P et Q sont deux polynômes annulateurs de u, qu'ont-ils en commun? Il est facile de voir que le pgcd de P et Q annule lui aussi u. En effet, en posant $D = \text{pgcd}(P, Q)$, le théorème de Bézout « version polynôme » donne :

$$
\exists (A, B) \in \mathbb {K} [ X ], \quad D = A P + B Q
$$

Donc trivialement, $D(u) = A(u) \circ P(u) + B(u) \circ Q(u) = 0_{\mathcal{L}(E)}$. Allons plus loin et montrons que tous les polynômes annulateurs sont multiples d'un seul et même polynôme unitaire, qualifié de polynôme minimal.

Théorème / Définition 7.9 : Polynôme minimal

Soit $u \in \mathcal{L}(E)$ non nul, $E$ étant supposé de dimension finie. Il existe alors un unique polynôme unitaire qui divise tous les polynômes annulateurs de $u$.

$$
\pi_{u}
$$

Ce polynôme est appelé polynôme minimal de $u$ et est généralement noté $\pi_u$ ou

$$
\mu_{u}
$$

Un endomorphisme en dimension infinie n'admet pas toujours de polynôme minimal.

### Démonstration

- Comme $E$ est de dimension finie, l'ensemble $\{\deg(P) \mid P(u) = 0_{\mathcal{L}(E)} \text{ et } P \in \mathbb{K}[X] \text{ non nul}\}$ est une partie non vide de $\mathbb{N}$. Elle admet donc un plus petit élément que l'on notera $d$.

- Soit $\pi_u$ un polynôme annulateur de $u$ de degré $d$ que l'on va supposer de plus unitaire afin de garantir l'unicité. Soit maintenant un polynôme annulateur $P$ quelconque de $u$. Par division euclidienne,

$$
\exists (Q, R) \in \mathbb {K} [ X ], \quad P = Q \times \pi_{u} + R \quad \text { avec } \deg (R) < d
$$

De plus $R(u)=P(u)-Q(u)\circ\pi_{u}(u)=0_{\mathcal{L}(E)}$. Comme R annule u et est de degré strictement inférieur au degré minimal d, $R=\tilde{0}$. Ce qui prouve bien que $P=Q\times\pi_{u}$.

<!-- p. 4 -->
Le polynôme minimal est donc minimal en degré et tous les polynômes annulateurs sont des multiples de ce polynôme $^{1}$.

$$
P (u) = 0 \quad \Longleftrightarrow \quad \pi_{u} \mid P \quad \Longleftrightarrow \quad P \equiv 0 \quad [ \pi_{u} ]
$$

Bien entendu, ce qui est vrai en dimension finie pour un endomorphisme reste vrai pour une matrice. On définit donc de façon analogue le polynôme minimal d'une matrice.

### Exercice 5

Quel est le polynôme minimal d'une projection vectorielle ? d'une symétrie vectorielle ? d'un endomorphisme nilpotent ? Quels sont les endomorphismes dont le polynôme minimal est de degré 1 ?

### Exercice 6

Déterminer le polynôme minimal des matrices $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 2 \end{bmatrix}$ et $C = \begin{bmatrix} -1 & 3 & 2 \\ -1 & 3 & 1 \\ -3 & 3 & 4 \end{bmatrix}$.

- Proposition 7.10
Deux matrices semblables ont même polynôme minimal.

Elles ont en effet même ensemble de polynômes annulateurs.

### Exercice 7

Trouver le polynôme minimal de la matrice $T = \begin{bmatrix} \alpha & 1 & 0 \\ 0 & \alpha & 0 \\ 0 & 0 & \beta \end{bmatrix}$ pour $(\alpha, \beta) \in \mathbb{C}^{2}$. Exprimer celui d'une matrice $\text{diag}(B_{1}, \ldots, B_{r})$ diagonale par blocs à l'aide des polynômes minimaux de $B_{1}, \ldots, B_{r}$.

### Proposition 7.11

Si $d$ est le degré du polynôme minimal de $u$, alors la famille $(u^k)_{0 \leqslant k \leqslant d-1}$ est une base de $\mathbb{K}[u]$. En particulier, $\dim(\mathbb{K}[u]) = \deg(\pi_u)$.

### Démonstration

Posons, pour $u$ non nul, $d = \deg(\pi_u)$. Notons que $d \geqslant 1$. Montrons par double inclusion que $\mathbb{K}[u] = \mathbb{K}_{d-1}[u]$, ce qui revient à prouver que la famille $(u^k)_{0 \leqslant k \leqslant d-1}$ est génératrice.

$$
\boxed {\supset} \mathbb {K}_{d - 1} [ u ] = \underset {0 \leqslant k \leqslant d - 1} {\operatorname{Vect}} (u^{k}) \subset \underset {n \in \mathbb {N}} {\operatorname{Vect}} (u^{n}) = \mathbb {K} [ u ].
$$

$\subset$ Soit $P \in \mathbb{K}[X]$. Montrons que $P(u) \in \operatorname{Vect}_{0 \leqslant k \leqslant d-1} (u^k)$. Par division euclidienne,

$$
\exists (Q, R) \in \mathbb {K} [ X ], \quad P = Q \times \pi_{u} + R \quad \text { avec } \deg (R) < d
$$

Donc $P(u) = R(u) \in \mathbb{K}_{d-1}[u]$. Ainsi, $\mathbb{K}[u] \subset \operatorname{Vect}_{0 \leqslant k \leqslant d-1} (u^k)$.

La famille $(u^{k})_{0\leqslant k\leqslant d - 1}$ est clairement libre : s'il existait $\lambda_0,\ldots ,\lambda_{d - 1}$ non tous nuls tels que $\sum_{k = 0}^{d - 1}\lambda_ku^k = 0_{\mathcal{L}(E)}$ il existerait un polynôme annulateur non nul de degré strictement inférieur à celui de $\pi_u$, contradiction! $(u^{k})_{0\leqslant k\leqslant d - 1}$ est donc une base de $\mathbb{K}[u]$ ; la dimension de ce dernier en découle.

Voici une nouvelle propriété du polynôme minimal qui s'avérera fort utile dans la suite du chapitre.

### Proposition 7.12

Soient $u \in \mathcal{L}(E)$ et $F$ un sous-espace stable par $u$ non réduit à $\{0_E\}$. Alors, le polynôme minimal de l'endomorphisme induit $u_{|F}$ divise celui de $u$.

1. Nous verrons ultérieurement que l'ensemble des polynômes annulateurs d'un endomorphisme $u$ est un idéal de l'anneau principal $\mathbb{K}[X]$. Cet idéal, non réduit à 0, est alors engendré par un seul élément unitaire, c'est le polynôme minimal.

<!-- p. 5 -->
### Démonstration

Commençons par remarquer que les polynômes annulateurs de $u$ annulent $u_{|F}$. En effet, si $P$ annule $u$,

$$
\forall x \in F, P (u_{| F}) (x) = P (u) (x) = 0_{E}
$$

$\pi_{u_{|F}}$ divisant tous les polynômes annulateurs de $u_{|F}$, il divise tous ceux de $u$ et en particulier $\pi_u$.

### C – Polynômes annulateurs et valeurs propres

Théorème 7.13

Si P annule u, toute valeur propre de u est racine de P. Si $u(x)=\lambda x$, alors $P(u)(x)=P(\lambda)x$.

### Démonstration

Soient $P = \sum_{k=0}^{+\infty} a_k X^k$ un polynôme annulateur de $u$, $\lambda$ une valeur propre de $u$ associée au vecteur propre $x$.

$$
P (u) (x) = \sum_{k = 0}^{+ \infty} a_{k} u^{k} (x) = \left(\sum_{k = 0}^{+ \infty} a_{k} \lambda^{k}\right) x = P (\lambda) x = 0_{E}. \text { Comme } x \neq 0_{E}, P (\lambda) = 0.
$$

Attention, comme indiqué à maintes reprises, l'ensemble des racines d'un polynôme annulateur contient les valeurs propres mais n'est pas égal, en général, au spectre de u.

### Exemples

- Le polynôme $X(X - 1)(X - 2)$ annule $I_{n}$ mais seule 1 est valeur propre.

- Le polynôme $X^2 - 1$ annule toute symétrie vectorielle $s$ mais on peut avoir $\mathrm{Sp}(s) = \{1\}$ ou $\mathrm{Sp}(s) = \{-1\}$.

### Exercice 8

Trouver les valeurs propres de la matrice de taille $n \times n$ qui ne contient que des 1.

### D – Théorème de Cayley-Hamilton

Il est un polynôme que l'on a laissé de côté depuis bien longtemps et dont les racines sont exactement les valeurs propres de l'endomorphisme $u$ : son polynôme caractéristique. Mettons fin au suspense, le polynôme caractéristique est un polynôme annulateur! C'est l'objet du fameux théorème de Cayley-Hamilton.

## L17 p. 6, lignes 339-359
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

## L24 p. 9, lignes 26-109
- En adaptant la démonstration de la proposition 10 de la page précédente, on peut démontrer que si $A$ est une matrice complexe, alors $\mathrm{Sp}(\overline{A}) = \overline{\mathrm{Sp}A}$ et que, pour tout $\lambda \in \mathrm{Sp}(A)$, les éléments de $E_{\lambda}(A)$ et de $E_{\overline{\lambda}}(\overline{A})$ sont conjugués.

- Si $\mathbb{K}'$ est un sous-corps du corps $\mathbb{K}$ et $A\in \mathcal{M}_n(\mathbb{K}')$, alors :

$$
\operatorname{Sp}_{\mathbb {K}^{\prime}} (A) \subset \operatorname{Sp}_{\mathbb {K}} (A) \quad \text { et, plus précisément, } \quad \operatorname{Sp}_{\mathbb {K}^{\prime}} (A) = \operatorname{Sp}_{\mathbb {K}} (A) \cap \mathbb {K}^{\prime}.
$$

### 5 Utilisation d'un polynôme annulateur

Soit $u\in \mathcal{L}(E)$ et $A\in \mathcal{M}_n(\mathbb{K})$

### Proposition 11

Soit $P$ un polynôme à coefficients dans $\mathbb{K}$ et $\lambda\in\mathbb{K}$.

- Si $x \in E_{\lambda}(u)$, on a $P(u)(x) = P(\lambda)x$.

- Si $X \in E_{\lambda}(A)$, on a $P(A)X = P(\lambda)X$.

Démonstration. Si $u(x) = \lambda x$, on établit, par une récurrence immédiate :

$$
\forall k \in \mathbb {N} u^{k} (x) = \lambda^{k} x.\tag{★}
$$

(★)

Les deux applications $P \mapsto P(u)(x)$ et $P \mapsto P(\lambda)x$ sont évidemment linéaires de $\mathbb{K}[X]$ dans $E$. La relation $(\star)$ montre qu'elles coïncident sur la base canonique de $\mathbb{K}[X]$ et donc sont égales.

La démonstration est similaire pour les matrices.

<!-- p. 10 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 12 Si $P$ est un polynôme annulateur de $u$, alors toute valeur propre de $u$ est racine de $P$. On a le même résultat pour une matrice $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration. Si $\lambda$ est valeur propre de $u$, alors il existe $x$ non nul dans $E_{\lambda}(u)$.

D'après la proposition 11 de la page précédente, $P(\lambda)x = P(u)(x) = 0$ et donc $P(\lambda) = 0$ puisque $x \neq 0$.

Ex. 11. On retrouve ainsi que le spectre d'un projecteur p est inclus dans $\{0,1\}$ puisque p est annulé par le polynôme $X^{2}-X$. De même, une symétrie admet $X^{2}-1$ comme polynôme annulateur, donc son spectre est inclus dans $\{-1,1\}$.

Ex. 12. La matrice $A = \left( \begin{array}{ccc}0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0 \end{array} \right)$ vérifie $A^3 = I_3$. En effet, son endomorphisme cano-

niquement associé permute circulairement les trois vecteurs de la base canonique de $\mathbb{K}^3$. Ainsi, ses valeurs propres sont racines du polynôme $X^3 - 1$. Donc :

$$
\operatorname{Sp}_{\mathbb {R}} (A) \subset \{1 \} \qquad \text {et} \qquad \operatorname{Sp}_{\mathbb {C}} (A) \subset \{1, j, j^{2} \}.
$$

Remarque On peut facilement montrer que ce sont en fait des égalités en exhibant des vecteurs propres associés. On trouve, dans le cas complexe :

$$
X_{0} = \left( \begin{array}{c} 1 \\ 1 \\ 1 \end{array} \right) \in E_{1} (A) \qquad X_{1} = \left( \begin{array}{c} 1 \\ j^{2} \\ j \end{array} \right) \in E_{j} (A) \qquad \text {et} \qquad X_{2} = \left( \begin{array}{c} 1 \\ j \\ j^{2} \end{array} \right) \in E_{j^{2}} (A),
$$

et, $X_{0}$ étant réel, il convient pour le cas réel.

Attention Lorsque l'on dispose d'un polynôme annulateur $P$ de $u \in \mathcal{L}(E)$, toutes les valeurs propres de $u$ sont racines de $P$, mais certaines racines de $P$ peuvent ne pas être valeurs propres de $u$.

Ainsi, le polynôme $X^2 - X = X(X - 1)$ est un polynôme annulateur de tout projecteur, dont $\operatorname{Id}_E$, alors que 0 n'est pas valeur propre de l'identité.

Proposition 13

Si un endomorphisme $u$ admet un polynôme minimal $\pi_u$, ses valeurs propres sont les racines de $\pi_u$.

Démonstration page 123

Principe de démonstration. Écrire $\pi_{u} = (X - \mu)P$, et prendre $x$ tel que $P(u)(x) \neq 0$.

<!-- p. 24 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

Le théorème suivant donne une condition nécessaire et suffisante pour être diagonalisable, en utilisant cette fois-ci les polynômes annulateurs.

## L24 p. 33, lignes 380-402
Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

### Proposition 13

- On sait, d'après la proposition 12, que toute valeur propre de $u$ est racine de $\pi_u$.

- Réciproquement, soit $\mu$ une racine de $\pi_{u}$.

On peut alors écrire $\pi_u = (X - \mu)P$, avec $0 \leqslant \deg(P) < \deg(\pi_u)$. Par minimalité de $\pi_u$, le polynôme $P$ n'est pas annulateur de $u$, donc $P(u) \neq 0$ et il existe $x \in E$ tel que $y = P(u)(x) \neq 0$. Alors, $u(y) - \mu y = (u - \mu \mathrm{Id}_E)(P(u)(x)) = \pi_u(u)(x) = 0$, ce qui prouve que $\mu$ est valeur propre de $u$.

Proposition 14 Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$. Le déterminant de la matrice $(\lambda I_n - A)$ étant donné par :

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \left(\lambda \delta_{\sigma (1), 1} - a_{\sigma (1), 1}\right) \dots \left(\lambda \delta_{\sigma (n), n} - a_{\sigma (n), n}\right),
$$

la fonction $\lambda\mapsto\det\left(\lambda I_{n}-A\right)$ est polynomiale de degré inférieur ou égal à $n$.

## L25 p. 3, lignes 105-129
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

## L25 p. 4, lignes 138-156
$E_{\lambda}(u) = \text{Ker}(u - \lambda Id_{E})$.

Remarque :  $0_{E}$  n'est pas un vecteur propre et pourtant  $0_{E} \in E_{\lambda}(u)$.

Proposition 4.15.— En dimension finie, λ est valeur propre de u si, et seulement si,  $u - \lambda Id_{E}$  n'est pas bijectif.

<!-- p. 13 -->
Par un calcul facile : $A^{2}=\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix}$. On a donc : $A^{2}=3A$.

Donc le polynôme minimal de $A$ divise $X^{2}-3X=X(X-3)$. Comme $A\neq0$ et $A\neq3I_{3}$, on en déduit que le polynôme minimal est $X^{2}-3X$.

Exemple : Déterminer le polynôme minimal de $A = \begin{pmatrix} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne $\chi_A = (X - 1)^3$. Le polynôme minimal de $A$ est donc de la forme $(X - 1)^k$ avec $1 \leqslant k \leqslant 3$. On élimine tout de suite $X - 1$ (car sinon $A$ serait la matrice identité). Considérons alors $A - I_3 = \begin{pmatrix} 1 & -3 & -1 \\ 1 & -3 & -1 \\ -2 & 6 & 2 \end{pmatrix}$. Le calcul de $(A - I_3)^2$ donne la matrice nulle : donc le polynôme minimal de $A$ est $(X - 1)^2$.

nulle ; donc le polynôme minimal de A est $(X - 1)^{2}$.

(Si on avait trouvé $(A - I_{3})^{2} \neq 0$, on aurait pu conclure que le polynôme minimal est $(X - 1)^{3}$ ).

## L25 p. 13, lignes 164-224
Le système $\left\{\begin{array}{ccccc}7x & +3y & -4z & = & x \\ -6x & -2y & +5z & = & y \\ 4x & +2y & -z & = & z\end{array}\right.$ équivaut à : $\left\{\begin{array}{ccccc}6x & +3y & -4z & = & 0 \\ -6x & -3y & +5z & = & 0 \\ 4x & +2y & -2z & = & 0\end{array}\right.$

Ce système est clairement de rang 2, puisque les équations ne sont pas proportionnelles. On en déduit que l'espace propre est de dimension 1 (en fait c'est la droite dirigée par $(1, -2, 0)$, mais il est inutile de le calculer). La matrice $A$ n'est donc pas diagonalisable. Son polynôme minimal étant scindé, il n'est pas à racines simples. Finalement, le polynôme minimal de $A$ est :

$$
\Pi_{A} = \chi_{A} = (X - 1)^{2} (X - 2).
$$

### Comment utiliser un polynôme annulateur

Il est très utile de connaître un polynôme annulateur non nul d'une matrice A. Cela permet de justifier l'utilisation d'un résultat du cours (par exemple, s'il est scindé, A est trigonalisable), mais aussi de faciliter certaines tâches calculatoires.

Par exemple, les deux méthodes suivantes illustrent deux utilisations possibles d'un polynôme annulateur non nul d'une matrice $M \in \mathrm{GL}_n(\mathbb{K})$ : calcul des puissances successives, calcul de l'inverse.

<!-- p. 14 -->
### Comment calculer les puissances successives d'une matrice à l'aide d'un polynôme annulateur

Méthode 4.4.— Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si $P \in \mathbb{K}[X]$ est un polynôme non nul annulateur de $A$ ($P(A) = 0$), pour calculer $A^k$, on peut:

- déterminer le reste $R_k$ de la division euclidienne de $X^k$ par $P$;

- utiliser le fait qu'alors, on a : $A^k = R_k(A)$.

Exemple : Soit $J = (1)_{1 \leqslant i, j \leqslant n} \in \mathcal{M}_n(\mathbb{K})$. Calculer les puissances successives de $J$.

Un calcul facile montre que $J^2 = nJ$. Le polynôme $P(X) = X^2 - nX$ annule $J$.
Pour $k \in \mathbb{N}^*$, notons $Q_k$ et $R_k$ le quotient et le reste de la division euclidienne de $X^k$ par $P$. Alors $X^k = PQ_k + R_k$, donc $R_k(0) = 0^k = 0$ et $R_k(n) = n^k$, donc, comme $\deg(R_k) < \deg P = 2$, il vient: $R_k = n^{k-1}X$. Par conséquent $J^k = R_k(J) = n^{k-1}J$.
Ainsi: $\forall k \in \mathbb{N}^*$, $R_k(J) = n^{k-1}J$.

### Comment calculer l'inverse d'une matrice à l'aide d'un polynôme annulateur

Méthode 4.5.— Si on dispose d'un polynôme P non nul annulateur de la matrice carrée A, alors:

- si 0 n'est pas racine de P, la relation  $P(A) = 0_{\mathcal{M}_{n}(\mathbb{K})}$  peut se mettre sous la forme  $A A' = I_{n}$. Ce qui prouve que A est inversible et fournit  $A^{-1} = A'$ ;

- si 0 est racine de P, la relation  $P(A) = 0_{\mathcal{M}_{n}(\mathbb{K})}$  peut se mettre sous la forme  $A Q(A) = 0_{\mathcal{M}_{n}(\mathbb{K})}$  où  $Q(X) = P(X)/X$. Donc si  $Q(A) \neq 0$, alors A, « diviseur de zéro », n'est pas inversible.

Example : Montrer que, si $A \in GL_{n}(\mathbb{K})$, alors $A^{-1} \in K[A]$ (c'est-à-dire : il existe $T \in K[X]$ tel que $A^{-1} = T(A)$ ).

Notons  $\Pi\_{A}=X^{d}+a\_{d-1}X^{d-1}+\cdots+a\_{1}X+a\_{0}$, où les  $a\_{i}\in K$, le polynôme minimal de A.
Comme  $A \in \mathrm{GL}\_{n}(\mathbb{K})$, 0 n'est pas valeur propre de A et  $a\_{0} = \Pi\_{A}(0)$  est non nul.
 $0 = \Pi\_{A}(A) = A^{d} + a\_{d-1}A^{d-1} + \cdots + a\_{1}A + a\_{0}I\_{n},
\text{donc } I\_{n} = -\frac{1}{a\_{0}}(A^{d} + a\_{d-1}A^{d-1} + \cdots + a\_{1}A) = -\frac{1}{a\_{0}}(A^{d-1} + a\_{d-1}A^{d-2} + \cdots + a\_{1}I\_{n})A.
\text{Ainsi : le polynôme } T(X) = -\frac{1}{a\_{0}}(X^{d-1} + a\_{d-1}X^{d-2} + \cdots + a\_{1}) \text{ vérifie: } A^{-1} = T(A).

<!-- p. 15 -->
Comment déterminer les valeurs propres d'un endomorphisme ou d'une matrice carrée

Méthode 4.6.— En dimension quelconque :

- on ne peut que revenir à la définition : λ est une valeur propre de $u \in \mathcal{L}(E)$ si, et seulement si, il existe un vecteur non nul $x$ de $E$ tel que $u(x) = \lambda x$;

- si l'on dispose d'un polynôme annulateur de $u$, le champ des recherches est réduit à l'ensemble des racines de ce polynôme.

En dimension finie $n$:

- les valeurs propres sont, bien sûr, les racines du polynôme caractéristique;

- les valeurs propres d'une matrice triangulaire sont ses éléments diagonaux;

- si l'endomorphisme (la matrice) n'est pas de rang $n$, alors 0 est valeur propre et, d'après le théorème du rang, le sous-espace propre associé est de dimension $n - r$, $r$ étant le rang de l'endomorphisme (la matrice);

## L28 p. 8, lignes 26-109
- En adaptant la démonstration de la proposition 10 de la page précédente, on peut démontrer que si $A$ est une matrice complexe, alors $\mathrm{Sp}(\overline{A}) = \overline{\mathrm{Sp}A}$ et que, pour tout $\lambda \in \mathrm{Sp}(A)$, les éléments de $E_{\lambda}(A)$ et de $E_{\overline{\lambda}}(\overline{A})$ sont conjugués.

- Si $\mathbb{K}'$ est un sous-corps du corps $\mathbb{K}$ et $A\in \mathcal{M}_n(\mathbb{K}')$, alors :

$$
\operatorname{Sp}_{\mathbb {K}^{\prime}} (A) \subset \operatorname{Sp}_{\mathbb {K}} (A) \quad \text { et, plus précisément, } \quad \operatorname{Sp}_{\mathbb {K}^{\prime}} (A) = \operatorname{Sp}_{\mathbb {K}} (A) \cap \mathbb {K}^{\prime}.
$$

### 5 Utilisation d'un polynôme annulateur

Soit $u\in \mathcal{L}(E)$ et $A\in \mathcal{M}_n(\mathbb{K})$

### Proposition 11

Soit $P$ un polynôme à coefficients dans $\mathbb{K}$ et $\lambda\in\mathbb{K}$.

- Si $x \in E_{\lambda}(u)$, on a $P(u)(x) = P(\lambda)x$.

- Si $X \in E_{\lambda}(A)$, on a $P(A)X = P(\lambda)X$.

Démonstration. Si $u(x) = \lambda x$, on établit, par une récurrence immédiate :

$$
\forall k \in \mathbb {N} u^{k} (x) = \lambda^{k} x.\tag{★}
$$

(★)

Les deux applications $P \mapsto P(u)(x)$ et $P \mapsto P(\lambda)x$ sont évidemment linéaires de $\mathbb{K}[X]$ dans $E$. La relation $(\star)$ montre qu'elles coïncident sur la base canonique de $\mathbb{K}[X]$ et donc sont égales.

La démonstration est similaire pour les matrices.

<!-- p. 9 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 12 Si $P$ est un polynôme annulateur de $u$, alors toute valeur propre de $u$ est racine de $P$. On a le même résultat pour une matrice $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration. Si $\lambda$ est valeur propre de $u$, alors il existe $x$ non nul dans $E_{\lambda}(u)$.

D'après la proposition 11 de la page précédente, $P(\lambda)x = P(u)(x) = 0$ et donc $P(\lambda) = 0$ puisque $x \neq 0$.

Ex. 11. On retrouve ainsi que le spectre d'un projecteur $p$ est inclus dans $\{0,1\}$ puisque $p$ est annulé par le polynôme $X^2 - X$. De même, une symétrie admet $X^2 - 1$ comme polynôme annulateur, donc son spectre est inclus dans $\{-1,1\}$.

Ex. 12. La matrice $A = \left( \begin{array}{ccc}0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0 \end{array} \right)$ vérifie $A^3 = I_3$. En effet, son endomorphisme cano-

niquement associé permute circulairement les trois vecteurs de la base canonique de $\mathbb{K}^3$. Ainsi, ses valeurs propres sont racines du polynôme $X^3 - 1$. Donc :

$$
\operatorname{Sp}_{\mathbb {R}} (A) \subset \{1 \} \qquad \text {et} \qquad \operatorname{Sp}_{\mathbb {C}} (A) \subset \{1, j, j^{2} \}.
$$

Remarque On peut facilement montrer que ce sont en fait des égalités en exhibant des vecteurs propres associés. On trouve, dans le cas complexe :

$$
X_{0} = \left( \begin{array}{c} 1 \\ 1 \\ 1 \end{array} \right) \in E_{1} (A) \qquad X_{1} = \left( \begin{array}{c} 1 \\ j^{2} \\ j \end{array} \right) \in E_{j} (A) \qquad \text {et} \qquad X_{2} = \left( \begin{array}{c} 1 \\ j \\ j^{2} \end{array} \right) \in E_{j^{2}} (A),
$$

et, $X_{0}$ étant réel, il convient pour le cas réel.

Attention Lorsque l'on dispose d'un polynôme annulateur $P$ de $u \in \mathcal{L}(E)$, toutes les valeurs propres de $u$ sont racines de $P$, mais certaines racines de $P$ peuvent ne pas être valeurs propres de $u$.

Ainsi, le polynôme $X^{2}-X=X(X-1)$ est un polynôme annulateur de tout projecteur, dont $Id_{E}$, alors que 0 n'est pas valeur propre de l'identité.

Proposition 13

Si un endomorphisme $u$ admet un polynôme minimal $\pi_u$, ses valeurs propres sont les racines de $\pi_u$.

Démonstration page 123

Principe de démonstration. Écrire $\pi_{u} = (X - \mu)P$, et prendre $x$ tel que $P(u)(x) \neq 0$.

<!-- p. 23 -->
### 3 Utilisation d'un polynôme annulateur

À lui seul, le polynôme caractéristique ne peut permettre de montrer que u est diagonalisable que s'il est scindé à racines simples. Sinon, on a besoin d'étudier en plus la dimension des sous-espaces propres.

Le théorème suivant donne une condition nécessaire et suffisante pour être diagonalisable, en utilisant cette fois-ci les polynômes annulateurs.

## L28 p. 32, lignes 380-402
Proposition 3 Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1) \cdots (X - \lambda_p)$, le lemme de décomposition des noyaux donne :

$$
\operatorname{Ker} P (u) = \bigoplus_{i \in [ 1, p ]} \operatorname{Ker} (u - \lambda_{i} \operatorname{Id}_{E}),
$$

ce qui montre que les sous-espaces propres $E_{\lambda_{i}}(u) = \operatorname{Ker}(u - \lambda_{i} \operatorname{Id}_{E})$ sont en somme directe.

### Proposition 13

- On sait, d'après la proposition 12, que toute valeur propre de $u$ est racine de $\pi_u$.

- Réciproquement, soit $\mu$ une racine de $\pi_{u}$.

On peut alors écrire $\pi_u = (X - \mu)P$, avec $0 \leqslant \deg(P) < \deg(\pi_u)$. Par minimalité de $\pi_u$, le polynôme $P$ n'est pas annulateur de $u$, donc $P(u) \neq 0$ et il existe $x \in E$ tel que $y = P(u)(x) \neq 0$. Alors, $u(y) - \mu y = (u - \mu \mathrm{Id}_E)(P(u)(x)) = \pi_u(u)(x) = 0$, ce qui prouve que $\mu$ est valeur propre de $u$.

Proposition 14 Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$. Le déterminant de la matrice $(\lambda I_n - A)$ étant donné par :

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \left(\lambda \delta_{\sigma (1), 1} - a_{\sigma (1), 1}\right) \dots \left(\lambda \delta_{\sigma (n), n} - a_{\sigma (n), n}\right),
$$

la fonction $\lambda\mapsto\det\left(\lambda I_{n}-A\right)$ est polynomiale de degré inférieur ou égal à $n$.
