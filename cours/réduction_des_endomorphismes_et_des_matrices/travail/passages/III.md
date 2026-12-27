# Dossier de la partie III

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
  A. Définitions et lien avec les endomorphismes
    1. Valeurs propres, vecteurs propres, sous-espaces propres
    2. Lien entre matrice et endomorphisme
    3. Matrices semblables
  B. Recherche des éléments propres
    1. Inversibilité, rang et système
    2. Matrices particulières
    3. Exemples de calculs
  C. Spectre réel et spectre complexe
    1. Matrices réelles vues comme matrices complexes
    2. Conjugaison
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
| D6 | II, III | spectre | le spectre est l'ensemble des valeurs propres ; en dimension infinie, une remarque signale l'autre sens |
| C3 | III | R104 | E_λ(A) est le noyau de A-λI, vecteur nul compris |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L15:l144-289 | E est de dimension finie non nulle, K est R ou C |
| L18:l616-1010 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |
| L26:l112-224 | E est de dimension finie n |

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

## Erreurs des sources déjà repérées

ERREUR | R353 | - | L25 p.16 | u(e_i)=a e_i+b e_(2p-i) | u(e_i)=a e_i+b e_(2p+1-i) | pour i=1 la dernière colonne est la colonne 2p, et e_(2p-i) redonnerait e_p pour i=p

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R102 | Valeur propre d'une matrice | définition | L15:l96-100,L18:l527-531,L20:l105-109,L21:l34-46,L23:l54-62,L24:l245-263,L26:l51-57,L28:l218-236 | III.A.1 | mixte |
| R103 | Vecteur propre d'une matrice | définition | L15:l96-100,L18:l547-549,L20:l105-109,L21:l34-46,L23:l109-117,L24:l245-263,L26:l51-57,L28:l218-236 | III.A.1 | mixte |
| R104 | Sous-espace propre d'une matrice | définition | L15:l96-100,L18:l551-557,L20:l111-113,L23:l119-121,L24:l245-263,L26:l75-77,L28:l218-236 | III.A.1 | contradiction C3 |
| R105 | Spectre d'une matrice | définition | L15:l104,L18:l533,L20:l111-113,L24:l245-263,L25:l260-261,L26:l51-57,L28:l218-236 | III.A.1 | mixte |
| R106 | λ^k valeur propre de A^k | propriété | L26:l73 | III.A.1 | garder L26, à compléter : preuve par récurrence |
| R107 | Matrice et endomorphisme associés | remarque | L26:l79-95 | III.A.2 | garder L26 |
| R108 | Éléments propres de A et endomorphisme canoniquement associé | propriété | L18:l535-545,L20:l119,L22:l38,L24:l245-263,L25:l260-261,L28:l218-236 | III.A.2 | mixte |
| R109 | Vecteur propre de u et vecteur propre de sa matrice | propriété | L18:l604-612,L19:l60,L23:l123-125,L24:l322-332,L26:l97,L28:l295-305 | III.A.2 | mixte |
| R110 | Quatre formulations de valeur propre d'une matrice | propriété | L18:l561-571,L23:l74 | III.A.2 | garder L18, polynôme caractéristique énoncé ici et prouvé en R153 |
| R111 | Transposition des propriétés aux matrices | remarque | L18:l559 | III.A.2 | garder L18 |
| R112 | Matrices semblables : spectre et dimensions | théorème + preuve | L15:l140,L15:l142,L24:l334-338,L28:l307-311 | III.A.3 | mixte |
| R113 | Sous-espaces propres de deux matrices semblables | remarque | L24:l340-344,L28:l313-317 | III.A.3 | mixte |
| R114 | Valeur propre : inversibilité, rang, déterminant | propriété + preuve | L15:l102,L21:l247-261,L21:l263-265,L23:l64,L24:l265-269,L26:l59-69,L28:l238-242 | III.B.1 | mixte |
| R115 | Dimension d'un sous-espace propre par le rang | propriété | L20:l119-123,L24:l265-269,L26:l151-159,L28:l238-242 | III.B.1 | mixte |
| R116 | 0 valeur propre et inversibilité | corollaire | L19:l233,L20:l134-138,L26:l71 | III.B.1 | mixte |
| R117 | Trouver les éléments propres d'une matrice | méthode | L24:l277,L24:l280,L28:l250,L28:l253,L25:l593-599 | III.B.1 | garder L24, sans parler de polynôme annulateur |
| R118 | Valeurs propres d'une matrice diagonale | exemple | L21:l132-157 | III.B.2 | garder L21, à compléter : il n'y en a pas d'autres, par inversibilité de A-λI |
| R119 | Valeurs propres d'une matrice triangulaire | propriété | L20:l142,L24:l284,L28:l257 | III.B.2 | mixte |
| R120 | Somme constante des coefficients de chaque ligne | propriété | L18:l829-851,L20:l140 | III.B.2 | garder L18, préciser qu'il s'agit de la somme des colonnes, donc des coefficients de chaque ligne |
| R121 | Somme constante des coefficients de chaque colonne | propriété | L19:l238-240 | III.B.2 | garder L19, à compléter : corrigé par la transposée, qui a le même spectre |
| R122 | Éléments propres de la transposée d'une matrice compagnon | exemple | L24:l285-307,L28:l258-280 | III.B.2 | mixte |
| R123 | Sous-espaces propres de dimension 1 par le rang | remarque | L24:l309-315,L28:l282-288 | III.B.2 | mixte |
| R124 | Matrice 3x3 : vecteurs propres, valeurs propres, χ | exemple | L21:l49-91,L21:l322-340 | III.B.3 | garder L21 |
| R125 | Nombre d'or valeur propre | exemple | L21:l93-105,L21:l342-358 | III.B.3 | garder L21 |
| R126 | Éléments propres d'une matrice 3x3 par système | exemple | L15:l110-112,L15:l114-138 | III.B.3 | garder L15 |
| R127 | Axe d'une rotation de l'espace | exemple | L21:l108-116 | III.B.3 | garder L21 |
| R128 | Spectre réel et spectre complexe | définition | L24:l346-352,L28:l319-325 | III.C.1 | mixte |
| R129 | Spectre et corps de base | propriété | L19:l280,L24:l379-383,L24:l405-409,L25:l281-285,L28:l352-356,L28:l378-382 | III.C.1 | mixte |
| R130 | Dimensions réelle et complexe d'un sous-espace propre | remarque | L24:l385-391,L28:l358-364 | III.C.1 | mixte |
| R131 | Rotation d'angle droit : aucun spectre réel | exemple | L15:l167,L15:l169,L19:l276-278,L24:l393-397,L28:l366-370 | III.C.1 | garder la version par le déterminant ou le calcul direct, sans polynôme annulateur |
| R132 | Nombre j valeur propre d'une matrice réelle | exemple | L21:l118-130,L21:l361-377 | III.C.1 | garder L21 |
| R133 | Éléments propres conjugués d'une matrice réelle | proposition + preuve | L24:l354-358,L24:l360-374,L26:l108-110,L28:l327-331,L28:l333-347 | III.C.2 | mixte |
| R134 | Spectre de la matrice conjuguée | remarque | L24:l401-403,L28:l374-376 | III.C.2 | mixte |
| R352 | Sous-espaces stables pour simplifier la recherche des éléments propres | méthode | L25:l601 | III.B.1 | garder L25, renvoyer à l'exemple R353 |
| R353 | Matrice en croix de taille 2p | exemple | L25:l605-609 | III.B.3 | garder L25, lire e_(2p+1-i) au lieu de e_(2p-i), à compléter : supposer b non nul (si b=0, A=aI), trouver a-b par le calcul direct sur e_i-e_(2p+1-i), et pas d'autre valeur propre car les 2p vecteurs propres forment une base |

# Extraits des sources

## L15 p. 8, lignes 88-150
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
\operatorname{Ker} \left(A - \lambda I_{3}\right) = \operatorname{Ker} \left( \begin{array}{ccc} - (\lambda + 1) & 3 & 3 \\ 3 & - (\lambda + 1) & -3 \\ -3 & 3 & 5 - \lambda \end{array} \right) = \operatorname{Ker} \left( \begin{array}{ccc} - (\lambda + 1) & 3 & 3 \\ 2 - \lambda & 2 - \lambda & 0 \\ -3 & 3 & 5 - \lambda \end{array} \right) \quad L_{2} \gets L_{1} + L_{2}.
$$

