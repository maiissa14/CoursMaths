# Dossier de la partie V

## Plan

I. Polynômes d'endomorphismes et sous-espaces stables
II. Polynômes annulateurs et polynôme minimal
III. Théorème de Cayley-Hamilton
IV. Lemme des noyaux et diagonalisation
V. Trigonalisation, sous-espaces caractéristiques et décomposition de Dunford
  A. Trigonalisation par un polynôme annulateur
    1. Critères de trigonalisabilité
    2. Endomorphismes nilpotents
  B. Sous-espaces caractéristiques
    1. Définition et décomposition de l'espace
    2. Dimension et exposants du polynôme minimal
    3. Réduction par blocs
    4. Exemples
  C. Commutant
    1. Définition et structure
    2. Cas diagonalisable
  D. Décomposition de Dunford et réduction de Jordan
    1. Décomposition de Dunford
    2. Exponentielle
    3. Réduction de Jordan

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
| V | sous-espace caractéristique | $F_\lambda$, et $F_i$ pour λ_i | |
| V | commutant de u | $\mathcal{C}(u)$ | |
| V | parties diagonalisable et nilpotente | $(d, n)$ ; écrire alors $\dim E$ et jamais $n$ pour la dimension | |
| global | trace | $\mathrm{tr}$ | Tr (L25) |
| global | transposée | $A^\top$ | A^T (L24) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | convention : χ_A = det(XI_n - A), unitaire. L16 utilise det(A - XI_n) : supprimer les signes (-1)^n et ± dans ses calculs |
| D2 | toutes | - | polynôme minimal noté π_u ou π_A ; tout résultat est donné pour u, puis en une phrase pour les matrices |
| D3 | toutes | - | éléments propres, polynôme caractéristique, diagonalisation et trigonalisation sont supposés connus : ils ont leur propre cours (Réduction des endomorphismes et des matrices). Un rappel d'une phrase suffit, sans preuve |
| D6 | III, V | R85,R124 | pas de cercle : R85 utilise seulement que toute matrice de M_n(C) est trigonalisable (cours de réduction), jamais le critère R124 |
| D8 | V | R146 | dans la décomposition de Dunford, n désigne la partie nilpotente : écrire dim E pour la dimension. d_i reste l'exposant de X-λ_i dans π_u : écrire λ_i id_(F_i) pour l'homothétie sur F_i, au lieu de d_i (L17) |
| D9 | IV, V | R120,R130 | un endomorphisme induit est toujours pris sur F stable et non réduit au vecteur nul |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L17:l17-735 | E est de dimension finie n, u est un endomorphisme de E |
| L24:l173-555 | E est de dimension finie n, A est dans M_n(K) |
| L28:l173-555 | E est de dimension finie n, A est dans M_n(K) |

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

## Erreurs des sources déjà repérées

ERREUR | R149 | - | L17 p.13 | premier bloc de Mat(u) avec ε_(i,1) | ε_(1,1) | la liste des ε commence à ε_(1,1)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R123 | Rappel : endomorphisme et matrice trigonalisables | définition | L24:l171-183,L28:l171-183 | V.A.1 | garder L24 ; une phrase de rappel, le détail est dans le cours de réduction |
| R124 | u est trigonalisable ssi il possède un annulateur scindé ; de même pour A | théorème + preuve | L24:l232-248,L24:l503-543,L17:l532-534,L28:l232-248,L28:l503-543 | V.A.1 | garder L24 ; HP PT/PTSI |
| R125 | u est trigonalisable ssi son polynôme minimal est scindé | corollaire | L24:l253-257,L17:l532-534,L28:l253-257 | V.A.1 | garder L24 ; à compléter : preuve par R124 et R86 ; HP PT/PTSI |
| R126 | u nilpotent ssi trigonalisable à valeurs propres toutes nulles ; A nilpotente ssi semblable à une triangulaire supérieure stricte | proposition + preuve | L24:l259-265,L24:l267-273,L28:l259-265,L28:l267-273 | V.A.2 | garder L24 ; HP PT/PTSI |
| R127 | Une matrice triangulaire supérieure stricte est nilpotente | remarque | L24:l277,L28:l277 | V.A.2 | garder L24 |
| R128 | Si χ_u est scindé, E est somme directe des Ker (u-λ_i id_E)^(m_i) | théorème + preuve | L24:l287-297,L24:l299,L17:l536-542,L28:l287-297,L28:l299 | V.B.1 | mixte ; HP PT/PTSI |
| R129 | Sous-espace caractéristique F_λ | définition | L17:l544-548,L24:l302,L28:l302 | V.B.1 | mixte ; HP PT/PTSI |
| R130 | F_λ est stable par u ; u y induit la somme d'une homothétie et d'un nilpotent | propriété + preuve | L24:l304,L17:l621-633,L28:l304 | V.B.1 | garder L24 ; HP PT/PTSI |
| R131 | Si u et v commutent, les sous-espaces caractéristiques de u sont stables par v | propriété | L17:l635-639 | V.B.1 | à compléter : preuve par R35, car (u-λ id_E)^m et v commutent ; HP PT/PTSI |
| R132 | La dimension de F_λ est la multiplicité de λ | proposition + preuve | L17:l550-554,L17:l556-566,L24:l314-316,L28:l314-316 | V.B.2 | garder L17 ; HP PT/PTSI |
| R133 | Dimension de F_λ par le produit des polynômes caractéristiques des induits | preuve | L24:l545-555,L28:l545-555 | V.B.2 | autre preuve de R132 ; suppose χ_u scindé ; HP PT/PTSI |
| R134 | F_i = Ker (u-λ_i id_E)^(d_i) où d_i est l'exposant de X-λ_i dans π_u | proposition + preuve | L17:l576-580,L17:l583-593,L24:l306-312,L28:l306-312 | V.B.2 | mixte ; HP PT/PTSI |
| R135 | Sous-espaces propres et caractéristiques confondus ssi u est diagonalisable | propriété | L17:l595-597 | V.B.2 | à compléter : preuve par R134 et R110, avec χ_u scindé ; HP PT/PTSI |
| R136 | Si un polynôme scindé annule u, E est somme directe de sous-espaces stables où u est homothétie plus nilpotent | théorème + preuve | L17:l599-603,L17:l621-633 | V.B.3 | garder L17 ; HP PT/PTSI |
| R137 | Matrice semblable à une matrice diagonale par blocs triangulaires, chacun à diagonale constante | théorème + preuve | L17:l605-619,L17:l621-633,L24:l318-320,L24:l322,L28:l318-320,L28:l322 | V.B.3 | mixte ; preuve de L24 pour le choix des bases ; HP PT/PTSI |
| R138 | Matrice 4x4 : sous-espace propre et sous-espace caractéristique pour la valeur propre 2 | exemple | L17:l568-576 | V.B.4 | garder L17 ; HP PT/PTSI |
| R139 | Réduction d'une matrice 3x3 : χ = (X-1)(X-2)^2, A = PTP^-1 | exemple | L24:l324-361,L28:l324-361 | V.B.4 | garder L24 ; HP PT/PTSI |
| R140 | Commutant d'un endomorphisme | définition | L17:l646-648 | V.C.1 | garder L17 |
| R141 | Le commutant est une sous-algèbre de L(E) qui contient K[u] | proposition | L17:l650-652 | V.C.1 | à compléter : preuve ; HP PT/PTSI |
| R142 | Commutant d'un endomorphisme diagonalisable : endomorphismes stabilisant chaque sous-espace propre, dimension somme des m_i^2 | propriété + preuve | L17:l654-668 | V.C.2 | garder L17 |
| R143 | Si u a n = dim E valeurs propres distinctes, son commutant est K[u] | propriété | L17:l670-672 | V.C.2 | à compléter : preuve par les dimensions, avec R142 et R61 ; HP PT/PTSI |
| R144 | Racines carrées d'une matrice diagonalisable : V^2 = U | exemple | L17:l641-644 | V.C.2 | à compléter : début absent de la source ; V commute avec U, donc stabilise les sous-espaces propres de U ; cas λ = 0 : matrices de carré nul |
| R145 | Vers Dunford : u = d+n lu sur la matrice diagonale par blocs | remarque | L17:l674-684 | V.D.1 | garder L17 ; HP PT/PTSI |
| R146 | Décomposition de Dunford : u = d+n, d diagonalisable, n nilpotent, d∘n = n∘d, couple unique | théorème + preuve | L17:l686-688,L17:l691-713 | V.D.1 | garder L17 ; à compléter : d et d' diagonalisables qui commutent ont une base commune de vecteurs propres, par R36 et R120 ; HP PT/PTSI |
| R147 | Existence de la décomposition de Dunford par les matrices D et N | preuve | L24:l363-369,L28:l363-369 | V.D.1 | autre preuve de R146 ; existence seulement, l'unicité est en R146 ; HP PT/PTSI |
| R148 | Exponentielle de u par la décomposition de Dunford | propriété | L17:l715-719 | V.D.2 | garder L17 ; à compléter : exp(n) est une somme finie, exp(d) agit par e^(λ_i) sur F_i ; HP PT/PTSI |
| R149 | Réduction de Jordan | théorème | L17:l725-735 | V.D.3 | garder L17, sans preuve ; HP PT/PTSI |

