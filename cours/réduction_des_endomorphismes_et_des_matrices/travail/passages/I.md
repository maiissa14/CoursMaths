# Dossier de la partie I

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
  A. Sous-espaces stables
    1. Lecture par blocs dans une base adaptée
    2. Obtenir des sous-espaces stables
  B. Sommes directes
    1. Somme et somme directe de plusieurs sous-espaces
    2. Caractérisations d'une somme directe
  C. Matrices semblables et trace
    1. Matrices semblables
    2. Trace
  D. But de la réduction
    1. Chercher une base où la matrice est simple
II. Éléments propres d'un endomorphisme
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

## Programme officiel (pour latex/attendus.tex)

## Programme PT (lignes 289-300)

```
b) Sous-espaces stables

Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
phisme induit. Matrice dans une base adaptée.                      cielle par blocs en termes de stabilité d’un sous-espace
                                                                   et, inversement, traduire cette stabilité sous forme matri-
                                                                   cielle.

c) Trace

Trace d’une matrice carrée.                                        Notation tr(A).
Linéarité de la trace, relation tr(AB ) = tr(B A).
Deux matrices semblables ont même trace.
```

## Programme PT (lignes 373-450)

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
| L15:l71-81 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |

## Énoncés des autres parties (pour les renvois)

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
| R1 | Matrice par blocs dans une base adaptée à F⊕G | remarque | L15:l2-4 | I.A.1 | garder L15 |
| R2 | Blocs nuls et F inclus dans le noyau | propriété | L15:l6-10 | I.A.1 | garder L15 |
| R3 | Blocs nuls et image incluse dans F | propriété | L15:l12-16 | I.A.1 | garder L15 |
| R4 | Sous-espace stable, endomorphisme induit et bloc nul | propriété | L15:l18-24 | I.A.1 | garder L15, à compléter : énoncer d'abord la définition de sous-espace stable et d'endomorphisme induit u_F |
| R5 | Matrices par blocs d'un projecteur et d'une symétrie | exemple | L15:l26,L15:l28 | I.A.1 | garder L15 |
| R6 | Reconnaître matriciellement la stabilité | méthode | L25:l347-349 | I.A.1 | garder L25 |
| R7 | Plan stable d'un endomorphisme de R⁴ | exemple | L25:l351-357 | I.A.1 | garder L25 |
| R8 | Montrer qu'un sous-espace est stable | méthode | L25:l304-316 | I.A.2 | garder L25, sans Ker P(u) ni Im P(u) (autre cours) |
| R9 | Endomorphismes qui commutent : noyau et image stables | théorème | L15:l30-32,L25:l318-330 | I.A.2 | mixte |
| R10 | Vect des itérés de x stable par u | propriété | L15:l38 | I.A.2 | garder L15, à compléter : preuve (u envoie chaque générateur sur un générateur) |
| R11 | Utilité des sous-espaces stables, récurrence sur la dimension | remarque | L15:l40 | I.A.2 | garder L15 |
| R12 | Orthogonal d'un sous-espace stable | remarque | L25:l342-344 | I.A.2 | garder L25, simple renvoi au cours sur les espaces euclidiens, cas des endomorphismes symétriques HP PT/PTSI |
| R13 | Somme et somme directe de deux sous-espaces | définition | L22:l270-286 | I.B.1 | garder L22 |
| R14 | Somme et somme directe de r sous-espaces | définition | L22:l288-306 | I.B.1 | garder L22 |
| R15 | Droites engendrées par une famille libre ou une base | exemple | L22:l308-312 | I.B.1 | garder L22 |
| R16 | Somme directe et unicité de la décomposition | proposition | L19:l387-397,L22:l314-329 | I.B.2 | HP PT/PTSI pour plus de trois sous-espaces, à compléter : preuve par différence de deux décompositions |
| R17 | Base adaptée à une somme directe | propriété | L19:l387-397,L22:l331 | I.B.2 | mixte, à compléter : preuve |
| R18 | Somme directe et dimensions | proposition | L19:l387-397,L22:l333-347 | I.B.2 | mixte, dimension au programme, caractérisation HP PT/PTSI pour plus de trois sous-espaces |
| R19 | Matrices semblables | définition | L25:l229 | I.C.1 | garder L25 |
| R20 | Matrices semblables et même endomorphisme | proposition | L25:l231 | I.C.1 | garder L25, à compléter : preuve par la formule de changement de base |
| R21 | La similitude est une relation d'équivalence | propriété | L25:l233-239 | I.C.1 | garder L25, à compléter : les trois vérifications avec P |
| R22 | Seule matrice semblable à λI | propriété | L25:l241 | I.C.1 | garder L25 |
| R23 | Conjugaison par P, automorphisme d'algèbre | proposition | L25:l225-227 | I.C.1 | garder L25, à compléter : preuve (linéarité, produit, inverse) |
| R24 | Matrices semblables par choix d'une autre base | exemple | L15:l53 | I.C.1 | garder L15 |
| R25 | Trace d'une matrice | définition | L21:l424 | I.C.2 | garder L21 |
| R26 | Trace d'un endomorphisme en dimension finie | définition | L15:l55,L15:l61 | I.C.2 | garder L15 |
| R27 | Linéarité de la trace, tr(uv)=tr(vu) | propriété | L15:l57-59 | I.C.2 | garder L15, à compléter : preuve de tr(AB)=tr(BA) par double somme |
| R28 | Trace d'un projecteur | exemple | L15:l63,L15:l65 | I.C.2 | garder L15 |
| R29 | But de la réduction, ce que veut dire réduire | remarque | L15:l48,L19:l17-19,L24:l33-37,L26:l4,L28:l6-10 | I.D.1 | mixte |
| R30 | Analyse : ce que doit vérifier une base de diagonalisation | remarque | L19:l25-35 | I.D.1 | garder L19 |
| R31 | Droites stables et colonnes de la matrice | remarque | L15:l71-81 | I.D.1 | garder L15, dernière matrice de l79 mal lue : première colonne λ1 puis zéros |