Pour $\lambda = 2$, la deuxième équation sous-jacente disparaît :

$$
\operatorname{Ker} (A - 2 I_{3}) = \operatorname{Ker} \left( \begin{array}{ccc} - 3 & 3 & 3 \\ -3 & 3 & 3 \end{array} \right) = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x = y + z \right\} = \left\{(y + z, y, z) \mid y, z \in \mathbb {R} \right\} = \operatorname{Vect} \bigl ((1, 1, 0), (1, 0, 1) \bigr).
$$

Poursuivons nos calculs dans le cas où $\lambda\neq2$ :

$$
\operatorname{Ker} (A - \lambda I_{3}) = \operatorname{Ker} \left( \begin{array}{ccc} - (\lambda + 1) & 3 & 3 \\ 1 & 1 & 0 \\ -3 & 3 & 5 - \lambda \end{array} \right) = \operatorname{Ker} \left( \begin{array}{ccc} - (\lambda + 4) & 0 & 3 \\ 1 & 1 & 0 \\ -6 & 0 & 5 - \lambda \end{array} \right) \begin{array}{l} L_{1} \gets L_{1} - 3 L_{2} \\ L_{3} \gets L_{3} - 3 L_{2} \end{array} \quad = \operatorname{Ker} \left( \begin{array}{ccc} - (\lambda + 4) & 0 & 3 \\ 1 & 1 & 0 \\ (2 - \lambda) (\lambda + 1) & 0 & 0 \end{array} \right) \quad L_{3} \gets 3 L_{3} - (5 - \lambda) L_{1}.
$$

Pour $\lambda = -1$, la troisième équation sous-jacente disparaît :

$$
\operatorname{Ker} \bigl (A + I_{3} \bigr) = \operatorname{Ker} \left( \begin{array}{ccc} - 3 & 0 & 3 \\ 1 & 1 & 0 \end{array} \right) = \Bigl \{(x, y, z) \in \mathbb {R}^{3} \mid \quad y = -x \quad \text {et} \quad z = x \Bigr \} = \operatorname{Vect} \bigl ((1,-1, 1) \bigr).
$$

Enfin, si $\lambda$ ne vaut ni 2 ni $-1$, alors $\operatorname{Ker}(A - \lambda I_3) = \operatorname{Ker}\left( \begin{array}{ccc} - (\lambda + 4) & 0 & 3 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{array} \right) = \{(0, 0, 0)\}$ car la matrice obtenue est invertible.

Théorème (Éléments propres et similitude) Soient $A, B \in \mathcal{M}_{n}(\mathbb{K})$. Si $A$ et $B$ sont semblables, alors $\mathrm{sp}(A) = \mathrm{sp}(B)$ et $\dim E_{\lambda}(A) = \dim E_{\lambda}(B)$ pour tout $\lambda \in \mathbb{K}$.

Démonstration Par hypothèse, $B = P^{-1}AP$ pour une certaine matrice $P \in \mathrm{GL}_n(\mathbb{K})$, donc pour tous $\lambda \in \mathbb{K}$ et $X \in \mathbb{K}^n$ : $X \in E_{\lambda}(B) \iff BX = \lambda X \iff APX = \lambda PX \iff PX \in E_{\lambda}(A)$, donc l'application $X \longmapsto PX$ est un isomorphisme de $E_{\lambda}(B)$ sur $E_{\lambda}(A)$. En particulier, $\dim E_{\lambda}(A) = \dim E_{\lambda}(B)$ et $\lambda \in \mathrm{sp}(A)$ si et seulement si $\lambda \in \mathrm{sp}(B)$.

Théorème (Valeurs propres et polynômes annulateurs) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$.

(i) Pour tous $\lambda \in \mathbb{K}$, $x \in E_{\lambda}(u)$ et $P \in \mathbb{K}[X]$ : $P(u)(x) = P(\lambda)x$.

(ii) Toute valeur propre de u est racine de tout polynôme annulateur de u.

On dispose bien sûr d'un résultat analogue sur les matrices carrées.

## L15 p. 10, lignes 159-177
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

## L18 p. 12, lignes 519-579
$\Leftrightarrow \exists x \in E, x \neq 0, \lambda id_{E} - u(x) = 0_{E}$.

$\Leftrightarrow \{x \in E / u(x) = \lambda x\} \neq \{0_{E}\}$.

$\Leftrightarrow \text{Ker}(\lambda id_{E} - u) \neq \{0_{E}\}$.

$\Leftrightarrow \lambda id_{E} - u \text{ non injective.}$ $\Leftrightarrow \lambda id_{E} - u \text{ non bijective. (en dimension finie)}$ $\Leftrightarrow \det(\lambda id_{E} - u) = 0.$ $\Leftrightarrow \widetilde{\chi_{u}}(\lambda) = 0.$ $\Leftrightarrow \lambda \text{ racine de } \chi_{u}.$

### 1. 5. Éléments propres d'une matrice

Soit $A \in \mathcal{M}_n(\boldsymbol{K})$ et $\lambda \in \boldsymbol{K}$.

- On dit que $\lambda$ est une valeur propre de $A$ s'il existe une matrice $X \in \mathcal{M}_{n,1}(\boldsymbol{K})$ non nulle telle que: $AX = \lambda X$.

- L'ensemble des valeurs propres de la matrice $A$ est appelé spectre de $A$ et noté $\mathrm{Sp}(A)$.

Remarque : Les valeurs propres de $A$ sont les valeurs propres de l'endomorphisme de $\boldsymbol{K}^{n}$ canoniquement associé à $A$. Soit $A \in \mathcal{M}_{n}(\boldsymbol{K})$. Soit $u$ l'endomorphisme canoniquement associé à $A$.

Ainsi, $u : K^n\to K^n : t\mapsto u(t)$ avec… On a donc $AX=\lambda X\Leftrightarrow u(t)=\lambda t$.

$$
X = \operatorname{Mat}_{\mathfrak {B} 0} (t), A X = \operatorname{Mat}_{\mathfrak {B} 0} (u (t))
$$

$$
A X = \lambda X \Leftrightarrow u (t) = \lambda t.
$$

Définition : Vecteur propre d'une matrice

Soit $A \in \mathcal{M}_n(\boldsymbol{K})$. Soit $X \in \mathcal{M}_{n,1}(\boldsymbol{K})$ avec $X \neq 0$. La matrice $X$ est un vecteur propre de $A$ s'il existe un scalaire $\lambda$ de $\boldsymbol{K}$ tel que: $AX = \lambda X$.

Définition : Sous-espace vectoriel propre d'une matrice

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$. Soit  $\lambda \in K$.

L'ensemble des vecteurs propres de la matrice A, associés à la valeur propre  $\lambda$, est appelé sous-espace vectoriel propre de A et noté parfois  $E_{\lambda}(A)$.

Autrement dit,  $E_{\lambda}(A) = \{X \in \mathcal{M}_{n,1}(\mathbf{K}) / AX = \lambda X\} = \text{Ker}(\lambda I_n - A) = \text{Ker}(A - \lambda I_n)$.

Toutes les propriétés énoncées sur les éléments propres d'un endomorphisme en dimension finie se transposent aux éléments propres des matrices carrées.

Propriété

Soit $\lambda \in K$ et $A \in \mathcal{M}_n(K)$. Les propositions suivantes sont équivalentes :

(i) $\lambda$ est une valeur propre de $A$.

(ii) $\lambda$ est une racine du polynôme caractéristique de $A$.

(iii) $\lambda$ est une valeur propre de $u$, l'endomorphisme de $K^n$ canoniquement associé à $A$.

(iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $K$-espace vectoriel de dimension fini $n$ dont la matrice dans une base est $A$.

Propriété

Deux matrices semblables ont le même polynôme caractéristique.

### Démonstration

Soit $A$ et $B$ deux matrices semblables de $\mathcal{M}_{n}(\boldsymbol{K})$.

## L18 p. 13, lignes 596-620
Alors le polynôme caractéristique de A est égal au polynôme caractéristique de sa transposée  $A^{T}$.

```txt
Conséquence immédiate
Une matrice et sa transposée ont le même spectre.
```

Propriete

Soit E un K-espace vectoriel de dimension finie n, B une base de E et u un endomorphisme de E. On note  $A = \text{Mat}_{\mathfrak{B}}(u)$.

Les propositions suivantes sont équivalentes :

(i) x est un vecteur propre de u.

(ii)  $X = \text{Mat}_{\mathfrak{B}}(x)$  est un vecteur propre de A.

### 2. Diagonalisation

### 2.1. Endomorphisme diagonalisable

Définition : Endomorphisme diagonalisable

Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ de dimension finie $n$ ($n \in \mathbb{N}^*$). On dit que $u$ est diagonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

## L18 p. 15, lignes 821-859
Donc $AP = (AC_{1}\dots AC_{n})$ et $PD = (\lambda_{1}C_{1}\dots \lambda_{n}C_{n})$.

Donc, en identifiant les colonnes, on obtient : $\forall j\in[[1;n]],AC_{j}=\lambda_{j}C_{j}$.

On voit alors que les colonnes de P sont des vecteurs propres de la matrice A.

<!-- p. 16 -->
Astuce classique : Quand on est en présence d'une matrice que l'on cherche à diagonaliser, on calcule la somme des colonnes. Si on trouve un vecteur colonne du type $\lambda \times \begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}$, alors on peut conclure que $\lambda$ est valeur propre pour le

(de) vecteur propre

$$
\left( \begin{array}{c} 1 \\ \vdots \\ 1 \end{array} \right).
$$

Explication : En notant

$$
A = (C_{1} \quad C_{2} \quad \ldots \quad C_{n}) \text { et } X = \left( \begin{array}{c} 1 \\ \vdots \\ 1 \end{array} \right), \text { on a } A X = A \times \left( \begin{array}{c} 1 \\ \vdots \\ 1 \end{array} \right) = C_{1} + C_{2} + \ldots + C_{n}.
$$

$$
\lambda \times \left( \begin{array}{c} 1 \\ \vdots \\ 1 \end{array} \right) = \lambda X,
$$

Et si on obtient $\lambda\times(\vdots)=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé :

$$
A X = \lambda X \text { avec } X \neq 0.
$$

Exemple 2.2.1.: Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A = \begin{pmatrix} 1 & 0 & 3 \\ -1 & 4 & 1 \\ 2 & 0 & 2 \end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

Théorème : Caractérisations

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$. Les propositions suivantes sont équivalentes :

## L19 p. 2, lignes 52-68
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

## L19 p. 4, lignes 225-248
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

## L19 p. 5, lignes 268-288
Quel est le nombre de racines de $\chi_{u}$ donc de valeurs propres de $u$ ?

Proposition 6.13

- Si $E$ est un $\mathbb{C}$ -e.v. de dimension $n$ alors $u \in \mathcal{L}(E)$ admet exactement $n$ valeurs propres, comptées avec leur ordre de multiplicité.

- Lorsque $E$ est un $\mathbb{R}$ -e.v. de dimension $n$, $u \in \mathcal{L}(E)$ en admet au plus $n$.

### Exemple

Soit $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$. $\chi_A = \left| \begin{array}{cc} X & -1 \\ 1 & X \end{array} \right| = X^2 + 1$. Dès lors, $\mathrm{Sp}_{\mathbb{C}}(A) = \{\pm i\}$ et $\mathrm{Sp}_{\mathbb{R}}(A) = \emptyset$.