# Extraits des sources

## L17 p. 8, lignes 524-735
$\pi_{u}$ annule $u_{|F}$. $\pi_{u}$ étant scindé à racines simples (puisque u diagonalisable), $u_{|F}$ est diagonalisable.

### Exercice 14

Trouver, pour les matrices $A$ et $C$ de l'exercice 12, l'ensemble des sous-espaces stables.

<!-- p. 9 -->
### C – Réduction des endomorphismes à polynômes annulateurs scindés

Rappelons tout d'abord que $u$ est trigonalisable si, et seulement si $\chi_u$ est scindé sur $\mathbb{K}$. On en déduit qu'un endomorphisme est trigonalisable si et seulement si son polynôme minimal est scindé, ou, ce qui revient au même, s'il admet un polynôme annulateur scindé. On peut même obtenir une forme réduite plus aboutie.

Supposons pour cela $\chi_{u}$ scindé et écrivons-le sous la forme $\chi_{u}=(X-\lambda_{1})^{m_{1}}\times\cdots\times(X-\lambda_{r})^{m_{r}}$ où $\lambda_{1},\ldots,\lambda_{r}$ sont les r valeurs propres distinctes de u. Les facteurs $(X-\lambda_{i})^{m_{i}}$ étant deux à deux premiers entre eux, d'après le lemme des noyaux et le théorème de Cayley-Hamilton,

$$
E = \operatorname{Ker} \left(\left(u - \lambda_{1} \mathrm{id}_{E}\right)^{m_{1}}\right) \oplus \dots \oplus \operatorname{Ker} \left(\left(u - \lambda_{r} \mathrm{id}_{E}\right)^{m_{r}}\right)
$$

Nous venons ici de construire une décomposition de E en somme directe de sous-espaces stables par u. Cette décomposition « universelle » ne requiert qu'une seule condition : le caractère scindé de $\chi_{u}$ (ou de $\pi_{u}$, l'un ne va pas sans l'autre). Cette condition est toujours vérifiée, quitte à travailler dans une extension du corps K.

### Définition 7.23 : Sous-espace caractéristique

Soient $u \in \mathcal{L}(E)$ et $\lambda \in \mathrm{Sp}(u)$. On appelle sous-espace caractéristique de u associé à la valeur propre $\lambda$ le sous-espace $\operatorname{Ker}((u - \lambda\mathrm{id}_{E})^{m})$ où m représente l'ordre de multiplicité de la valeur propre $\lambda$.

On notera par la suite $F_{\lambda}$ le sous-espace caractéristique idoine mais cette notation n'a rien d'universelle.

Avant de construire une matrice de u adaptée à la décomposition de E en somme de sous-espaces caractéristiques, précisons la dimension de ces fameux sous-espaces (et donc celles des blocs afférents dans la matrice).

### Proposition 7.24

Soient $u \in \mathcal{L}(E)$ et $\lambda \in \mathrm{Sp}(u)$. Alors, en notant m l'ordre de multiplicité de $\lambda$, $\dim\operatorname{Ker}((u - \lambda\mathrm{id}_{E})^{m}) = m$.

### Démonstration

Avec les notations déjà introduites, $\chi_{u} = (X - \lambda)^{m}Q$ où $(X - \lambda)^{m}\wedge Q = 1$. D'où $E = F_{\lambda}\oplus \mathrm{Ker}(Q(u))$.

Notons respectivement $\nu$ et $w$ les endomorphismes induits par $u$ sur les sous-espaces stables $F_{\lambda}$ et $\operatorname{Ker}(Q(u))$. Posons $p = \dim \operatorname{Ker}((u - \lambda \mathrm{id}_E)^m)$. Remarquons que :

- $(X - \lambda)^{m}$ annulant $\nu$, $\lambda$ est la seule valeur propre de $\nu$. Ainsi, $\chi_{\nu} = (X - \lambda)^{p}$.

- $\lambda$ n'étant pas racine de $Q$ et $Q$ annulant $w$, $\lambda$ n'est pas racine de $\chi_w$.

$\chi_{u} = (X - \lambda)^{m}Q = \chi_{v}\cdot \chi_{w} = (X - \lambda)^{p}\cdot \chi_{w}$ et aussi bien $Q$ que $\chi_w$ sont premiers avec $X - \lambda$. Ainsi, $m = p$.

### Exemple

Soit $M = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{bmatrix}$. Alors, $\chi_{M} = (X - 1)(X - 2)^{3}$. $F_{2} = \text{Ker}((M - 2I_{4})^{3})$ est un sous-espace de dimension 3 :