# Extraits des sources

## L15 p. 4, lignes 1-89
<!-- p. 4 -->
Quelques mots à présent sur l'interprétation géométrique des blocs qu'on peut lire sur une matrice d'application linéaire. Soient $E$ un $\mathbb{K}$ -espace vectoriel, $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$ de dimensions respectives $p$ et $q$ et $\mathcal{B} = (e_1, \ldots, e_{p+q})$ une base de $E$ adaptée à la décomposition $E = F \oplus G$. Pour rappel, cela signifie que $(e_1, \ldots, e_p)$ est une base de $F$ et $(e_{p+1}, \ldots, e_{p+q})$ une base de $G$.

Soit $u \in \mathcal{L}(E)$. La matrice de $u$ dans $\mathcal{B}$ s'écrit $\operatorname{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A & C \\ B & D \end{pmatrix}$ avec $A \in \mathcal{M}_p(\mathbb{K})$, $B \in \mathcal{M}_{q,p}(\mathbb{K})$, $C \in \mathcal{M}_{p,q}(\mathbb{K})$ et $D \in \mathcal{M}_q(\mathbb{K})$.

- À quelle condition a-t-on $A = 0$ et $B = 0$ ? $\quad A = 0$ et $B = 0 \iff \forall j \in [1, p]$, $u(e_j) = 0_F$

$$
\Longleftrightarrow \quad \forall j \in [ [ 1, p ] ], \quad e_{j} \in \mathrm{Ker} u \quad \Longleftrightarrow \quad F \subset \mathrm{Ker} u.
$$

- À quelle condition a-t-on $B = 0$ et $D = 0$ ? $\quad B = 0$ et $D = 0 \iff \forall j \in [[1, p + q]]$, $u(e_j) \in F$

$$
\Longleftrightarrow \quad \operatorname{Im} u \subset F.
$$

- À quelle condition a-t-on $B = 0$ ? $\quad B = 0 \iff \forall j \in [1, p]$, $u(e_j) \in F$

$$
\Longleftrightarrow \quad \forall x \in F, \quad u (x) \in F \quad \Longleftrightarrow \quad F \text { est stable par } u.
$$

Dans ces conditions, $u|_F$ est un endomorphisme de $F$ et $A = \mathrm{Mat}_{(e_1,\dots,e_p)}(u|_F)$.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$ de dimensions respectives $m$ et $n$ et $\mathcal{B}$ une base de $E$ adaptée à la décomposition $E = F \oplus G$. Notons $p$ la projection sur $F$ parallèlement à $G$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$. Alors $\operatorname{Mat}_{\mathcal{B}}(p) = \begin{pmatrix} I_m & \\ & 0_n \end{pmatrix}$ et $\operatorname{Mat}_{\mathcal{B}}(s) = \begin{pmatrix} I_m & \\ & -I_n \end{pmatrix}$.

Démonstration Clairement, $F$ et $G$ sont stables par $p$ et $s$, et plus précisément: $p|_{F} = \mathrm{Id}_{F}$, $p|_{G} = 0_{\mathscr{L}(G)}$, $s|_{F} = \mathrm{Id}_{F}$ et $s|_{G} = -\mathrm{Id}_{G}$. Le résultat en découle.

Le petit résultat qui suit a déjà été présenté au chapitre « Applications linéaires », mais c'est plutôt dans le chapitre en cours qu'il libère ses arômes.