Plus généralement, pour deux corps $\mathbb{K}$ et $\mathbb{K}'$ tels que $\mathbb{K} \subset \mathbb{K}'$, $\mathrm{Sp}_{\mathbb{K}}(u) \subset \mathrm{Sp}_{\mathbb{K}'}(u)$.

Définition 6.14 : Ordre de multiplicité

On appelle ordre de multiplicité de la valeur propre $\lambda$ de u, l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de u.

Rappelons que $\alpha$ est une racine de $P \in \mathbb{K}[X]$ d'ordre de multiplicité $p$ si et seulement si une des deux propriétés équivalentes suivantes est vérifiée :

(i) Il existe $Q \in \mathbb{K}[X]$ tel que $P = (X - \alpha)^p Q$

## L20 p. 3, lignes 97-150
Si $\mathbb{K} = \mathbb{R}$, $f$ possède $m \leq n = \dim(E)$ valeurs propres (réelles) comptées avec multiplicité.

Propriété 1. (de la multiplicité d'une valeur propre)

Si $\lambda \in Sp(f)$ est de multiplicité $m_{\lambda}$ alors on $a: 1 \leq \dim(E_{\lambda}(f)) \leq m_{\lambda}$.

En particulier, si $\lambda$ est une valeur propre simple de $f$ alors on $a: \dim(E_{\lambda}(f)) = 1$.

Définition 3. (éléments propres d'une matrice carrée) Soit $A \in \mathcal{M}_n(\mathbb{K})$.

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

## L21 p. 1, lignes 26-165
$$
k: \binom{x}{y} \mapsto \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right) \binom{x}{y} = \binom{2 x}{3 y}
$$

L'application k n'est plus une homothétie. Cependant l'axe (Ox) est globalement invariant par k ; de même, l'axe (Oy) est globalement invariant. On retient qu'un vecteur du type $\binom{x}{0}$ est envoyé sur son double $2\binom{x}{0}$, alors qu'un vecteur du type $\binom{0}{y}$ est envoyé sur son triple $3\binom{0}{y}$.

Pour une matrice quelconque, il s'agit de voir comment on se ramène à ces situations géométriques simples. C'est ce qui nous amène à la notion de vecteurs propres et valeurs propres.

### 1.2. Définitions

Définition 1.

Soit $A\in M_{n}(\mathbb{K})$

- $\lambda$ est dite valeur propre de la matrice $A$ s'il existe un vecteur non nul $X \in \mathbb{K}^n$ tel que

$$
\boxed {A X = \lambda X.}
$$

- Le vecteur $X$ est alors appelé vecteur propre de $A$ associé à la valeur propre $\lambda$.

<!-- p. 2 -->
### 1.3. Exemples

Exemple 1.

Soit $A \in M_3(\mathbb{R})$ la matrice

$$
A = \left( \begin{array}{ccc} 1 & 3 & 3 \\ -2 & 11 & -2 \\ 8 & -7 & 6 \end{array} \right).
$$

- Vérifions que $X_{1} = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ est vecteur propre de $A$.

En effet,

$$
A X_{1} = \left( \begin{array}{ccc} 1 & 3 & 3 \\ -2 & 11 & -2 \\ 8 & -7 & 6 \end{array} \right) \left( \begin{array}{c} - 1 \\ 0 \\ 1 \end{array} \right) = \left( \begin{array}{c} 2 \\ 0 \\ -2 \end{array} \right) = -2 \left( \begin{array}{c} - 1 \\ 0 \\ 1 \end{array} \right) = -2 X_{1}.
$$

Donc $X_{1}$ est un vecteur propre de A associé à la valeur propre $\lambda_{1} = -2$.

- Vérifions que $X_{2} = \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix}$ est vecteur propre de $A$.

On calcule $AX_{2}$ et on vérifie que :

$$
A X_{2} = 13 X_{2}
$$

Donc $X_{2}$ est un vecteur propre de A associé à la valeur propre $\lambda_{2}=13$.

- Vérifions que $\lambda_{3}=7$ est valeur propre de $A$.

Il s'agit donc de trouver un vecteur $X_{3}=\begin{pmatrix}x_{1}\\x_{2}\\x_{3}\end{pmatrix}$ tel que $AX_{3}=7X_{3}$.

$$
\begin{array}{r l} A X_{3} = 7 X_{3} & \Longleftrightarrow \left( \begin{array}{ccc} 1 & 3 & 3 \\ -2 & 11 & -2 \\ 8 & -7 & 6 \end{array} \right) \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right) = 7 \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right) \\ & \Longleftrightarrow \left( \begin{array}{c} x_{1} + 3 x_{2} + 3 x_{3} \\ -2 x_{1} + 11 x_{2} - 2 x_{3} \\ 8 x_{1} - 7 x_{2} + 6 x_{3} \end{array} \right) = \left( \begin{array}{c} 7 x_{1} \\ 7 x_{2} \\ 7 x_{3} \end{array} \right) \\ & \Longleftrightarrow \left\{ \begin{array}{l l l} - 6 x_{1} + 3 x_{2} + 3 x_{3} & = & 0 \\ -2 x_{1} + 4 x_{2} - 2 x_{3} & = & 0 \\ 8 x_{1} - 7 x_{2} - x_{3} & = & 0 \end{array} \right. \end{array}
$$

On résout ce système linéaire et on trouve comme ensemble de solutions : $\left\{\binom{t}{t} \mid t \in \mathbb{R}\right\}$. Autrement dit,

les solutions sont engendrées par le vecteur $X_{3}=\begin{pmatrix}1\\1\\1\end{pmatrix}$.

On vient de calculer que $AX_{3} = 7X_{3}$. Ainsi $X_{3}$ est un vecteur propre de A associé à la valeur propre $\lambda_{3} = 7$.

Exemple 2.

Soit

$$
A = \left( \begin{array}{cc} 0 & 1 \\ 1 & 1 \end{array} \right).
$$

Le réel $\alpha=\frac{1+\sqrt{5}}{2}$ est une valeur propre de A. En effet :

$$
A \binom{1}{\alpha} = \alpha \binom{1}{\alpha}
$$

<!-- p. 3 -->
Exemple 3.

Soit

$$
A_{\theta} = \left( \begin{array}{ccc} \cos \theta & -\sin \theta & 0 \\ \sin \theta & \cos \theta & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

la matrice de la rotation de l'espace d'angle $\theta$ et d'axe ( $Oz$ ). Soit $X_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$. Alors $A_\theta X_3 = X_3$. Donc $X_3$ est un vecteur propre de $A_\theta$ et la valeur propre associée est 1.

Exemple 4.

Soit

$$
A = \left( \begin{array}{cc} 0 & 1 \\ -1 & -1 \end{array} \right).
$$

Le complexe $j = -\frac{1}{2} + i \frac{\sqrt{3}}{2} = e^{i \frac{2\pi}{3}}$ est une valeur propre de A. En effet :

$$
A {\binom {1} {j}} = j {\binom {1} {j}}
$$

### 1.4. Cas d'une matrice diagonale

Le cas idéal est celui d'une matrice diagonale. Il est en effet très facile de lui trouver des valeurs propres et des vecteurs propres. C'est le but de la « diagonalisation » de se ramener à ce cas!

Exemple 5 (Cas d'une matrice diagonale).

Soit A la matrice diagonale

$$
A = \left( \begin{array}{ccccc} \lambda_{1} & 0 & \dots & \dots & 0 \\ 0 & \lambda_{2} & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \dots & 0 & \lambda_{n - 1} & 0 \\ 0 & \dots & \dots & 0 & \lambda_{n} \end{array} \right).
$$

Alors les scalaires $\lambda_{1},\ldots,\lambda_{n}$ sont des valeurs propres de $A$, admettant respectivement comme vecteurs propres associés :

$$
X_{1} = \left( \begin{array}{c} 1 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad \dots \qquad X_{n} = \left( \begin{array}{c} 0 \\ \vdots \\ 0 \\ 1 \end{array} \right).
$$

La preuve est immédiate. Le vecteur $X_{i}=\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}$ (où toutes les coordonnées sont nulles, sauf 1 en position i)
vérifie en effet

$$
A X_{i} = \left( \begin{array}{ccccc} \lambda_{1} & 0 & \dots & \dots & 0 \\ 0 & \lambda_{2} & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \dots & 0 & \lambda_{n - 1} & 0 \\ 0 & \dots & \dots & 0 & \lambda_{n} \end{array} \right) \left( \begin{array}{c} \vdots \\ 0 \\ 1 \\ 0 \\ \vdots \end{array} \right) = \left( \begin{array}{c} \vdots \\ 0 \\ \lambda_{i} \\ 0 \\ \vdots \end{array} \right) = \lambda_{i} X_{i}.
$$

Conclusion : les éléments diagonaux sont des valeurs propres de A! On verra plus loin dans ce chapitre qu'il n'y a pas d'autres valeurs propres.

<!-- p. 4 -->
### 1.5. Les vecteurs propres forment une famille libre

### Théorème 1.

Soit $A \in M_{n}(\mathbb{K})$. Soient $\lambda_{1}, \lambda_{2}, \ldots, \lambda_{r}$ des valeurs propres distinctes de $A$, et soit $X_{i}$ un vecteur propre associé à $\lambda_{i}$ (pour $1 \leqslant i \leqslant r$ ). Alors les vecteurs $X_{1}, X_{2}, \ldots, X_{r}$ sont linéairement indépendants.

## L21 p. 4, lignes 239-273
5. Soit $A = \begin{pmatrix} 5 & -7 & 7 \\ 0 & 5 & 0 \\ 0 & 7 & -2 \end{pmatrix}$. Montrer que les vecteurs $X_{1} = \begin{pmatrix} 3 \\ -1 \\ -1 \end{pmatrix}$, $X_{2} = \begin{pmatrix} 0 \\ 2 \\ 2 \end{pmatrix}$, $X_{3} = \begin{pmatrix} 5 \\ 1 \\ 1 \end{pmatrix}$ sont vecteurs propres de A. Montrer que $\{X_{1}, X_{2}, X_{3}\}$ ne forme pas une famille libre. Est-ce que cela contredit un résultat du

<!-- p. 5 -->

cours?

### 2. Polynôme caractéristique

Comment trouver les valeurs propres d'une matrice parmi tous les éléments de K?

### 2.1. Caractérisation des valeurs propres

Voici le résultat fondamental pour déterminer les valeurs propres.

Proposition 1.

Soient $A \in M_n(\mathbb{K})$ et $\lambda \in \mathbb{K}$. Alors :

λ est une valeur propre de A $\Longleftrightarrow$ $\det(A-\lambda I_{n})=0$.

Rappel : $I_{n}$ est la matrice identité de taille $n \times n$ ; quel que soit le vecteur $X \in K^{n}$, $I_{n} \cdot X = X$.

Démonstration.

$\lambda$ est une valeur propre de $A$ $\iff \exists X\in \mathbb{K}^n\setminus \{0\}$ $AX = \lambda X$ $\iff \exists X\in \mathbb{K}^n\setminus \{0\}$ $(A - \lambda I_n)X = 0$ $\iff \operatorname {Ker}(A - \lambda I_n)\neq \{0\}$ $\iff A - \lambda I_{n}$ n'est pas injective $\iff A - \lambda I_{n}$ n'est pas invertible $\iff \det (A - \lambda I_n) = 0.$

### 2.2. Polynôme caractéristique

Nous transformons la caractérisation précédente en un outil pratique :

Définition 2.

Soit $A \in M_{n}(\mathbb{K})$. Le polynôme caractéristique de $A$ est

## L21 p. 6, lignes 314-385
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

Alors

$$
\begin{array}{l} \chi_{A} (X) = \det (A - X I_{3}) \\ \qquad = \det \left(\left( \begin{array}{ccc} 1 & 3 & 3 \\ -2 & 11 & -2 \\ 8 & -7 & 6 \end{array} \right) - X \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right)\right) \\ \qquad = \left| \begin{array}{ccc} 1 - X & 3 & 3 \\ -2 & 1 1 - X & -2 \\ 8 & -7 & 6 - X \end{array} \right| \\ \qquad = \dots \\ \qquad = -X^{3} + 18 X^{2} - 51 X - 182 \\ \qquad = - (X + 2) (X - 7) (X - 1 3). \end{array}
$$

Donc les valeurs propres sont :

$$
- 2, 7 \text { et } 1 3.
$$

Exemple 7.

$$
A = \left( \begin{array}{cc} 0 & 1 \\ 1 & 1 \end{array} \right)
$$

Alors

$$
\chi_{A} (X) = \left| \begin{array}{cc} 0 - X & 1 \\ 1 & 1 - X \end{array} \right| = X^{2} - X - 1 = \left(X - \frac {1 - \sqrt {5}}{2}\right) \left(X - \frac {1 + \sqrt {5}}{2}\right)
$$

donc les valeurs propres sont :

$$
\frac {1 - \sqrt {5}}{2} \quad \text { et } \quad \frac {1 + \sqrt {5}}{2}.
$$

<!-- p. 7 -->
Exemple 8.

$$
A = \left( \begin{array}{cc} 0 & 1 \\ -1 & -1 \end{array} \right)
$$

Alors :

$$
\chi_{A} (X) = \left| \begin{array}{cc} 0 - X & 1 \\ -1 & -1 - X \end{array} \right| = X^{2} + X + 1 = (X - j) (X - \bar {j})
$$

où $j = -\frac{1}{2} + i \frac{\sqrt{3}}{2}$. Bilan :

- sur $\mathbb{K} = \mathbb{R}$, la matrice $A$ n'a aucune valeur propre,

- sur $\mathbb{K} = \mathbb{C}$, la matrice $A$ a deux valeurs propres : $j$ et $\bar{j}$.

Exemple 9.

$$
A = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)
$$

Alors :

## L22 p. 1, lignes 30-46
$$

- Le vecteur $\nu$ est alors appelé vecteur propre de $f$, associé à la valeur propre $\lambda$.

- Le spectre de $f$ est l'ensemble des valeurs propres de $f$. Notation: $\mathrm{sp}(f)$ (ou $\mathrm{sp}_{\mathbb{K}}(f)$ si on veut préciser le corps de base).

Si v est un vecteur propre alors, pour tout $\alpha \in K^{*}$, $\alpha v$ est aussi un vecteur propre.

Ces définitions sont bien sûr compatibles avec celles pour les matrices. Soit $A \in M_{n}(\mathbb{K})$. Soit $f: \mathbb{K}^{n} \to \mathbb{K}^{n}$ l'application linéaire définie par $f(v) = Av$ (où $v$ est considéré comme un vecteur colonne). Alors les valeurs propres (et les vecteurs propres) de $f$ sont celles de $A$.

<!-- p. 2 -->
### 1.2. Exemples

La principale source d'exemples provient des matrices et nous renvoyons encore une fois au chapitre « Valeurs propres, vecteurs propres ».

Exemple 1.

## L23 p. 1, lignes 46-82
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

## L23 p. 3, lignes 101-133
[ E_{\lambda}(u) = \ker(u - \lambda \operatorname{id}_{E}) = \{x \in E, u(x) = \lambda x\} ]

Commentaire ▷ L'ensemble  $E_{\lambda}(u)$  est donc formé du vecteur nul 0E et de l'ensemble des vecteurs propres de u associés à la valeur propre λ. C'est un sous-espace vectoriel de E, et puisque un vecteur propre est non nul par définition, on a toujours :  $\dim(E_{\lambda}(u)) \geqslant 1$.

Théorème 3.6 — Soit u un endomorphisme d'un K-espace vectoriel E. Alors toute famille finie de vecteurs propres de u associés à des valeurs propres distinctes deux à deux est libre.

Corollaire 3.7 — Une somme finie de sous-espaces propres associés à des valeurs propres distinctes deux à deux est directe.

♦ Vecteurs propres d'une matrice

Soit  $A \in \mathcal{M}_{n}(\mathbb{K})$,  $n \geqslant 1$.

Définition : Une matrice colonne  $X \in \mathcal{M}_{n,1}(\mathbb{K})$  est un vecteur propre de A lorsque :

(i)  $X \neq 0$ ;

(ii) il existe λ ∈ K tel que AX = λX. Ce scalaire λ (nécessairement unique) est appelé la valeur propre associée à X ; X est un vecteur propre associé à la valeur propre λ.

Commentaires ▷ Si X est un vecteur propre de A associé à la valeur propre λ, alors X est un vecteur non nul appartenant à ker(A - λI_n). Ce noyau est appelé le sous-espace propre associé à λ, il est noté  $E_{\lambda}(A)$ :

[ E_{\lambda}(A) = \ker(A - \lambda I_n) = \{X \in \mathcal{M}_{n,1}(\mathbb{K}) \mid AX = \lambda X\} ]

▶ Soit E un K-espace vectoriel de dimension n, B une base de E, u un endomorphisme de E. On note  $A = \text{Mat}_{\mathcal{B}}(u)$  et on a :

x est un vecteur propre de u  $\Longleftrightarrow$ $X = \text{Mat}_{\mathcal{B}}(x)$  est un vecteur propre de A

- Réduction en dimension finie

Soit E un K-espace vectoriel de dimension finie égale à n et u un endomorphisme de E.

♦ Ordre de multiplicité d'une valeur propre

Définition : Soit λ une valeur propre de u. L'ordre de multiplicité de la valeur propre λ est l'entier noté  $m_{\lambda}(u)$  défini par :

## L24 p. 6, lignes 237-417
### Çorollaire 6

Le spectre d'un endomorphisme d'un espace vectoriel de dimension n a au plus n éléments.

Démonstration. D'après le corollaire 4 de la page précédente, à toute famille de p valeurs propres deux à deux distinctes on peut associer une famille libre de p vecteurs propres. □

### 4 Éléments propres d'une matrice carrée

Soit $A\in \mathcal{M}_n(\mathbb{K})$

### Définition 3

Les éléments propres de A sont les éléments propres de son endomorphisme canoniquement associé. Plus précisément :

- on dit que $\lambda \in \mathbb{K}$ est valeur propre de $A$ s'il existe $X \in \mathbb{K}^n$ non nul tel que $AX = \lambda X$ ;

- on dit que $X \in \mathbb{K}^n$ est un vecteur propre de $A$ associé à la valeur propre $\lambda \in \mathbb{K}$ si $X$ est non nul et vérifie $AX = \lambda X$ ;

- si $\lambda \in \mathbb{K}$ est valeur propre de $A$, le sous-espace propre de $A$ associé à la valeur propre $\lambda$ est :

$$
E_{\lambda} (A) = \operatorname{Ker} \left(A - \lambda I_{n}\right) = \left\{X \in \mathbb {K}^{n}: A X = \lambda X \right\};
$$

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

Ex. 8. Les valeurs propres d'une matrice triangulaire (supérieure ou inférieure) sont les éléments de sa diagonale. En effet, si A triangulaire a pour diagonale $(a_{1},\ldots,a_{n})$, pour tout $\lambda\in IK$, la matrice $A-\lambda I_{n}$ est triangulaire et a pour diagonale $(a_{1}-\lambda,\ldots,a_{n}-\lambda)$ et l'on sait qu'une matrice triangulaire est inversible si, et seulement si, ses coefficients diagonaux sont tous non nuls.
Ex. 9. Soit $(a_{0},\ldots,a_{n-1})\in\mathbb{K}^{n}$.

Déterminons les valeurs propres et les vecteurs propres de la transposée de la matrice compagnon du polynôme $P = X^{n} - a_{n-1}X^{n-1} - \cdots - a_{1}X - a_{0}$ (cf. remarque de la page 66):

$$
A = \left( \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ 0 & \dots & \dots & 0 & 1 \\ a_{0} & \dots & \dots & a_{n - 2} & a_{n - 1} \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}).
$$