$$
E_{2} = \mathrm{Ker} (M - 2 I_{4}) = \mathrm{Vect} ((0, 1, 0, 0), (0, 0, 0, 1)) \mathrm{et} F_{2} = \mathrm{Ker} ((M - 2 I_{4})^{3}) = \mathrm{Vect} ((0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1))
$$

Dans l'exemple précédent, $\mathrm{Ker}((M - 2I_4)^3) = \mathrm{Ker}((M - 2I_4)^2)$. Ceci provient du fait que $\pi_M = (X - 1)(X - 2)^2$. Justifions cette affirmation.

Proposition 7.25

Soit $u \in \mathcal{L}(E)$. On suppose que $\chi_{u}$ est scindé. Alors, en notant $\lambda_{1}, \ldots, \lambda_{r}$ les r valeurs propres distinctes de u, si $\chi_{u} = \prod_{i=1}^{r} (X - \lambda_{i})^{m_{i}}$ et $\pi_{u} = \prod_{i=1}^{r} (X - \lambda_{i})^{d_{i}}$, $F_{i} = \text{Ker}((u - \lambda_{i}\text{id}_{E})^{m_{i}}) = \text{Ker}((u - \lambda_{i}\text{id}_{E})^{d_{i}})$.

<!-- p. 10 -->
### Démonstration

Il suffit d'appliquer le lemme des noyaux à $\chi_{u}$ et $\pi_{u}$ :

$$
E = \bigoplus_{i = 1}^{r} \operatorname{Ker} \left(\left(u - \lambda_{i} \mathrm{id}_{E}\right)^{m_{i}}\right) = \bigoplus_{i = 1}^{r} \operatorname{Ker} \left(\left(u - \lambda_{i} \mathrm{id}_{E}\right)^{d_{i}}\right)
$$

Pour tout $i \in [[1, r]]$, $\operatorname{Ker}\big((u - \lambda_i \mathrm{id}_E)^{d_i}\big) \subset \operatorname{Ker}((u - \lambda_i \mathrm{id}_E)^{m_i})$.

En sommant les dimensions, il vient en outre $\dim\operatorname{Ker}\big((u-\lambda_{i}\operatorname{id}_{E})^{d_{i}}\big)=\dim\operatorname{Ker}((u-\lambda_{i}\operatorname{id}_{E})^{m_{i}})$.

### Exercice 15

Montrer que les sous-espaces propres et sous-espaces caractéristiques de $u$ sont confondus si et seulement si $u$ est diagonalisable.

Il ne nous reste plus qu'à étudier les restrictions de u à chaque sous-espace caractéristique.

Théorème 7.26

Soit $u \in \mathcal{L}(E)$. S'il existe un polynôme scindé annulant $u$, $E$ est la somme directe de sous-espaces stables par $u$ sur chacun desquels $u$ induit la somme d'une homothétie et d'un endomorphisme nilpotent.

La version matricielle de ce théorème est sans doute plus intelligible : toute matrice admettant un polynôme annulateur scindé est semblable à une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire et à termes diagonaux égaux. On préférera la formulation suivante :

Théorème 7.27

Soit $M \in \mathcal{M}_n(\mathbb{K})$. S'il existe un polynôme scindé annulant $M$, alors $M$ est semblable à une matrice de la forme :

$$
\left[ \begin{array}{ccc} T_{1} & & \\ & \ddots & \\ & & T_{r} \end{array} \right]
$$

, où pour tout

$$
i \in [ [ 1, r ] ], T_{i} = \left[ \begin{array}{c} \lambda_{i} \\ \hline \end{array} \right]_{\lambda_{i}} \in \mathcal {M}_{m_{i}} (\mathbb {K})
$$

### Démonstration

Conservons les notations précédentes. Si u est annulé par un polynôme scindé,

$$
E = \bigoplus_{i = 1}^{r} \mathrm{Ker} \big ((u - \lambda_{i} \mathrm{id}_{E})^{m_{i}} \big) = \bigoplus_{i = 1}^{r} F_{i}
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

Soit $u \in \mathcal{L}(E)$. On appelle commutant de $u$ l'ensemble défini par $\mathcal{C}(u) = \{v \in \mathcal{L}(E) \mid u \circ v = v \circ u\}$.

Soit $u \in \mathcal{L}(E)$. $\mathcal{C}(u)$ est une sous-algèbre de $\mathcal{L}(E)$ qui contient $\mathbb{K}[u]$.

Proposition 7.30

$(\mathcal{C}(u), +, \cdot)$ est en particulier un sous-espace vectoriel de $\mathcal{L}(E)$ dont on va préciser la dimension dans le cas où u est diagonalisable. Pour ce faire, cherchons tous les endomorphismes $\nu$ de E qui commutent avec u.

Dans une base adaptée à $E = \bigoplus_{i=1}^{r} E_{\lambda_i}(u)$,

$$
V = \operatorname{Mat}_{\mathcal {B}} (\nu) = \left[ \begin{array}{ccc} \operatorname{Mat} (\nu_{1}) & & \\ & \ddots & \\ & & \operatorname{Mat} (\nu_{r}) \end{array} \right] \quad \text {et} \quad U = \operatorname{Mat}_{\mathcal {B}} (u) = \left[ \begin{array}{ccc} \lambda_{1} I_{m_{1}} & & \\ & \ddots & \\ & & \lambda_{r} I_{m_{r}} \end{array} \right]
$$

Réciproquement, toute matrice de la forme de V commute avec U. La dimension de $\mathcal{C}(u)$ est donc $\sum_{i=1}^{r} m_{i}^{2}$ où $m_{i}$ représente l'ordre de multiplicité de la valeur propre $\lambda_{i}$. De façon plus formelle, on prouve que

$$
\varphi : \left| \begin{array}{c} \mathcal {C} (u) \longrightarrow \mathcal {L} (E_{\lambda_{1}}) \times \dots \times \mathcal {L} (E_{\lambda_{r}}) \\ v \longmapsto \left(v_{| E_{\lambda_{1}}}, \ldots , v_{| E_{\lambda_{r}}}\right) \end{array} \right.
$$

est un isomorphisme d'espaces vectoriels.

### Exercice 17

| Montrer de deux façons que si $u$ admet $n = \dim(E)$ valeurs propres simples, alors $\mathcal{C}(u) = \mathbb{K}[u]$.

### IV | Vers la décomposition de Dunford et la réduction de Jordan (HP)

Tous les éléments de cette partie sont hors programme et donc donnés à titre culturel.

Lorsque u admet un polynôme annulateur scindé, la restriction de u à chaque sous-espace caractéristique $F_{i}$ induit un endomorphisme $u_{i} = d_{i} + n_{i}$ où $d_{i}$ est une homothétie et $n_{i}$ est nilpotent. Rappelons que dans une certaine base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{ccc} T_{1} & & \\ & \ddots & \\ & & T_{r} \end{array} \right], \text { où pour tout } i \in [ [ 1, r ] ], T_{i} = \left[ \begin{array}{c} \lambda_{i} \\ \hline \lambda_{i} \end{array} \right] \in \mathcal {M}_{m_{i}} (\mathbb {K})
$$