Théorème (À quoi ça sert qu'ils commutent ? À produire des sous-espaces stables !) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f, g \in \mathcal{L}(E)$. Si $f$ et $g$ commutent, alors $\operatorname{Im} g$ et $\operatorname{Ker} g$ sont stables par $f$.

D'accord, mais plus généralement, à quoi ça ressemble un sous-espace stable ? Ça peut ressembler à plein de choses, mais les plus courants sont de deux sortes.

Pour tout $P \in \mathbb{K}[X]$, $\operatorname{Ker} P(u)$ et $\operatorname{Im} P(u)$ sont stables par $u$ car $u$ et $P(u)$ commutent.

Pour tout $x \in E$, $\operatorname{Vect}\big(u^i(x)\big)_{i \in \mathbb{N}}$ est stable par $u$.

Et à quoi ça sert, finalement? Tout simplement, si un sous-espace vectoriel $A$ de $E$ est stable par $f$, $f|_{A}$ est encore un endomorphisme, mais de $A$. De nombreux résultats d'algèbre linéaire sont ainsi démontrés par récurrence sur la dimension.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $u \in \mathcal{L}(E)$ et $P_1, P_2 \in \mathbb{K}[X]$ premiers entre eux. Faisons l'hypothèse que $P_1P_2$ annule $u$.

- D'après le lemme de décomposition des noyaux : $E = \text{Ker } P_1(u) \oplus \text{Ker } P_2(u)$. Donnons-nous une base $\mathcal{B}_1$ de $\text{Ker } P_1(u)$ et une base $\mathcal{B}_2$ de $\text{Ker } P_2(u)$, puis notons $\mathcal{B}$ leur concatenation. Ensuite, $u$ commute à $P_1(u)$ et $P_2(u)$, donc $\text{Ker } P_1(u)$ et $\text{Ker } P_2(u)$ sont stables par $u$, ce qui nous permet de poser $A_1 = \text{Mat}_{\mathcal{B}_1}(u|_{\text{Ker } P_1(u)})$ et $A_2 = \text{Mat}_{\mathcal{B}_2}(u|_{\text{Ker } P_2(u)})$. Avec ces notations : $\text{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A_1 & \\ & A_2 \end{pmatrix}$. La morale de l'histoire, c'est que si on sait couper un polynôme annulateur de $u$ en morceaux, on sait couper $u$ lui-même en morceaux.

- Faisons l'hypothèse supplémentaire que $P_1 = X - \lambda_1$ et $P_2 = X - \lambda_2$ avec $\lambda_1 \neq \lambda_2$ et posons $n_1 = \dim \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ et $n_2 = \dim \operatorname{Ker}(u - \lambda_2 \operatorname{Id}_E)$. Pour tout $x \in \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ : $u(x) = \lambda_1 x$, donc $A_1 = \lambda_1 I_{n_1}$, et de même $A_2 = \lambda_2 I_{n_2}$. A fortiori: $\operatorname{Mat}_{\mathcal{B}}(u) = \operatorname{diag}(\lambda_1, \ldots, \lambda_1, \lambda_2, \ldots, \lambda_2)$. On dit qu'on a diagonalisé $u$, mais nous y reviendrons.

Les exemples qui précèdent et le suivant sont emblématiques de nombreux problèmes d'algèbre linéaire. En dimension finie, on peut calculer la matrice d'un endomorphisme dans n'importe quelle base, mais le résultat n'est-il pas plus éclairant dans certaines bases bien choisies? La réponse à cette question relève d'une branche de l'algèbre linéaire qu'on appelle la réduction des endomorphismes. Réduire un endomorphisme, c'est trouver une base dans laquelle sa matrice est facile à interpréter géométriquement — par exemple diagonale, triangulaire, pleine de zéros... On peut aussi réduire une matrice carrée, c'est-à-dire réduire l'endomorphisme qui lui est canoniquement associé.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 et $f \in \mathcal{L}(E)$. Si $f$ est nilpotent d'indice 2, alors $f$ a pour matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ dans une certaine base de $E$.

<!-- p. 8 -->
Démonstration Notons $(e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$ et $f$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Comme: $f(e_1) = (0, 0, 0)$, $f(e_2) = e_1$ et $f(e_3) = e_1 + e_3$, la matrice de $f$ dans la base $(e_3, e_1, e_2)$ est la matrice $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$, donc $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ sont semblables. De la même manière: $f(e_1) = (0, 0, 0)$, $f(4e_2) = 4e_1$ et $f(2e_3) = 2e_1 + 2e_3$, donc la matrice de $f$ dans la base $(e_1, 4e_2, 2e_3)$ est $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, donc les matrices $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ sont semblables.

Définition (Trace d'un endomorphisme en dimension finie) Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle. Pour tout $u \in \mathcal{L}(E)$, la trace de la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$ ne dépend pas du choix de la base $\mathcal{B}$ de $E$ choisie. On l'appelle trace de $u$, notée $\operatorname{tr}(u)$.

- Linéarité : Pour tous $u, v \in \mathcal{L}(E)$ et $\lambda, \mu \in \mathbb{K}$ : $\operatorname{tr}(\lambda u + \mu v) = \lambda \operatorname{tr}(u) + \mu \operatorname{tr}(v)$.

- Effet sur une composée : Pour tous $u, v \in \mathcal{L}(E)$ et $g \in \mathrm{GL}(E)$ : $\operatorname{tr}(uv) = \operatorname{tr}(vu)$ et $\operatorname{tr}(gug^{-1}) = \operatorname{tr}(u)$.

Démonstration Il nous suffit de justifier la définition. Or pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$ de $E$, les matrices $\operatorname{Mat}_{\mathcal{B}}(u)$ et $\operatorname{Mat}_{\mathcal{B}'}(u)$ étant semblables, nous venons de voir qu'elles ont même trace.

Exemple Soient E un K-espace vectoriel de dimension finie et p un projecteur de E. Alors $\operatorname{tr}(p) = \operatorname{rg}(p)$.

Démonstration Donnons-nous une base $\mathcal{B}$ de $E$ adaptée à la décomposition $E = \operatorname{Imp} \oplus \operatorname{Ker} p$ et posons $n = \dim E$ et $r = \operatorname{rg}(p)$. Alors $\operatorname{Mat}_{\mathcal{B}}(p) = \begin{pmatrix} I_r & \\ & 0_{n-r} \end{pmatrix}$. A fortiori: $\operatorname{tr}(p) = \operatorname{tr}\bigl (\operatorname{Mat}_{\mathcal{B}}(p)\bigr) = \operatorname{tr}\begin{pmatrix} I_r & \\ & 0_{n-r} \end{pmatrix} = r = \operatorname{rg}(p)$.

### 3 INTRODUCTION À LA DIAGONALISATION

### D'UN ENDOMORPHISME OU D'UNE MATRICE CARRÉE

Les concepts de ce dernier paragraphe ne figurent pas au programme de MPSI, il font partie du domaine de la réduction évoqué plus haut et vous les étudierez avec plus de profondeur en deuxième année, mais je crois qu'il vaut mieux les découvrir en première année si on souhaite comprendre les tenants et les aboutissants du chapitre en cours.

Pour comprendre un endomorphisme, on l'a vu, on peut envisager de le casser en endomorphismes plus petits par restriction à des sous-espaces stables. Qu'en est-il en particulier des droites stables? Quelle lumière une droite stable jette-t-elle sur un endomorphisme? Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$ et $u \in \mathcal{L}(E)$. Faisons l'hypothèse que $u$ possède une droite stable $\mathrm{Vect}(e_1)$ avec $e_1 \in E$ non nul. Dans ces conditions, $u(e_1) \in \mathrm{Vect}(e_1)$ par stabilité, donc $u(e_1) = \lambda_1 e_1$ pour un certain $\lambda_1 \in \mathbb{K}$. Complétons maintenant $(e_1)$ en une base $\mathcal{B} = (e_1, \ldots, e_n)$ de $E$. La matrice de $u$ dans $\mathcal{B}$ s'écrit alors :

$$
\operatorname{Mat}_{\mathscr {B}} (u) = \left( \begin{array}{cccc} \lambda_{1} & & & \\ & \times & \dots & \times \\ & \vdots & & \vdots \\ & \times & \dots & \times \end{array} \right).
$$

$\operatorname{Mat}_{\mathcal{B}}(u) = \left( \begin{array}{cccc} & \vdots & & \vdots \\ & \times & \cdots & \times \end{array} \right).$ Et si la droite $\operatorname{Vect}(e_2)$ est elle aussi stable par $u$ avec $u(e_2) = \lambda_2 e_2$, alors $\operatorname{Mat}_{\mathcal{B}}(u) = \left( \begin{array}{ccccc} \lambda_1 & & & \\ & \lambda_2 & & \\ & & \times & \cdots & \times \\ & & \vdots & & \vdots \\ & & \times & \cdots & \times \end{array} \right)$.

Parfois, on peut mener ce raisonnement jusqu'au bout. Si la droite $\mathrm{Vect}(e_i)$ est stable par $u$ avec $u(e_i) = \lambda_i e_i$ pour tout $i \in [[1, n]]$, alors $\mathrm{Mat}_{\mathscr{B}}(u) = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$ et on dit que $u$ est diagonalisable, mais tous les endomorphismes ne le sont pas.

### 3.1 ÉLÉMENTS PROPRES D'UN ENDOMORPHISME OU D'UNE MATRICE CARRÉE

Définition (Valeurs propres, vecteurs propres, sous-espaces propres)

- Cas des endomorphismes : Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$. On pose $E_{\lambda}(u) = \operatorname{Ker}(u - \lambda \operatorname{Id}_E) = \left\{x \in E \mid u(x) = \lambda x\right\}$ pour tout $\lambda \in \mathbb{K}$.

## L19 p. 1, lignes 9-43
### Plan de cours

I Éléments propres d'un endomorphisme .... 2
II Diagonalisation d'un endomorphisme .... 6
III Trigonalisation d'un endomorphisme .... 9
IV Endomorphismes nilpotents .... 11
V Applications classiques de la réduction .... 12

- Introduction – Étant donné un endomorphisme $u$ d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension finie $n$, on cherche à déterminer une représentation matricielle de $u$ de la forme la plus simple possible pour répondre à des objectifs aussi variés que le calcul des puissances successives, la résolution de systèmes différentiels linéaires, la résolution d'équations matricielles, la recherche du commutant...

Réduire l'endomorphisme $u$ revient au fond à identifier au sein d'une classe de similitude de $\mathcal{M}_n(\mathbb{K})$ donnée (l'ensemble des matrices représentatives de $u$ ) le ou les représentants les plus adaptés à ces objectifs. Pour y parvenir, il nous faudra « casser » l'espace $E$ en somme directe de sous-espaces stables par $u$. En effet, dans une base adaptée, la matrice obtenue sera diagonale par blocs. Nous serons donc amenés à comprendre comment déterminer de tels sous-espaces et, s'ils existent, sous quelles conditions obtenir des blocs triangulaires, voire diagonaux.

Camille Jordan $^{1}$

Dans un premier temps, et parce que la forme diagonale est de loin la plus avantageuse, faisons l'hypothèse qu'il existe une base $\mathcal{B}=(e_{1},\ldots,e_{n})$ qui diagonalise $u$, c'est-à-dire pour laquelle la matrice associée est diagonale:

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \left[ \begin{array}{ccc} \lambda_{1} & & \\ & \ddots & \\ & & \lambda_{n} \end{array} \right] \quad \text {où} \quad \lambda_{1}, \ldots , \lambda_{n} \in \mathbb {K}
$$

Nécessairement, $u(e_i) = \lambda_i e_i$ pour tout $i \in [1, n]$. En d'autres termes, $e_i \in \text{Ker}(u - \lambda_i \text{id}_E)$. De plus, puisque $\mathcal{B}$ est une base, de tels vecteurs $e_i$ ne peuvent être nuls : les applications $u - \lambda_i \text{id}_E$ ne sont pas injectives, donc non bijectives. Bref, $\det(u - \lambda_i \text{id}_E) = 0!$ En conclusion, si une telle base existe, les coefficients de la matrice diagonale sont à chercher parmi les valeurs de $\lambda$ pour lesquelles $\det(u - \lambda \text{id}_E) = 0$.

Réciproquement, connaissant de telles valeurs $\lambda$, est-on en mesure de construire une base de diagonalisation? Formulé autrement, peut-on décomposer E en somme directe de sous-espaces stables sur chacun desquels u va agir telle une homothétie? La réponse sera hélas négative pour des endomorphismes ne respectant pas certains critères, comme par exemple les endomorphismes nilpotents. La diagonalisation d'un endomorphisme ou d'une matrice ne constitue pas en ce sens une réduction « universelle ».

Ce premier chapitre consacré à la réduction vise à énoncer des premiers critères simples de diagonalisabilité et de trigonalisabilité. Il sera complété d'un deuxième opus où nous verrons comment les polynômes d'endomorphismes peuvent être efficacement mis au service de la réduction.

1. Camille Jordan (1838 - 1922), un des grands contributeurs à la théorie de la réduction.

<!-- p. 2 -->
### I | Éléments propres d'un endomorphisme

Soient $E$ un $\mathbb{K}$ -espace vectoriel, $\mathbb{K}$ désignant sauf mention contraire $\mathbb{R}$ ou $\mathbb{C}$, et $u$ un endomorphisme de $E$.

## L19 p. 7, lignes 379-405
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

## L21 p. 7, lignes 416-432
Si une matrice $A \in M_n(\mathbb{K})$ admet $n$ valeurs propres alors :

La somme des valeurs propres vaut trA.

<!-- p. 8 -->
### Le produit des valeurs propres vaut detA.

Rappel : la trace de A, trA, est la somme des coefficients diagonaux de A.

Cette proposition est évidente pour une matrice diagonale. Elle se démontre aussi facilement si la matrice est diagonalisable. Nous allons ici déduire cette proposition d'un résultat plus général sur les coefficients du polynôme caractéristique.

Proposition 4.

Soit $A \in M_n(\mathbb{K})$. Soit $\chi_A(X)$ son polynôme caractéristique. C'est un polynôme de degré $n$ qui vérifie :

$$

## L22 p. 5, lignes 262-355
$$
\nu_{r} = 0.
$$

Cela termine la récurrence.

### 1.4. Rappels sur les sommes directes

Il faut bien comprendre le vocabulaire suivant. On commence par le cas de deux sous-espaces.

Définition 3.

Soient $E_{1}, E_{2}$ deux sous-espaces vectoriels d'un espace vectoriel $E$.

- La somme de $E_{1}$ et de $E_{2}$ est

$$
E_{1} + E_{2} = \left\{v_{1} + v_{2} \mid v_{1} \in E_{1} \text {et} v_{2} \in E_{2} \right\}.
$$

- On dit que $E_1$ et $E_2$ sont en somme directe si $E_1 \cap E_2 = \{0\}$.

- On dit que $E_1$ et $E_2$ sont en somme directe dans $E$ si $E_1 + E_2 = E$ et $E_1 \cap E_2 = \{0\}$. On note alors $E = E_1 \oplus E_2$.

Cela se généralise à plusieurs sous-espaces.

### Définition 4.

Soient $E_{1}, E_{2}, \ldots, E_{r}$ des sous-espaces vectoriels d'un espace vectoriel $E$.

- La somme de $E_{1}, E_{2}, \ldots, E_{r}$ est

$$
E_{1} + E_{2} + \dots + E_{r} = \left\{v_{1} + v_{2} + \dots + v_{r} \mid v_{1} \in E_{1}, v_{2} \in E_{2}, \ldots , v_{r} \in E_{r} \right\}.
$$

- On dit que $E_{1}, E_{2}, \ldots, E_{r}$ sont en somme directe si

$$
\forall v_{1} \in E_{1}, \dots , \forall v_{r} \in E_{r} \quad v_{1} + \dots + v_{r} = 0 \implies v_{1} = 0, \dots , v_{r} = 0.
$$

- On dit que $E_1, E_2, \ldots, E_r$ sont en somme directe dans $E$ s'ils sont en somme directe et que $E_1 + E_2 + \cdots + E_r = E$. On note alors $E = E_1 \oplus E_2 \oplus \cdots \oplus E_r$.

### Exemple 6.

- Si $(\nu_{1},\ldots,\nu_{n})$ est une famille libre de $E$, alors les droites $\mathbb{K}\nu_{1},\ldots,\mathbb{K}\nu_{n}$ sont en somme directe.

- Si $(\nu_{1},\ldots,\nu_{n})$ est une base de $E$, alors les droites $\mathbb{K}\nu_{1},\ldots,\mathbb{K}\nu_{n}$ sont en somme directe dans $E:E=\mathbb{K}\nu_{1}\oplus\cdots\oplus\mathbb{K}\nu_{n}$.

La notion de somme directe généralise celle de base :

Proposition 1.

Les sous-espaces vectoriels $E_{1},\ldots,E_{r}$ sont en somme directe si et seulement si, pour chaque $v\in E_{1}+\cdots+E_{r}$, il existe $v_{i}\in E_{i}$ unique ( $1\leqslant i\leqslant r$ ) tel que

$$
\nu = \nu_{1} + \nu_{2} + \dots + \nu_{r}.
$$

<!-- p. 6 -->
En particulier, $E = E_{1} \oplus \cdots \oplus E_{r}$ si et seulement si, pour tout $v \in E$, il existe un unique $v_{i} \in E_{i}$ tel que

$$
\nu = \nu_{1} + \nu_{2} + \dots + \nu_{r}.
$$

Voici une autre application : si $E = E_{1} \oplus \cdots \oplus E_{r}$ et si $B_{i}$ est une base de $E_{i}$ (pour $1 \leqslant i \leqslant r$ ) alors $B = B_{1} \cup \ldots \cup B_{r}$ est une base de E.

Il est facile de calculer la dimension d'une somme directe :

Proposition 2.

Les sous-espaces vectoriels $E_{1},\ldots,E_{r}$ sont en somme directe si et seulement si

$$
\dim (E_{1} + \dots + E_{r}) = \dim E_{1} + \dots + \dim E_{r}.
$$

En particulier, si $E = E_{1} + \cdots + E_{r}$, alors les sous-espaces vectoriels $E_{1}, \ldots, E_{r}$ sont en somme directe dans E si et seulement si

$$
\dim E = \dim E_{1} + \dots + \dim E_{r}.
$$

### Mini-exercices.

1. Soit $f: E \to E$ un endomorphisme. Quel est le lien entre l'assertion « $f$ injective » et les valeurs propres de $f$ ? Si $E$ est de dimension finie, que peut-on dire de plus?

2. Soit $f: E \to E$ un endomorphisme. Dire si les assertions suivantes sont vraies ou fausses. Justifier.

(a) Si $\lambda_{1}$ et $\lambda_{2}$ sont valeurs propres, alors $\lambda_{1} + \lambda_{2}$ aussi.

## L24 p. 1, lignes 25-45
5 Sous-espaces caractéristiques 120
Exercices 127

<!-- p. 2 -->
## Réduction des endomorphismes

Dans ce chapitre, E est un espace vectoriel de dimension quelconque sur un sous-corps $\mathbb{K}$ de C. On se limite dans la pratique au cas où $\mathbb{K}$ est IR ou C.

On étudie, dans ce chapitre, des endomorphismes de E et, en particulier lorsque E est de dimension finie, on cherche, si c'est possible, une base de E dans laquelle un tel endomorphisme possède une matrice simple : diagonale, voire triangulaire.

Cela revient, pour une matrice carrée donnée, à chercher une matrice diagonale ou triangulaire qui lui est semblable.

### I Éléments propres

### 1 Éléments propres d'un endomorphisme

Soit $u\in \mathcal{L}(E)$

### Définition 1

## L25 p. 9, lignes 217-249
Théorème 4.44.— Si u est diagonalisable (resp. trigonalisable), alors  $\hat{u}$  est diagonalisable (resp. trigonalisable).

Proposition 4.45.— Soit E un espace vectoriel de dimension finie et une famille  $(E_{1}, E_{2}, \ldots, E_{p})$  de sous-espaces vectoriels dont E est somme directe. On suppose que l'endomorphisme u stabilise chacun des sous-espaces  $E_{j}$. On note, pour  $j \in [1, p]$,  $\hat{u}_{j}$  l'endomorphisme induit par u sur  $E_{j}$. Alors :

1) Le polynôme minimal de u est le PPCM des polynômes minimaux respectifs des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

2) Le polynôme caractéristique de u est le produit des polynômes caractéristiques des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

### Matrices semblables

Proposition 4.46.— Soit $P \in \mathrm{GL}_{n}(\mathbb{K})$ fixée. L'application $M \mapsto P^{-1}MP$ est un automorphisme de la $\mathbb{K}$-algèbre $\mathcal{M}_{n}(\mathbb{K})$.

Définition : Matrices semblables —. Deux matrices A et B de $\mathcal{M}_{n}(\mathbb{K})$ sont semblables lorsqu'il existe une matrice $P \in GL_{n}(\mathbb{K})$ telle que : $B = P^{-1}$ A $P$.

Proposition 4.47.— Caractérisation de la similitude de deux matrices —. Deux matrices carrées de $\mathcal{M}_{n}(\mathbb{K})$ sont semblables si, et seulement si, elles représentent un même endomorphisme d'un $\mathbb{K}$ -espace vectoriel de dimension $n$ relativement à deux bases de cet espace.

Remarque : La relation « est semblable à » est une relation d'équivalence sur $\mathcal{M}_{n}(\mathbb{K})$.

1. Une matrice est semblable à elle-même.

2. Si $A$ et $B$ sont semblables, alors $B$ et $A$ sont semblables.

3. Si $A$ et $B$ sont semblables et si $B$ et $C$ sont semblables, alors $A$ et $C$ sont semblables.

Remarque : Le calcul : $\forall \lambda \in \mathbb{K}$, $\forall P \in \mathrm{GL}_n(\mathbb{K})$, $P(\lambda I_n)P^{-1} = \lambda I_n$ montre que la seule matrice semblable à une matrice d'homothétie est elle-même.

### Réduction d'une matrice carrée

Définition : Puissances successives d'une matrice —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée d'ordre n. On définit les puissances successives de A par récurrence :

$$
\boxed {\left\{ \begin{array}{l l} A^{0} = I_{n} \\ \forall k \in \mathbb {N}, A^{k + 1} = A A^{k} \end{array} \right.}
$$

## L25 p. 10, lignes 296-365
Proposition 4.52. — Une matrice carrée est trigonalisable si, et seulement si, son polynôme caractéristique (resp. minimal) est scindé.

Corollaire 4.53. — Toute matrice carrée à coefficients complexes est trigonalisable.

Proposition 4.54.— Toute matrice carrée dont le polynôme caractéristique (resp. minimal) est scindé est semblable à une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire supérieur et à termes diagonaux égaux.

<!-- p. 11 -->
## Méthodes

- Comment montrer qu'un sous-espace vectoriel est stable par un endomorphisme

Méthode 4.1.— Si u est un endomorphisme de E et F un sous-espace vectoriel de E :

- on peut montrer que l'image par $u$ d'un vecteur quelconque de $F$ est aussi un vecteur de $F$ ;

- on peut aussi tenter d'identifier une situation classique : Ker $u$ et $\operatorname{Im} u$ sont stables par $v$ lorsque $u$ et $v$ commutent ; pour tout polynôme $P$, $\operatorname{Ker} P(u)$ et $\operatorname{Im} P(u)$ sont stables par $u$ ; un sous-espace propre de $u$ est stable par $u$ ; etc.

- dans le cas où $E$ est de dimension finie, on peut utiliser une caractérisation matricielle de la stabilité de $F$ par $u$.

### Mise en œuvre : exercice 4.1, exercice 4.2.

Exemple : Montrer que si les endomorphismes u et v commutent, alors Im u et Ker u sont stables par v.

Soit y appartenant à lm u, alors il existe x appartenant à E tel que : $u(x) = y$.

Il vient: $v(y) = v(u(x)) = u(v(x)) \in \operatorname{Im} u.$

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

Méthode 4.2.— Soit $u \in \mathcal{L}(E)$ et $F$ un sous-espace vectoriel de $E$ de dimension $r$. Il s'agit de trouver une base de $E$ adaptée à $F$ relativement à laquelle la matrice de l'endomorphisme $f$ est « triangulaire supérieure par blocs » : $\left( \begin{array}{c|c} A & B \\ \hline 0_{n-r,r} & D \end{array} \right)$.

Exemple : Trouver un plan vectoriel stable par l'endomorphisme f de $R^{4}$ canoniquement associé à la matrice : $M = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 2 & 1 & 0 & -1 \\ -1 & 0 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{pmatrix}$.

$e = (e_{1}, e_{2}, e_{3}, e_{4})$ étant la base canonique de $\mathbb{R}^{4}$, la matrice de $f$ relativement à la base

$e^{\prime} = (e_{2},e_{4},e_{1},e_{3})\mathrm{est}:\left( \begin{array}{cccc}1 & -1 & 2 & 0\\ 1 & 1 & 1 & 1\\ 0 & 0 & 1 & 2\\ 0 & 0 & -1 & 1 \end{array} \right).$ Cette matrice est triangulaire supérieure par blocs,

donc le plan vectoriel $\mathbf{Vect}(e_2, e_4)$ est stable par $f$.

- Comment déterminer le polynôme minimal d'un endomorphisme ou d'une matrice

Méthode 4.3.— Pour déterminer le polynôme minimal, on peut :

- Calculer les puissances successives et trouver une relation entre elles. (Rappel : le polynôme minimal divise tous les polynômes annulateurs).

- Chercher le polynôme minimal parmi les diviseurs du polynôme caractéristique (cf. le théorème de Cayley-Hamilton), et en se souvenant que les deux polynômes ont les mêmes racines.

## L26 p. 1, lignes 1-12
<!-- p. 1 -->
### Thème 3 - Réduction

Le thème de la réduction est souvent utilisé dans différents domaines des mathématiques, des sciences de l'ingénieur, de la physique, des sciences économiques, etc. Le but de la réduction est de déterminer, pour un endomorphisme d'un espace vectoriel de dimension finie ou pour une matrice carrée, une base dans laquelle on peut l'exprimer sous une forme simple (diagonale, triangulaire) afin, par exemple, de faciliter les calculs. On donnera dans ce thème des méthodes de recherche de telles bases lorsque cela est possible et quelques applications de la diagonalisation.

### [S3.1] Définition des éléments propres

### Éléments propres d'un endomorphisme

Soit $E$ un $\mathbf{K}$ -espace vectoriel de dimension quelconque et $f$ un endomorphisme de $E$.

- On dit que $\lambda \in \mathbf{K}$ est une valeur propre de $f$ s'il existe un vecteur non nul $u$ de $E$ tel que $f(u) = \lambda u$, autrement dit, si l'endomorphisme $(f - \lambda \mathrm{Id}_E)$ n'est pas injectif.

## L28 p. 1, lignes 1-18
<!-- p. 1 -->
## Réduction des endomorphismes

Dans ce chapitre, E est un espace vectoriel de dimension quelconque sur un sous-corps $\mathbb{K}$ de C. On se limite dans la pratique au cas où $\mathbb{K}$ est IR ou C.

On étudie, dans ce chapitre, des endomorphismes de E et, en particulier lorsque E est de dimension finie, on cherche, si c'est possible, une base de E dans laquelle un tel endomorphisme possède une matrice simple : diagonale, voire triangulaire.

Cela revient, pour une matrice carrée donnée, à chercher une matrice diagonale ou triangulaire qui lui est semblable.

### I Éléments propres

### 1 Éléments propres d'un endomorphisme

Soit $u\in \mathcal{L}(E)$

### Définition 1