Soit $\lambda \in \mathbb{IK}$. En posant $X = \left( \begin{array}{c}x_0\\ \vdots \\ x_{n - 1} \end{array} \right)$, le système $AX = \lambda X$ se traduit par :

$$
\forall i \in [ [ 0, n - 2 ] ] \quad x_{i + 1} = \lambda x_{i} \qquad \text { et } \qquad a_{0} x_{0} + \dots + a_{n - 1} x_{n - 1} = \lambda x_{n - 1}.
$$

On a donc $AX = \lambda X$ si, et seulement si :

$$
\forall i \in [ [ 0, n - 1 ] ] \quad x_{i} = \lambda^{i} x_{0} \qquad \text { et } \qquad x_{0} (\underbrace {a_{0} + a_{1} \lambda + \cdots + a_{n - 1} \lambda^{n - 1} - \lambda^{n}}_{= -P (\lambda)}) = 0.
$$

Il y a donc une solution $X$ non nulle si, et seulement si, $P(\lambda) = 0$. Ainsi, le scalaire $\lambda$ est valeur propre de $A$ si, et seulement s'il est racine de $P$, et dans ce cas le sous-espace propre

associé est la droite engendrée par le vecteur $\left(\begin{array}{c}1\\ \lambda\\ \vdots\\ \lambda^{n-1}\end{array}\right)$