À l'échelle de E, et comme on peut le lire directement sur la matrice ci-dessus, u est la somme d'un endomorphisme diagonalisable et d'un endomorphisme nilpotent. Mieux, ces deux endomorphismes ainsi construits commutent et il n'en existe pas d'autre!

Théorème 7.31 : Décomposition de Dunford

Soit $u \in \mathcal{L}(E)$ admettant un polynôme annulateur scindé. Alors il existe un unique couple $(d, n) \in \mathcal{L}(E)^2$ tel que $u = d + n$ avec $d$ diagonalisable, $n$ nilpotent et $d \circ n = n \circ d$.

<!-- p. 13 -->
### Démonstration

- Existence – Il suffit en quelque sorte de recoller les morceaux. On pose :

$$
d = \sum_{i = 1}^{r} d_{i} \circ p_{i} = \sum_{i = 1}^{r} \lambda_{i} p_{i} \quad \text { et } \quad n = \sum_{i = 1}^{r} n_{i} \circ p_{i} = u - d
$$

où $p_i$ est le projecteur sur $F_i$ parallèlement à la somme de tous les autres sous-espaces caractéristiques. Avec une telle définition, pour tout $i \in [1, r]$,

(i) $d_{|F_{i}} = d_{i} = \lambda_{i} id_{|F_{i}}$ donc d est diagonalisable.

(ii) $n_{|F_i}^{m_i} = n_i^{m_i} = 0_{\mathcal{L}(F_i)} \, \mathrm{donc} \, n^{\dim(E)} = 0_{\mathcal{L}(E)}.$

(iii) $d_{i} \circ n_{i} = n_{i} \circ d_{i}$ donc $d \circ n = n \circ d$.

- Unicité – Soit $(d', n') \in \mathcal{L}(E)^2$ vérifiant $u = d' + n'$, $d'$ diagonalisable, $n'$ nilpotent et $d' \circ n' = n' \circ d'$.

(i) Pour tout $i \in [[1, r]]$, $u \circ d' = d' \circ u$ donc $F_i = \text{Ker}((u - \lambda_i \text{id}_E)^{m_i})$ est stable par $d'$. Notons $d'_i$ l'endomorphisme induit par $d'$ sur $F_i$. Puisque $d_i = \lambda_i \text{id}_{F_i}$, $d'_i \circ d_i = d_i \circ d'_i$. Ainsi, $d$ et $d'$ commutent. Il en va donc de même pour $n = u - d$ et $n' = u - d'$.

(ii) $d$ et $d'$ étant de plus diagonalisables, ils sont co-diagonalisables. Ainsi, $d - d' = n' - n$ est diagonalisable.

(iii) Mais $n' - n$ est aussi la différence de deux endomorphismes nilpotents qui commutent, donc lui-même un endomorphisme nilpotent. Sa diagonalisabilité entraîne $d - d' = n' - n = 0_{\mathcal{L}(E)}$.

Parmi les applications classiques de la décomposition de Dunford figure bien entendu le calcul de puissances, mais aussi le calcul d'exponentielles. En effet, comme $d$ et $n$ commutent,

$$
\exp (u) = \exp (d + n) = \exp (d) \circ \exp (n) \quad \text {avec} \quad \exp (d) = \sum_{i = 1}^{r} \mathrm{e}^{\lambda_{i}} p_{i} \quad \text {et} \quad \exp (n) = \sum_{k = 0}^{\dim (E)} \frac {n^{k}}{k !}
$$

### Exercice 18

Soit $M \in \mathcal{M}_n(\mathbb{C})$. On pose $\rho(M) = \max_{\lambda \in \mathrm{Sp}(M)} |\lambda|$ et on suppose que $\rho(M) < 1$. Montrer que $M^k \xrightarrow{k \to +\infty} 0$.

Pour conclure, rajoutons qu'il existe une réduction plus fine que celle que nous avons obtenue, dénommée réduction de Jordan (sans autre hypothèse que l'existence d'un polynôme annulateur scindé). Si cette dernière est hors programme, sachez qu'elle repose sur une décomposition de chaque sous-espace caractéristique $F_i$, de sorte à obtenir pour la partie nilpotente une représentation matricielle de la forme :

$$
\operatorname{Mat} (n_{i}) = \left[ \begin{array}{ccccc} 0 & \varepsilon_{i, 1} & 0 & \dots & 0 \\ \vdots & \ddots & \varepsilon_{i, 2} & \ddots & \vdots \\ \vdots & & \ddots & \ddots & 0 \\ \vdots & & & \ddots & \varepsilon_{i, m_{i} - 1} \\ 0 & \dots & \dots & \dots & 0 \end{array} \right] \in \mathcal {M}_{m_{i}} (\mathbb {K}) \quad \text {où} \quad \varepsilon_{i, 1}, \ldots , \varepsilon_{i, m_{i} - 1} \in \{0, 1 \}
$$

En construisant une base adaptée, la représentation matricielle de u sera alors de la forme :

$$
\operatorname{Mat} (u) = \left[ \begin{array}{ccccccc} \lambda_{1} & \varepsilon_{i, 1} & 0 & \dots & \dots & \dots & 0 \\ 0 & \ddots & \ddots & \ddots & & & \vdots \\ \vdots & \ddots & \lambda_{1} & \ddots & \ddots & & \vdots \\ \vdots & & \ddots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & & \ddots & \lambda_{r} & \ddots & 0 \\ \vdots & & & & \ddots & \ddots & \varepsilon_{r, m_{r} - 1} \\ 0 & \dots & \dots & \dots & \dots & 0 & \lambda_{r} \end{array} \right] \in \mathcal {M}_{n} (\mathbb {K}) \quad \text {où} \quad \varepsilon_{1, 1}, \ldots , \varepsilon_{r, m_{r} - 1} \in \{0, 1 \}
$$

## L24 p. 25, lignes 163-191
- La matrice $A \in \mathcal{M}_{p}(\mathbb{IK})$ représente l'endomorphisme induit, sur le sous-espace vectoriel engendré par les $p$ premiers vecteurs de la base canonique, par l'endomorphisme canoniquement associé à $M$. Donc, par la proposition 32, elle est diagonalisable.

- Pour $B$, ce n'est pas aussi facile car elle n'est pas directement la matrice d'un endomorphisme induit. Mais on peut faire le même raisonnement que précédemment avec la transposée $M^T = \left( \begin{array}{cc} A^T & 0 \\ C^T & B^T \end{array} \right)$ pour montrer que $B^T$ est diagonalisable et utiliser le résultat de l'exemple 35 de la page ci-contre.

### IV Trigonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions

Définition 8

- L'endomorphisme $u$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

Une telle base s'appelle une base de trigonalisation de $u$.

- La matrice $A$ est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

### Interprétation géométrique