Remarque On peut facilement voir sans calcul que les sous-espaces propres de $A$ sont de dimension 1. En effet, pour tout $\lambda \in \mathbb{K}$, la matrice $A - \lambda I_n$ est de la forme :

$$
A = \left( \begin{array}{ccccc} * & 1 & 0 & \dots & 0 \\ \vdots & * & \ddots & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 0 \\ \vdots & * & \dots & * & 1 \\ * & \dots & \dots & \dots & * \end{array} \right)
$$

et donc de rang au moins n - 1 puisque la matrice extraite indiquée ci-dessus est de rang n - 1 car triangulaire inférieure avec coefficients diagonaux tous non nuls.

<!-- p. 8 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 8

Soit $A$ une matrice représentant $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$.

On a alors $\operatorname{Sp}(A) = \operatorname{Sp}(u)$ et, pour tout $\lambda \in \operatorname{Sp}(u)$ :

$$
x = \sum_{i = 1}^{n} x_{i} e_{i} \in E_{\lambda} (u) \iff X = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \in E_{\lambda} (A).
$$

Démonstration. Si X est la matrice représentant un vecteur $x \in E$ dans la base B, on a l'équivalence $u(x) = \lambda x \iff AX = \lambda X$.

### Çorollaire 9

Deux matrices semblables ont le même spectre et les sous-espaces propres associés sont de même dimension.

Démonstration. Deux matrices semblables représentent le même endomorphisme.

Remarque Plus précisément, si $A = PBP^{-1}$, alors pour tout $\lambda \in \mathrm{Sp}(B)$ :

$$
E_{\lambda} (A) = \left\{P X \mid X \in E_{\lambda} (B) \right\}.
$$

Cas des matrices réelles considérées comme matrices complexes

Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ peut également être vue comme une matrice de $\mathcal{M}_n(\mathbb{C})$.

- On considère, dans le premier cas, les éléments propres réels et, dans le second, les éléments propres complexes de $A$.

- On distinguera donc le spectre réel de $A$, noté $\mathrm{Sp}_{\mathbb{R}}(A)$, de son spectre complexe $\mathrm{Sp}_{\mathbb{C}}(A)$.

Proposition 10

$$
\begin{array}{r l} & {\mathrm{Soit} A \mathrm{unematriceréelleet} \lambda \in \mathbb {C}. \mathrm{Ona:}} \\ & {\lambda \in \mathrm{Sp}_{\mathbb {C}} (A) \iff \overline {{\lambda}} \in \mathrm{Sp}_{\mathbb {C}} (A) \qquad \mathrm{et} \qquad \forall X \in \mathbb {C}^{n} \quad X \in E_{\lambda} (A) \iff \overline {{X}} \in E_{\overline {{\lambda}}} (A).} \end{array}
$$

Démonstration. Si $X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{n} \end{array} \right)\in \mathbb{C}^{n}$, on note bien entendu $\overline{X} = \left( \begin{array}{c}\overline{x}_{1}\\ \vdots \\ \overline{x}_{n} \end{array} \right)$.

En notant $a_{i,j}$ les coefficients de la matrice $A$, l'égalité $AX = \lambda X$ se traduit par :

$$
\forall i \in [ 1, n ] \quad \sum_{j = 1}^{n} a_{i, j} x_{j} = \lambda x_{i}.
$$

Par conjugaison de ces relations, en tenant compte du fait que les $a_{i,j}$ sont réels, on obtient :

$$
A X = \lambda X \iff A \overline {{X}} = \overline {{\lambda}} \overline {{X}},
$$

ce qui donne les deux résultats.

<!-- p. 9 -->
Remarques Soit $A \in \mathcal{M}_n(\mathbb{R})$.

- On a l'égalité $\mathrm{Sp}_{\mathbb{R}}(A) = \mathrm{Sp}_{\mathbb{C}}(A) \cap \mathbb{R}$.

En effet, $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_{n}$ est non inversible, c'est-à-dire si, et seulement si, $\det(A - \lambda I_{n}) = 0$. Or, pour $\lambda \in \mathbb{R}$, le déterminant de $A - \lambda I_{n}$ est le même que l'on considère cette matrice comme réelle ou complexe.

- En distinguant les deux sous-espaces propres réel et complexe de $A$ :

$$
E_{\lambda}^{(\mathbb {R})} (A) = \left\{X \in \mathbb {R}^{n}: A X = \lambda X \right\} \quad \text {et} \quad E_{\lambda}^{(\mathbb {C})} (A) = \left\{X \in \mathbb {C}^{n}: A X = \lambda X \right\},
$$

on a $\dim_{\mathbb{R}} E_{\lambda}^{(\mathbb{R})}(A) = \dim_{\mathbb{C}} E_{\lambda}^{(\mathbb{C})}(A)$ puisque chacune de ces deux dimensions est égale à $n - \mathrm{rg}(A - \lambda I_n)$ d'après le théorème du rang.

Ex. 10. Soit $A = \left( \begin{array}{cc}0 & -1\\ 1 & 0 \end{array} \right)\in \mathcal{M}_2(\mathbb{R})$

Pour $\lambda \in \mathbb{C}$, on a $\det(A - \lambda I_2) = \lambda^2 + 1$, donc la matrice $A - \lambda I_2$ est non inversible si, et seulement si, $\lambda = \pm i$.

On a donc $\operatorname{Sp}_{\mathbb{C}}(A) = \{i, -i\}$ et $\operatorname{Sp}_{\mathbb{R}}(A) = \varnothing$.

### Généralisations

- En adaptant la démonstration de la proposition 10 de la page précédente, on peut démontrer que si $A$ est une matrice complexe, alors $\mathrm{Sp}(\overline{A}) = \overline{\mathrm{Sp}A}$ et que, pour tout $\lambda \in \mathrm{Sp}(A)$, les éléments de $E_{\lambda}(A)$ et de $E_{\overline{\lambda}}(\overline{A})$ sont conjugués.

- Si $\mathbb{K}'$ est un sous-corps du corps $\mathbb{K}$ et $A\in \mathcal{M}_n(\mathbb{K}')$, alors :

$$
\operatorname{Sp}_{\mathbb {K}^{\prime}} (A) \subset \operatorname{Sp}_{\mathbb {K}} (A) \quad \text { et, plus précisément, } \quad \operatorname{Sp}_{\mathbb {K}^{\prime}} (A) = \operatorname{Sp}_{\mathbb {K}} (A) \cap \mathbb {K}^{\prime}.
$$

### 5 Utilisation d'un polynôme annulateur

Soit $u\in \mathcal{L}(E)$ et $A\in \mathcal{M}_n(\mathbb{K})$

### Proposition 11

Soit $P$ un polynôme à coefficients dans $\mathbb{K}$ et $\lambda\in\mathbb{K}$.

## L25 p. 9, lignes 252-269
$$
\boxed {P (A) = a_{p} A^{p} + a_{p - 1} A^{p - 1} + \dots + a_{1} A + a_{0} I_{n}}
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

## L25 p. 10, lignes 273-293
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

$$
M = P D P^{-1}
$$

Remarque : Si $M$ est diagonalisable, alors elle s'écrit sous la forme $M=PDP^{-1}$, où $D$ est diagonale avec les valeurs propres sur la diagonale et où $P$ est la matrice de passage de la base canonique vers une base de vecteurs propres de $M$. Il est important de noter que l'ordre choisi pour les vecteurs propres en tant que colonnes de $P$ détermine celui des valeurs propres associées sur la diagonale de $D$.

## L25 p. 21, lignes 585-617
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