Dire que la matrice de $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$ est triangulaire supérieure revient à dire que, pour tout $i \in [0, n]$, le sous-espace vectoriel $\operatorname{Vect}(e_1, \ldots, e_i)$ est stable par $u$.

Donc l'endomorphisme $u$ est trigonalisable si, et seulement s'il existe des sous-espaces vectoriels $F_0, \ldots, F_n$ de $E$, stables par $u$, tels que :

$$

## L24 p. 29, lignes 224-377
Corollaire 38

Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie n est de degré inférieur ou égal à n.

On a le même résultat pour une matrice carrée de taille n.

Démonstration. En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré n.

### 4 Utilisation d'un polynôme annulateur

Remarque Rappelons qu'un polynôme scindé est non nul par définition.

Théorème 39

L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 126

Principe de démonstration.

- Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

- Pour la réciproque, on procède par récurrence, à l'aide du point méthode de la page 116.

<!-- p. 30 -->
### Chapitre 3. Réduction des endomorphismes

### Corollaire 40

L'endomorphisme $u$ est trigonalisable si, et seulement si, son polynôme minimal est scindé.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

### Cas des endomorphismes nilpotents

### Proposition 41

- Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et toutes ses valeurs propres sont nulles.

- Une matrice est nilpotente si, et seulement si, elle est semblable à une matrice triangulaire supérieure stricte.

### Démonstration.

- Un endomorphisme nilpotent est annulé par un polynôme scindé de la forme $X^k$, donc est trigonalisable d'après le théorème 39 de la page précédente. D'autre part, d'après la proposition 12 de la page 100, ses valeurs propres sont racines de $X^k$, donc sont toutes nulles.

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

$$
E = \bigoplus_{\lambda \in \mathrm{Sp} (u)} \mathrm{Ker} (u - \lambda \mathrm{Id}_{E})^{m (\lambda)}.
$$

Démonstration. D'après le théorème de Cayley-Hamilton, on a $\chi_{u}(u)=0$ et le lemme de décomposition des noyaux donne alors le résultat puisque les polynômes $(X-\lambda)^{m(\lambda)}$ sont premiers entre eux deux à deux.

<!-- p. 31 -->
Terminologie Les sous-espaces vectoriels $F_{\lambda} = \text{Ker}(u - \lambda \text{Id}_E)^{m(\lambda)}$, pour $\lambda \in \text{Sp}(u)$, sont appelés sous-espaces caractéristiques de l'endomorphisme $u$.

Soit $\lambda \in \mathrm{Sp}(u)$. Comme noyau d'un polynôme en $u$, $F_{\lambda}$ est stable par $u$ et l'endomorphisme $u_{\lambda}$ induit par $u$ sur $F_{\lambda}$ vérifie $(u_{\lambda} - \lambda \mathrm{Id}_{F_{\lambda}})^{m(\lambda)} = 0$. Ainsi, $u_{\lambda}$ est la somme de l'homothétie de rapport $\lambda$ et d'un endomorphisme nilpotent.

Remarque Soit $\pi_u$ le polynôme minimal d'un tel endomorphisme. Il divise $\chi_u$ donc est de la forme $\pi_u = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)^{n(\lambda)}$, avec $n(\lambda) \leqslant m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$. On

a donc également :

$$
E = \bigoplus_{\lambda \in \operatorname{Sp} (u)} \operatorname{Ker} (u - \lambda \operatorname{Id}_{E})^{n (\lambda)}.
$$

Proposition 44

Pour toute valeur propre $\lambda$, la dimension de $F_{\lambda}$ est l'ordre de multiplicité de $\lambda$. Démonstration page 126.

### Çorollaire 45

Soit $u \in \mathcal{L}(E)$ dont le polynôme caractéristique est scindé. Il existe une base de E dans laquelle la matrice de u est diagonale par blocs, chaque bloc étant triangulaire à coefficients diagonaux égaux.

Démonstration. Dans chaque sous-espace caractéristique $F_{\lambda}$, on choisit une base de trigonalisation de l'endomorphisme nilpotent induit par $u-\lambda\mathrm{Id}_{E}$ sur $F_{\lambda}$.

Ex. 43. Soit u l'endomorphisme de $E = \mathbb{R}^{3}$ canoniquement associé à la matrice :

$$
A = \left( \begin{array}{ccc} 0 & -3 & -5 \\ -1 & 0 & -3 \\ 1 & 2 & 5 \end{array} \right) \in \mathcal {M}_{3} (\mathbb {R}).
$$

Le calcul du polynôme caractéristique de $A$ donne $\chi_A = (X - 1)(X - 2)^2$.

- $A - I_3 = \begin{pmatrix} -1 & -3 & -5 \\ -1 & -1 & -3 \\ 1 & 2 & 4 \end{pmatrix}$ dont un vecteur du noyau est $e_1 = \begin{pmatrix} -2 \\ -1 \\ 1 \end{pmatrix}$.

- $A - 2I_{3} = \begin{pmatrix} -2 & -3 & -5 \\ -1 & -2 & -3 \\ 1 & 2 & 3 \end{pmatrix}$ est de rang 2 (elle est de rang strictement inférieur à 3

puisque 2 est une valeur propre et de rang au moins 2 puisque ses colonnes ne sont pas proportionnelles). Cela prouve que $E_2(A)$ est de dimension 1, donc en particulier que $A$

n'est pas diagonalisable. Le sous-espace vectoriel $E_2(A)$ est engendré par $e_2 = \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix}$

D'après la proposition 44, les sous-espaces caractéristiques de $u$ sont donc $F_1 = \text{Ker}(u - \text{Id}_E)$ de dimension 1 (valeur propre simple) et $F_2 = \text{Ker}(u - 2\text{Id}_E)^2$ de dimension 2 (valeur propre double). Il existe donc une base $(e_1, e_2, e_3)$ de $E$ dans laquelle la matrice de $u$

<!-- p. 32 -->
### Chapitre 3. Réduction des endomorphismes

est $\left(\begin{array}{c|cc}1 & 0 & 0 \\ \hline 0 & 2 & \alpha \\ 0 & 0 & 2\end{array}\right)$, avec $\alpha \in R$. Comme A n'est pas diagonalisable, $\alpha$ est non nul et, quitte

à remplacer $e_{3}$ par $\frac{1}{\alpha}e_{3}$, on peut donc prendre $\alpha=1$.

Déterminons une telle base. Il reste donc à trouver un vecteur $e_{3}$ vérifiant $u(e_{3}) = 2e_{3} + e_{2}$, ce qui revient à résoudre le système $(A - 2I_{3})X = e_{2}$, c'est-à-dire :

$$
\left\{ \begin{array}{r c l} - 2 x & -3 y & -5 z = -1 \\ -x & -2 y & -3 z = -1 \\ x & + 2 y & + 3 z = 1. \end{array} \right.
$$

Une solution est, par exemple, $x = -1$, $y = 1$, $z = 0$. Un tel vecteur $e_3$ est dans $F_2$ puisque $(u - 2\mathrm{Id}_E)^2(e_3) = (u - 2\mathrm{Id}_E)(e_2) = 0$ et il est indépendant de $e_2$ puisque $u(e_3) \neq 2e_3$. Comme $F_1 \cap F_2 = \{0\}$, cela montre que $(e_1, e_2, e_3)$ est libre. On a donc :

$$
A = P T P^{-1} \qquad \text { avec } \qquad T = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{array} \right) \quad \text { et } \quad P = \left( \begin{array}{ccc} - 2 & -1 & -1 \\ -1 & -1 & 1 \\ 1 & 1 & 0 \end{array} \right).
$$

Ex. 44. Supposons $\chi_{u}$ scindé. Le corollaire 45 de la page précédente nous fournit une base $\mathcal{B}$ de $E$ dans laquelle la matrice de $u$ est $A = \mathrm{Diag}(T_1, \ldots, T_r)$, où chaque matrice $T_i$ est somme d'une matrice scalaire $D_i$ et d'une matrice triangulaire supérieure stricte $N_i$.

En prenant $D = \text{Diag}(D_1, \ldots, D_r)$ et $N = \text{Diag}(N_1, \ldots, N_r)$, on obtient $A = D + N$, avec D diagonale et N triangulaire supérieure stricte, donc nilpotente.

De plus, pour tout $i \in [1, r]$, on a $D_i N_i = N_i D_i$ puisque $D_i$ est scalaire. Donc, par produit de matrices diagonales par blocs, cela donne $DN = ND$.

En notant $d$ (respectivement $n$ ) l'endomorphisme de $E$ dont la matrice dans $\mathcal{B}$ est $D$ (respectivement $N$ ), on obtient $u = d + n$, avec $d$ diagonalisable, $n$ nilpotent commutant avec $d$. L'exercice 3.35 montre l'unicité d'un tel couple $(d, n)$. Cette décomposition $u = d + n$ s'appelle la décomposition de Dunford de $u$.

<!-- p. 33 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

## L24 p. 35, lignes 495-555
Cela donne, en particulier, $\chi_{u}(u)(x) = \chi_{u}(u_{x})(x) = 0$. Comme $x$ est quelconque non nul, on obtient bien $\chi_{u}(u) = 0$ (on a $\chi_{u}(u)(0) = 0$ par linéarité).

1. valable sans supposer que $\mathbb{K}$ est un sous-corps de $\mathbb{C}$

<!-- p. 36 -->
### Chapitre 3. Réduction des endomorphismes

### Théorème 39

Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

Pour la réciproque, procédons par récurrence, à l'aide du point méthode de la page 116. Posons, pour $n \in \mathbb{N}^*$ :

$H_{n}$ : « Tout endomorphisme d'un IK-espace vectoriel de dimension n annulé par un polynôme scindé est trigonalisable. »

$H_{n}^{\prime}$ : « Toute matrice de $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ annulée par un polynôme scindé est trigonalisable. »

Initialisation : $H_{1}$ est immédiat.

Hérédité : Soit $n \geqslant 1$ ; supposons $H_{n}^{\prime}$.

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n+1$, $\Pi$ un polynôme scindé et $u \in \mathcal{L}(E)$ tel que $\Pi(u) = 0$.

Le polynôme minimal de $u$ divise $\Pi$, donc est scindé. D'autre part, il est non constant puisque $\dim E \geqslant 1$. Il admet donc au moins une racine $\lambda$, qui est une valeur propre de $u$ d'après la proposition 13 de la page 100.

Prenons un vecteur propre associé et complétons-le en une base B de E de sorte que :

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \qquad \text { avec } \qquad L \in \mathcal {M}_{1, n} (\mathbb {K}) \quad \text { et } \quad A \in \mathcal {M}_{n} (\mathbb {K}).
$$

On a alors :

$$
0 = \Pi \bigl (\operatorname{Mat}_{\mathcal {B}} (u) \bigr) = \left( \begin{array}{cc} \Pi (\lambda) & * \\ 0 & \Pi (A) \end{array} \right) \qquad \text {donc} \qquad \Pi (A) = 0.
$$

La matrice A est ainsi annulée par le polynôme scindé $\Pi$, donc d'après $H_{n}^{\prime}$, il existe une matrice $P \in \mathcal{GL}_{n}(\mathbb{IK})$ tel que $P^{-1}AP$ soit triangulaire supérieure.

Notons $Q = \left( \begin{array}{cc}1 & 0\\ 0 & P \end{array} \right)$. Il s'agit d'une matrice inversible de $\mathcal{M}_{n + 1}(\mathbb{IK})$ dont l'inverse est $Q^{-1} = \left( \begin{array}{cc}1 & 0\\ 0 & P^{-1} \end{array} \right)$ (il suffit de vérifier que le produit vaut $I_{n + 1}$ ).

Un produit par blocs donne alors :

$$
\begin{array}{c} Q^{-1} \mathrm{Mat}_{\mathcal {B}} (u) Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right) \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) \\ = \left( \begin{array}{cc} \lambda & L \\ 0 & P^{-1} A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) = \left( \begin{array}{cc} \lambda & L P \\ 0 & P^{-1} A P \end{array} \right). \end{array}
$$

Ainsi $Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q$, qui est la matrice de u dans une certaine base de E, est triangulaire supérieure, ce qui permet de conclure que u est trigonalisable. Cela prouve $H_{n+1}$. ☐

Proposition 44 Soit $\lambda \in \mathrm{Sp}(u)$. Notons $u_{\lambda}$ l'endomorphisme induit par $u$ sur $F_{\lambda}$. L'endomorphisme $u_{\lambda} - \lambda \operatorname{Id}_{F_{\lambda}}$ étant nilpotent, son polynôme caractéristique est $X^{\dim F_{\lambda}}$, donc celui de $u_{\lambda}$ est $(X - \lambda)^{\dim F_{\lambda}}$.

En utilisant la décomposition $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} F_{\lambda}$ comme somme directe de sous-espaces vectoriels

stables, on a :

$$
\chi_{u} = \prod_{\lambda \in \operatorname{Sp} (u)} \chi_{u_{\lambda}} = \prod_{\lambda \in \operatorname{Sp} (u)} (X - \lambda)^{\dim F_{\lambda}},
$$

ce qui donne le résultat.

## L28 p. 24, lignes 163-191
- La matrice $A \in \mathcal{M}_{p}(\mathbb{IK})$ représente l'endomorphisme induit, sur le sous-espace vectoriel engendré par les $p$ premiers vecteurs de la base canonique, par l'endomorphisme canoniquement associé à $M$. Donc, par la proposition 32, elle est diagonalisable.

- Pour $B$, ce n'est pas aussi facile car elle n'est pas directement la matrice d'un endomorphisme induit. Mais on peut faire le même raisonnement que précédemment avec la transposée $M^T = \left( \begin{array}{cc} A^T & 0 \\ C^T & B^T \end{array} \right)$ pour montrer que $B^T$ est diagonalisable et utiliser le résultat de l'exemple 35 de la page ci-contre.