$\forall i \in [1, p]$, $u(e_i) = ae_i + be_{2p-i}$ et $u(e_{2p-i}) = be_i + ae_{2p-i}$. Pour tout $i \in [1, p]$, le sous-espace vectoriel $F_i = \mathsf{Vect}(e_i, e_{2p-i})$ est stable par $u$. L'endomorphisme $u_i$ induit par $u$ sur $F_i$ est représenté dans la base $(e_i, e_{2p-i})$ par la matrice $A_i = \begin{pmatrix} a & b \\ b & a \end{pmatrix}$. $a + b$ est une valeur propre de $u_i$, un vecteur propre associé étant $e_i + e_{2p-i}$. En utilisant la trace de $A_i$, on constate que $a - b$ est l'autre valeur propre, un vecteur propre associé étant $e_i - e_{2p-i}$. Ce sont aussi des éléments propres de $u$ et on peut conclure: $a + b$ et $a - b$ sont les deux seules valeurs propres de $u$, $E_{a+b}(A) = \mathsf{Vect}((e_i + e_{2p-i})_{1 \leqslant i \leqslant p})$ et $E_{a-b}(A) = \mathsf{Vect}((e_i - e_{2p-i})_{1 \leqslant i \leqslant p})$.

- Comment montrer qu'un endomorphisme ou une matrice est diagonalisable

Méthode 4.8.— Il ressort du cours six conditions nécessaires et suffisantes (définition 4 et propositions 4.30, 4.31, 4.29, 4.32, 4.34) et une condition suffisante (proposition 4.33) qu'il faut, bien entendu, connaître par cœur. Ultérieurement (théorème 8.42), on verra que les matrices symétriques réelles sont diagonalisables dans une base orthonormée de vecteurs propres.

Mise en œuvre : de l'exercice 4.14 à l'exercice 4.20.

<!-- p. 17 -->

## L26 p. 1, lignes 43-118
\Longleftrightarrow \det (\lambda \mathrm{Id}_{E} - f) = 0.
$$

√ Si E est de dimension finie :

0 est une valeur propre de $f \Longleftrightarrow f$ n'est pas bijectif.

<!-- p. 2 -->
### Éléments propres d'une matrice

Pour une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$, on définit de la même manière que précédemment les valeurs propres et les vecteurs propres de $A$.

- $\lambda$ est une valeur propre de $A$ s'il existe un vecteur colonne non nul $X \in \mathcal{M}_{n,1}(\mathbf{K})$ tel que $AX = \lambda X$.

Un tel vecteur X est appelé vecteur propre de A. L'ensemble des valeurs propres de A est appelé spectre de A, il est noté $\mathrm{Sp}_{\mathbf{K}}(A)$ ou $\mathrm{Sp}(A)$ s'il n'y a pas d'ambiguïté.

- $\lambda$ est une valeur propre de A $\Longleftrightarrow$ rg(A - $\lambda$ I $_n$ ) < n

$\Longleftrightarrow (A - \lambda I_n)$ n'est pas invertible

$$
\Longleftrightarrow \det (A - \lambda \mathrm{I}_{n}) = 0
$$

$$
\Longleftrightarrow \det (\lambda I_{n} - A) = 0.
$$

√ 0 est une valeur propre de $A \Longleftrightarrow A$ n'est pas inversible.

√ Si λ est une valeur propre de A, pour tout entier naturel non nul k, λ $^{k}$ est une valeur propre de A $^{k}$.

- Si $\lambda \in \mathbf{K}$ est valeur propre de $A$, le sous-espace propre de $A$ associé à la valeur propre $\lambda$ est l'ensemble des vecteurs $X \in \mathcal{M}_{n,1}(\mathbf{K})$ tels que $(A - \lambda I_n)X = 0$.

Cet ensemble est noté $E_{\lambda}(A)$ ou simplement $E_{\lambda}$.

### [S3.2] Lien entre matrice et endomorphisme

Soit une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$, on peut lui associer canoniquement un endomorphisme f de $K^{n}$ défini par $f : x \mapsto f(x)$ où $x \in K^{n}$, de colonne associée $X \in \mathcal{M}_{n,1}(\mathbf{K})$, et $f(x) \in \mathbf{K}^{n}$, de colonne associée $AX \in \mathcal{M}_{n,1}(\mathbf{K})$.

Réciproquement, à tout endomorphisme $f$ d'un espace vectoriel $E$ de dimension finie muni d'une base $\mathcal{B}=(e_{1},e_{2},\ldots,e_{n})$, on peut lui associer la matrice:

$$
A = \left( \begin{array}{cccc} f (e_{1}) & f (e_{2}) & \dots & f (e_{n}) \\ a_{1, 1} & a_{1, 2} & \dots & a_{1, n} \\ a_{2, 1} & a_{2, 2} & \dots & a_{2, n} \\ \vdots & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \dots & a_{n, n} \end{array} \right) \begin{array}{l} e_{1} \\ e_{2} \\ \vdots \\ e_{n} \end{array}
$$

avec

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

$$
\forall x \in \mathbf {K}, \chi_{A} (x) = \det (x \mathrm{I}_{n} - A).
$$

## L26 p. 3, lignes 143-167
<!-- p. 4 -->
√ Ces deux égalités sont toujours vérifiées lorsque K = C.

### [S3.6] Lien entre multiplicité et dimension du sous-espace propre

On appelle ordre de multiplicité d'une valeur propre $\lambda$ l'ordre de multiplicité de la racine $\lambda$ dans le polynôme caractéristique. Autrement dit, c'est l'exposant de $x - \lambda$ dans le polynôme caractéristique.

Soient $\lambda$ une valeur propre d'une matrice de $\mathcal{M}_{n}(\mathbf{K})$, $m(\lambda)$ son ordre de multiplicité et $d(\lambda)$ la dimension du sous-espace propre (sep) associé. Alors :

$$
d (\lambda) = \dim (E_{\lambda}) = n - \operatorname{rg} (A - \lambda \mathrm{I}_{n}) \text {et}
$$

$$
1 \leq d (\lambda) \leq m (\lambda) \leq n.
$$

√ Si une valeur propre est simple, alors son sep est de dimension 1.

### [S3.7] Endomorphisme diagonalisable

Si $f$ est un endomorphisme d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie $n \in \mathbf{N}^*$, alors les propositions suivantes sont équivalentes :

(i) f est diagonalisable;

## L28 p. 5, lignes 210-390
### Çorollaire 6

Le spectre d'un endomorphisme d'un espace vectoriel de dimension n a au plus n éléments.

Démonstration. D'après le corollaire 4 de la page précédente, à toute famille de p valeurs propres deux à deux distinctes on peut associer une famille libre de p vecteurs propres. □

### 4 Éléments propres d'une matrice carrée

Soit $A\in \mathcal{M}_n(\mathbb{K})$

### Définition 3

Les éléments propres de A sont les éléments propres de son endomorphisme canoniquement associé. Plus précisément :

- on dit que $\lambda \in \mathbb{K}$ est valeur propre de $A$ s'il existe $X \in \mathbb{K}^n$ non nul tel que $AX = \lambda X$ ;

- on dit que $X \in \mathbb{K}^n$ est un vecteur propre de $A$ associé à la valeur propre $\lambda \in \mathbb{K}$ si $X$ est non nul et vérifie $AX = \lambda X$ ;

- si $\lambda \in \mathbb{K}$ est valeur propre de $A$, le sous-espace propre de $A$ associé à la valeur propre $\lambda$ est :

$$
E_{\lambda} (A) = \operatorname{Ker} \left(A - \lambda I_{n}\right) = \left\{X \in \mathbb {K}^{n}: A X = \lambda X \right\};
$$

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

Ex. 8. Les valeurs propres d'une matrice triangulaire (supérieure ou inférieure) sont les éléments de sa diagonale. En effet, si A triangulaire a pour diagonale $(a_{1},\ldots,a_{n})$, pour tout $\lambda\in IK$, la matrice $A-\lambda I_{n}$ est triangulaire et a pour diagonale $(a_{1}-\lambda,\ldots,a_{n}-\lambda)$ et l'on sait qu'une matrice triangulaire est inversible si, et seulement si, ses coefficients diagonaux sont tous non nuls.
Ex. 9. Soit $(a_{0},\ldots,a_{n-1})\in\mathbb{K}^{n}$.

Déterminons les valeurs propres et les vecteurs propres de la transposée de la matrice compagnon du polynôme $P = X^{n} - a_{n-1}X^{n-1} - \cdots - a_{1}X - a_{0}$ (cf. remarque de la page 66):

$$
A = \left( \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ 0 & \dots & \dots & 0 & 1 \\ a_{0} & \dots & \dots & a_{n - 2} & a_{n - 1} \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}).
$$

Soit $\lambda \in \mathbb{IK}$. En posant $X = \left( \begin{array}{c}x_0\\ \vdots \\ x_{n - 1} \end{array} \right)$, le système $AX = \lambda X$ se traduit par :

$$
\forall i \in [ [ 0, n - 2 ] ] \quad x_{i + 1} = \lambda x_{i} \qquad \text { et } \qquad a_{0} x_{0} + \dots + a_{n - 1} x_{n - 1} = \lambda x_{n - 1}.
$$

On a donc $AX = \lambda X$ si, et seulement si :

$$
\forall i \in [ [ 0, n - 1 ] ] \quad x_{i} = \lambda^{i} x_{0} \qquad \text { et } \qquad x_{0} (\underbrace {a_{0} + a_{1} \lambda + \cdots + a_{n - 1} \lambda^{n - 1} - \lambda^{n}}_{= -P (\lambda)}) = 0.
$$

Il y a donc une solution $X$ non nulle si, et seulement si, $P(\lambda) = 0$. Ainsi, le scalaire $\lambda$ est valeur propre de $A$ si, et seulement s'il est racine de $P$, et dans ce cas le sous-espace propre

associé est la droite engendrée par le vecteur $\left(\begin{array}{c}1\\ \lambda\\ \vdots\\ \lambda^{n-1}\end{array}\right)$

Remarque On peut facilement voir sans calcul que les sous-espaces propres de $A$ sont de dimension 1. En effet, pour tout $\lambda \in \mathbb{K}$, la matrice $A - \lambda I_n$ est de la forme :

$$
A = \left( \begin{array}{ccccc} * & 1 & 0 & \dots & 0 \\ \vdots & * & \ddots & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 0 \\ \vdots & * & \dots & * & 1 \\ * & \dots & \dots & \dots & * \end{array} \right)
$$

et donc de rang au moins n - 1 puisque la matrice extraite indiquée ci-dessus est de rang n - 1 car triangulaire inférieure avec coefficients diagonaux tous non nuls.

<!-- p. 7 -->
### Chapitre 3. Réduction des endomorphismes

Proposition 8

Soit $A$ une matrice représentant $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$.

On a alors $\operatorname{Sp}(A) = \operatorname{Sp}(u)$ et, pour tout $\lambda \in \operatorname{Sp}(u)$ :

$$
x = \sum_{i = 1}^{n} x_{i} e_{i} \in E_{\lambda} (u) \iff X = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \in E_{\lambda} (A).
$$

Démonstration. Si X est la matrice représentant un vecteur $x \in E$ dans la base B, on a l'équivalence $u(x) = \lambda x \iff AX = \lambda X$.

### Çorollaire 9

Deux matrices semblables ont le même spectre et les sous-espaces propres associés sont de même dimension.

Démonstration. Deux matrices semblables représentent le même endomorphisme.

Remarque Plus précisément, si $A = PBP^{-1}$, alors pour tout $\lambda \in \mathrm{Sp}(B)$ :

$$
E_{\lambda} (A) = \left\{P X \mid X \in E_{\lambda} (B) \right\}.
$$

Cas des matrices réelles considérées comme matrices complexes

Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ peut également être vue comme une matrice de $\mathcal{M}_n(\mathbb{C})$.

- On considère, dans le premier cas, les éléments propres réels et, dans le second, les éléments propres complexes de $A$.

- On distinguera donc le spectre réel de $A$, noté $\mathrm{Sp}_{\mathbb{R}}(A)$, de son spectre complexe $\mathrm{Sp}_{\mathbb{C}}(A)$.

Proposition 10

$$
\begin{array}{r l} & {\mathrm{Soit} A \mathrm{unematriceréelleet} \lambda \in \mathbb {C}. \mathrm{Ona:}} \\ & {\lambda \in \mathrm{Sp}_{\mathbb {C}} (A) \iff \overline {{\lambda}} \in \mathrm{Sp}_{\mathbb {C}} (A) \qquad \mathrm{et} \qquad \forall X \in \mathbb {C}^{n} \quad X \in E_{\lambda} (A) \iff \overline {{X}} \in E_{\overline {{\lambda}}} (A).} \end{array}
$$

Démonstration. Si $X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{n} \end{array} \right)\in \mathbb{C}^{n}$, on note bien entendu $\overline{X} = \left( \begin{array}{c}\overline{x}_{1}\\ \vdots \\ \overline{x}_{n} \end{array} \right)$.

En notant $a_{i,j}$ les coefficients de la matrice $A$, l'égalité $AX = \lambda X$ se traduit par :

$$
\forall i \in [ 1, n ] \quad \sum_{j = 1}^{n} a_{i, j} x_{j} = \lambda x_{i}.
$$

Par conjugaison de ces relations, en tenant compte du fait que les $a_{i,j}$ sont réels, on obtient :

$$
A X = \lambda X \iff A \overline {{X}} = \overline {{\lambda}} \overline {{X}},
$$

ce qui donne les deux résultats.

<!-- p. 8 -->
Remarques Soit $A \in \mathcal{M}_n(\mathbb{R})$.

- On a l'égalité $\mathrm{Sp}_{\mathbb{R}}(A) = \mathrm{Sp}_{\mathbb{C}}(A) \cap \mathbb{R}$.

En effet, $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_{n}$ est non inversible, c'est-à-dire si, et seulement si, $\det(A - \lambda I_{n}) = 0$. Or, pour $\lambda \in \mathbb{R}$, le déterminant de $A - \lambda I_{n}$ est le même que l'on considère cette matrice comme réelle ou complexe.

- En distinguant les deux sous-espaces propres réel et complexe de $A$ :

$$
E_{\lambda}^{(\mathbb {R})} (A) = \left\{X \in \mathbb {R}^{n}: A X = \lambda X \right\} \quad \text {et} \quad E_{\lambda}^{(\mathbb {C})} (A) = \left\{X \in \mathbb {C}^{n}: A X = \lambda X \right\},
$$

on a $\dim_{\mathbb{R}} E_{\lambda}^{(\mathbb{R})}(A) = \dim_{\mathbb{C}} E_{\lambda}^{(\mathbb{C})}(A)$ puisque chacune de ces deux dimensions est égale à $n - \operatorname{rg}(A - \lambda I_n)$ d'après le théorème du rang.

Ex. 10. Soit $A = \left( \begin{array}{cc}0 & -1\\ 1 & 0 \end{array} \right)\in \mathcal{M}_2(\mathbb{R})$

Pour $\lambda \in \mathbb{C}$, on a $\det(A - \lambda I_2) = \lambda^2 + 1$, donc la matrice $A - \lambda I_2$ est non inversible si, et seulement si, $\lambda = \pm i$.

On a donc $\operatorname{Sp}_{\mathbb{C}}(A) = \{i, -i\}$ et $\operatorname{Sp}_{\mathbb{R}}(A) = \varnothing$.

### Généralisations

- En adaptant la démonstration de la proposition 10 de la page précédente, on peut démontrer que si $A$ est une matrice complexe, alors $\mathrm{Sp}(\overline{A}) = \overline{\mathrm{Sp}A}$ et que, pour tout $\lambda \in \mathrm{Sp}(A)$, les éléments de $E_{\lambda}(A)$ et de $E_{\overline{\lambda}}(\overline{A})$ sont conjugués.

- Si $\mathbb{K}'$ est un sous-corps du corps $\mathbb{K}$ et $A\in \mathcal{M}_n(\mathbb{K}')$, alors :

$$
\operatorname{Sp}_{\mathbb {K}^{\prime}} (A) \subset \operatorname{Sp}_{\mathbb {K}} (A) \quad \text { et, plus précisément, } \quad \operatorname{Sp}_{\mathbb {K}^{\prime}} (A) = \operatorname{Sp}_{\mathbb {K}} (A) \cap \mathbb {K}^{\prime}.
$$

### 5 Utilisation d'un polynôme annulateur

Soit $u\in \mathcal{L}(E)$ et $A\in \mathcal{M}_n(\mathbb{K})$

### Proposition 11

Soit $P$ un polynôme à coefficients dans $\mathbb{K}$ et $\lambda\in\mathbb{K}$.