### IV Trigonalisation

Dans cette section, $u \in \mathcal{L}(E)$ où E est supposé de dimension finie n, et $A \in \mathcal{M}_{n}(\mathbb{K})$

### 1 Définitions

Définition 8

- L'endomorphisme $u$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

Une telle base s'appelle une base de trigonalisation de $u$.

- La matrice $A$ est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

### Interprétation géométrique

Dire que la matrice de $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$ est triangulaire supérieure revient à dire que, pour tout $i \in [0, n]$, le sous-espace vectoriel $\operatorname{Vect}(e_1, \ldots, e_i)$ est stable par $u$.

Donc l'endomorphisme $u$ est trigonalisable si, et seulement s'il existe des sous-espaces vectoriels $F_0, \ldots, F_n$ de $E$, stables par $u$, tels que :

$$

## L28 p. 28, lignes 224-377
Corollaire 38

Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie n est de degré inférieur ou égal à n.

On a le même résultat pour une matrice carrée de taille n.

Démonstration. En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré n.

### 4 Utilisation d'un polynôme annulateur

Remarque Rappelons qu'un polynôme scindé est non nul par définition.

Théorème 39

L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

Démonstration page 126

Principe de démonstration.

- Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

- Pour la réciproque, on procède par récurrence, à l'aide du point méthode de la page 116.

<!-- p. 29 -->
### Chapitre 3. Réduction des endomorphismes

### Corollaire 40

L'endomorphisme $u$ est trigonalisable si, et seulement si, son polynôme minimal est scindé.

On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

### Cas des endomorphismes nilpotents

### Proposition 41

- Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et toutes ses valeurs propres sont nulles.

- Une matrice est nilpotente si, et seulement si, elle est semblable à une matrice triangulaire supérieure stricte.

### Démonstration.

- Un endomorphisme nilpotent est annulé par un polynôme scindé de la forme $X^k$, donc est trigonalisable d'après le théorème 39 de la page précédente. D'autre part, d'après la proposition 12 de la page 100, ses valeurs propres sont racines de $X^k$, donc sont toutes nulles.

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

$$
E = \bigoplus_{\lambda \in \mathrm{Sp} (u)} \mathrm{Ker} (u - \lambda \mathrm{Id}_{E})^{m (\lambda)}.
$$

Démonstration. D'après le théorème de Cayley-Hamilton, on a $\chi_{u}(u)=0$ et le lemme de décomposition des noyaux donne alors le résultat puisque les polynômes $(X-\lambda)^{m(\lambda)}$ sont premiers entre eux deux à deux.

<!-- p. 30 -->
Terminologie Les sous-espaces vectoriels $F_{\lambda} = \text{Ker}(u - \lambda \text{Id}_E)^{m(\lambda)}$, pour $\lambda \in \text{Sp}(u)$, sont appelés sous-espaces caractéristiques de l'endomorphisme $u$.

Soit $\lambda \in \mathrm{Sp}(u)$. Comme noyau d'un polynôme en $u$, $F_{\lambda}$ est stable par $u$ et l'endomorphisme $u_{\lambda}$ induit par $u$ sur $F_{\lambda}$ vérifie $(u_{\lambda} - \lambda \mathrm{Id}_{F_{\lambda}})^{m(\lambda)} = 0$. Ainsi, $u_{\lambda}$ est la somme de l'homothétie de rapport $\lambda$ et d'un endomorphisme nilpotent.

Remarque Soit $\pi_u$ le polynôme minimal d'un tel endomorphisme. Il divise $\chi_u$ donc est de la forme $\pi_u = \prod_{\lambda \in \mathrm{Sp}(u)} (X - \lambda)^{n(\lambda)}$, avec $n(\lambda) \leqslant m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$. On

a donc également :

$$
E = \bigoplus_{\lambda \in \operatorname{Sp} (u)} \operatorname{Ker} (u - \lambda \operatorname{Id}_{E})^{n (\lambda)}.
$$

Proposition 44

Pour toute valeur propre $\lambda$, la dimension de $F_{\lambda}$ est l'ordre de multiplicité de $\lambda$. Démonstration page 126.

### Çorollaire 45

Soit $u \in \mathcal{L}(E)$ dont le polynôme caractéristique est scindé. Il existe une base de E dans laquelle la matrice de u est diagonale par blocs, chaque bloc étant triangulaire à coefficients diagonaux égaux.

Démonstration. Dans chaque sous-espace caractéristique $F_{\lambda}$, on choisit une base de trigonalisation de l'endomorphisme nilpotent induit par $u-\lambda\mathrm{Id}_{E}$ sur $F_{\lambda}$.

Ex. 43. Soit u l'endomorphisme de $E = \mathbb{R}^{3}$ canoniquement associé à la matrice :

$$
A = \left( \begin{array}{ccc} 0 & -3 & -5 \\ -1 & 0 & -3 \\ 1 & 2 & 5 \end{array} \right) \in \mathcal {M}_{3} (\mathbb {R}).
$$

Le calcul du polynôme caractéristique de $A$ donne $\chi_A = (X - 1)(X - 2)^2$.

- $A - I_3 = \begin{pmatrix} -1 & -3 & -5 \\ -1 & -1 & -3 \\ 1 & 2 & 4 \end{pmatrix}$ dont un vecteur du noyau est $e_1 = \begin{pmatrix} -2 \\ -1 \\ 1 \end{pmatrix}$.

- $A - 2I_{3} = \begin{pmatrix} -2 & -3 & -5 \\ -1 & -2 & -3 \\ 1 & 2 & 3 \end{pmatrix}$ est de rang 2 (elle est de rang strictement inférieur à 3

puisque 2 est une valeur propre et de rang au moins 2 puisque ses colonnes ne sont pas proportionnelles). Cela prouve que $E_2(A)$ est de dimension 1, donc en particulier que $A$

n'est pas diagonalisable. Le sous-espace vectoriel $E_2(A)$ est engendré par $e_2 = \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix}$

D'après la proposition 44, les sous-espaces caractéristiques de $u$ sont donc $F_1 = \text{Ker}(u - \text{Id}_E)$ de dimension 1 (valeur propre simple) et $F_2 = \text{Ker}(u - 2\text{Id}_E)^2$ de dimension 2 (valeur propre double). Il existe donc une base $(e_1, e_2, e_3)$ de $E$ dans laquelle la matrice de $u$

<!-- p. 31 -->
### Chapitre 3. Réduction des endomorphismes

est $\left(\begin{array}{c|cc}1 & 0 & 0 \\ \hline 0 & 2 & \alpha \\ 0 & 0 & 2\end{array}\right)$, avec $\alpha \in R$. Comme A n'est pas diagonalisable, $\alpha$ est non nul et, quitte

à remplacer $e_{3}$ par $\frac{1}{\alpha}e_{3}$, on peut donc prendre $\alpha=1$.

Déterminons une telle base. Il reste donc à trouver un vecteur $e_3$ vérifiant $u(e_3) = 2e_3 + e_2$, ce qui revient à résoudre le système $(A - 2I_3)X = e_2$, c'est-à-dire :

$$
\left\{ \begin{array}{r c l} - 2 x & -3 y & -5 z = -1 \\ -x & -2 y & -3 z = -1 \\ x & + 2 y & + 3 z = 1. \end{array} \right.
$$

Une solution est, par exemple, $x = -1$, $y = 1$, $z = 0$. Un tel vecteur $e_3$ est dans $F_2$ puisque $(u - 2\mathrm{Id}_E)^2(e_3) = (u - 2\mathrm{Id}_E)(e_2) = 0$ et il est indépendant de $e_2$ puisque $u(e_3) \neq 2e_3$. Comme $F_1 \cap F_2 = \{0\}$, cela montre que $(e_1, e_2, e_3)$ est libre. On a donc :

$$
A = P T P^{-1} \qquad \text { avec } \qquad T = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{array} \right) \quad \text { et } \quad P = \left( \begin{array}{ccc} - 2 & -1 & -1 \\ -1 & -1 & 1 \\ 1 & 1 & 0 \end{array} \right).
$$

Ex. 44. Supposons $\chi_{u}$ scindé. Le corollaire 45 de la page précédente nous fournit une base $\mathcal{B}$ de $E$ dans laquelle la matrice de $u$ est $A = \mathrm{Diag}(T_1, \ldots, T_r)$, où chaque matrice $T_i$ est somme d'une matrice scalaire $D_i$ et d'une matrice triangulaire supérieure stricte $N_i$.

En prenant $D = \text{Diag}(D_1, \ldots, D_r)$ et $N = \text{Diag}(N_1, \ldots, N_r)$, on obtient $A = D + N$, avec D diagonale et N triangulaire supérieure stricte, donc nilpotente.

De plus, pour tout $i \in [1, r]$, on a $D_i N_i = N_i D_i$ puisque $D_i$ est scalaire. Donc, par produit de matrices diagonales par blocs, cela donne $DN = ND$.

En notant $d$ (respectivement $n$ ) l'endomorphisme de $E$ dont la matrice dans $\mathcal{B}$ est $D$ (respectivement $N$ ), on obtient $u = d + n$, avec $d$ diagonalisable, $n$ nilpotent commutant avec $d$. L'exercice 3.35 montre l'unicité d'un tel couple $(d, n)$. Cette décomposition $u = d + n$ s'appelle la décomposition de Dunford de $u$.

<!-- p. 32 -->
## Démonstrations

Proposition 1 Soit u et v deux endomorphismes qui commutent.

## L28 p. 34, lignes 495-555
Cela donne, en particulier, $\chi_{u}(u)(x)=\chi_{u}(u_{x})(x)=0$. Comme x est quelconque non nul, on obtient bien $\chi_{u}(u)=0$ (on a $\chi_{u}(u)(0)=0$ par linéarité).

1. valable sans supposer que $\mathbb{K}$ est un sous-corps de $\mathbb{C}$

<!-- p. 35 -->
### Chapitre 3. Réduction des endomorphismes

### Théorème 39

Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.

Pour la réciproque, procédons par récurrence, à l'aide du point méthode de la page 116. Posons, pour $n \in \mathbb{N}^{*}$ :

$H_{n}$ : « Tout endomorphisme d'un IK-espace vectoriel de dimension n annulé par un polynôme scindé est trigonalisable. »

$H_{n}^{\prime}$ : « Toute matrice de $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ annulée par un polynôme scindé est trigonalisable. »

Initialisation : $H_{1}$ est immédiat.

Hérédité : Soit $n \geqslant 1$ ; supposons $H_{n}^{\prime}$.

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n+1$, $\Pi$ un polynôme scindé et $u \in \mathcal{L}(E)$ tel que $\Pi(u) = 0$.

Le polynôme minimal de $u$ divise $\Pi$, donc est scindé. D'autre part, il est non constant puisque $\dim E \geqslant 1$. Il admet donc au moins une racine $\lambda$, qui est une valeur propre de $u$ d'après la proposition 13 de la page 100.

Prenons un vecteur propre associé et complétons-le en une base B de E de sorte que :

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \qquad \text { avec } \qquad L \in \mathcal {M}_{1, n} (\mathbb {K}) \quad \text { et } \quad A \in \mathcal {M}_{n} (\mathbb {K}).
$$

On a alors :

$$
0 = \Pi \bigl (\operatorname{Mat}_{\mathcal {B}} (u) \bigr) = \left( \begin{array}{cc} \Pi (\lambda) & * \\ 0 & \Pi (A) \end{array} \right) \qquad \text {donc} \qquad \Pi (A) = 0.
$$

La matrice A est ainsi annulée par le polynôme scindé $\Pi$, donc d'après $H_{n}^{\prime}$, il existe une matrice $P \in \mathcal{GL}_{n}(\mathbb{IK})$ tel que $P^{-1}AP$ soit triangulaire supérieure.

Notons $Q = \left( \begin{array}{cc}1 & 0\\ 0 & P \end{array} \right)$. Il s'agit d'une matrice inversible de $\mathcal{M}_{n + 1}(\mathbb{IK})$ dont l'inverse est $Q^{-1} = \left( \begin{array}{cc}1 & 0\\ 0 & P^{-1} \end{array} \right)$ (il suffit de vérifier que le produit vaut $I_{n + 1}$ ).

Un produit par blocs donne alors :

$$
\begin{array}{c} Q^{-1} \mathrm{Mat}_{\mathcal {B}} (u) Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right) \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) \\ = \left( \begin{array}{cc} \lambda & L \\ 0 & P^{-1} A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) = \left( \begin{array}{cc} \lambda & L P \\ 0 & P^{-1} A P \end{array} \right). \end{array}
$$

Ainsi $Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q$, qui est la matrice de u dans une certaine base de E, est triangulaire supérieure, ce qui permet de conclure que u est trigonalisable. Cela prouve $H_{n+1}$. ☐

Proposition 44 Soit $\lambda \in \mathrm{Sp}(u)$. Notons $u_{\lambda}$ l'endomorphisme induit par $u$ sur $F_{\lambda}$. L'endomorphisme $u_{\lambda} - \lambda \operatorname{Id}_{F_{\lambda}}$ étant nilpotent, son polynôme caractéristique est $X^{\dim F_{\lambda}}$, donc celui de $u_{\lambda}$ est $(X - \lambda)^{\dim F_{\lambda}}$.

En utilisant la décomposition $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} F_{\lambda}$ comme somme directe de sous-espaces vectoriels

stables, on a :

$$
\chi_{u} = \prod_{\lambda \in \operatorname{Sp} (u)} \chi_{u_{\lambda}} = \prod_{\lambda \in \operatorname{Sp} (u)} (X - \lambda)^{\dim F_{\lambda}},
$$

ce qui donne le résultat.
