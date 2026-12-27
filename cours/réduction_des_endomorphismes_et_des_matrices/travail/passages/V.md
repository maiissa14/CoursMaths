# Dossier de la partie V

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
V. Multiplicité d'une valeur propre
  A. Ordre de multiplicité
    1. Rappels sur les polynômes scindés
    2. Multiplicité d'une valeur propre
  B. Multiplicité et sous-espaces
    1. Endomorphisme induit et sous-espaces stables
    2. Dimension d'un sous-espace propre
  C. Trace et déterminant
    1. Trace et déterminant par les valeurs propres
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
| D7 | V | ordre imposé | R194 est prouvé avant R196 et R197 |
| D8 | V, VI | trigonalisation | ne pas utiliser la partie VII dans les parties V et VI ; les preuves par trigonalisation sont en VII.B.2 |
| C4 | V | R179 | α est de multiplicité p si P=(X-α)^p Q avec Q(α) non nul |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L18:l356-512 | E est de dimension finie n |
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
| L25:l546-556 | E est de dimension finie n |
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

ERREUR | R200 | - | L18 p.23 | m(-1)=2 et m(1)=1 | m(1)=2 et m(-1)=1 | le polynôme trouvé juste avant est (X-1)²(X+1)
ERREUR | R204 | - | L18 p.24 | -1 n'est pas valeur propre | -1 est valeur propre, E_-1 dirigé par (-3,-1,2) | A(-3,-1,2)=(3,1,-2)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R178 | Polynôme scindé | définition | L18:l476,L22:l705-722 | V.A.1 | mixte |
| R179 | Racines et ordre de multiplicité d'une racine | remarque | L19:l286-294,L22:l665-681 | V.A.1 | contradiction C4 |
| R180 | Multiplicités des racines de polynômes | exemple | L22:l683-703 | V.A.1 | garder L22 |
| R181 | Polynômes scindés ou non | exemple | L22:l724-728 | V.A.1 | garder L22 |
| R182 | Scindé et somme des multiplicités | propriété | L22:l730-736 | V.A.1 | garder L22 |
| R183 | Polynômes scindés sur C et sur R | propriété | L18:l478-480,L22:l738-746 | V.A.1 | mixte, à compléter : X²+1, X²+4X+4, X⁴+1, X⁴-1 sur R (seul X²+4X+4 est scindé) |
| R184 | Ordre de multiplicité d'une valeur propre | définition | L18:l447-455,L19:l282-284,L20:l87,L20:l115-117,L23:l137,L23:l146,L24:l739-745,L24:l749,L25:l107-111,L26:l147-149,L28:l712-718,L28:l722 | V.A.2 | mixte |
| R185 | Multiplicité par le plus grand exposant | propriété | L18:l458-462,L20:l89,L23:l127-135 | V.A.2 | mixte |
| R186 | Valeur propre simple, double, triple | remarque | L19:l296-298,L24:l747,L28:l720 | V.A.2 | mixte |
| R187 | Multiplicité et dimension infinie | mise en garde | L24:l751,L28:l724 | V.A.2 | mixte |
| R188 | Ensemble et liste des valeurs propres | remarque | L24:l798-814,L28:l771-787 | V.A.2 | mixte |
| R189 | Diagonale d'une matrice triangulaire et multiplicités | exemple | L24:l819,L28:l792 | V.A.2 | mixte |
| R190 | Polynôme caractéristique scindé avec ses multiplicités | propriété | L18:l470-474,L23:l140-144,L24:l823-839,L28:l796-812 | V.A.2 | mixte |
| R191 | Nombre de valeurs propres comptées avec multiplicité | proposition | L19:l268-274,L20:l91-97 | V.A.2 | mixte |
| R192 | Valeurs propres conjuguées de même multiplicité | proposition | L19:l301-303 | V.A.2 | garder L19, à compléter : preuve par conjugaison de la factorisation de χ, à coefficients réels |
| R193 | n-1 valeurs propres réelles en donnent n | remarque | L18:l800 | V.A.2 | garder L18, à compléter : valeurs propres comptées avec multiplicité, la dernière est réelle par la trace |
| R194 | Polynôme caractéristique de l'endomorphisme induit | proposition + preuve | L19:l305-309,L19:l311-319,L22:l1011,L24:l709-713,L25:l119,L25:l208-214,L28:l682-686,L28:l1412-1414 | V.B.1 | mixte |
| R195 | Polynôme caractéristique et décomposition en sous-espaces stables | propriété | L24:l719-735,L25:l219,l223,L28:l692-708 | V.B.1 | mixte |
| R196 | Dimension d'un sous-espace propre et multiplicité | théorème + preuve | L18:l482-484,L18:l486-504,L19:l321-323,L20:l99-101,L22:l748-758,l938-948,L22:l950-962,L23:l148-154,L24:l753-759,L25:l121,L26:l151-159,L28:l726-732 | V.B.2 | mixte |
| R197 | Encadrement par l'homothétie induite | preuve | L19:l325-332,L24:l761-763,L28:l734-736 | V.B.2 | autre preuve de R196, après R194 |
| R198 | Valeur propre simple : dimension 1 | corollaire | L18:l508,L19:l334-336,L20:l103,L22:l997-999,L23:l156,L24:l794-796,L25:l123,L26:l161,L28:l767-769 | V.B.2 | mixte |
| R199 | Matrice 3x3 à valeur propre triple | exemple | L18:l466,L18:l1379-1448 | V.B.2 | garder L18 |
| R200 | Endomorphisme h de R³ et ses sous-espaces propres | exemple | L18:l510-512,L18:l1452-1468 | V.B.2 | garder L18, à compléter : m(1)=2, m(-1)=1, E_1 dirigé par (1,0,1), E_{-1} par (1,1,2), tous deux de dimension 1 |
| R201 | Trace et déterminant par les valeurs propres | proposition + preuve | L18:l958-966,L18:l968-970,L18:l1002-1010,L19:l551-553,L19:l555-565,L20:l311-315,L20:l330-334,L21:l411-422,L21:l444-458,L22:l451-471,L23:l272-282,L23:l307-317,L24:l841-847,L24:l849-853,L24:l857-861,L25:l115,L26:l134-140,L28:l814-820,L28:l822-826,L28:l830-834 | V.C.1 | mixte |
| R202 | Trace et déterminant sur C | remarque | L24:l863-865,L25:l117,L26:l145,L28:l836-838 | V.C.1 | mixte |
| R203 | Contrôler ses calculs par la trace et par AP=PD | méthode | L27:l144,l122,l205,l256 | V.C.1 | garder L27 |
| R204 | Valeurs propres sans calcul par la trace | exemple | L18:l853,L18:l1551-1623 | V.C.1 | garder L18, ignorer l600 : -1 est bien valeur propre |
| R205 | Valeurs propres de tête | exemple | L18:l883-887 | V.C.1 | garder L18, à compléter : corrigé (5 par la somme des lignes, 4 par la deuxième colonne, -1 par la trace) |
| R354 | Trouver les valeurs propres sans calculer χ | méthode | L25:l546-556 | V.C.1 | garder L25, à compléter : si le rang est 2, la trace ne donne que la somme des deux valeurs propres restantes, il faut une autre relation, par exemple tr(A²) |
| R355 | Valeurs propres de la matrice (ij) | exemple | L25:l578-591 | V.C.1 | garder L25, supposer n au moins 2, le vecteur de la ligne l580 a pour coordonnées 1, 2, ..., n |

# Extraits des sources

## L18 p. 10, lignes 439-520
$\Longleftrightarrow \lambda_{\text{racine de}} \chi_u.$

$\Longleftrightarrow \lambda$ racine de $\chi_u$

Remarque : • Tout endomorphisme de $C^{n}$ admet au moins une valeur propre complexe.

- Tout endomorphisme de $\mathbb{R}^n$, avec $n$ impair, admet au moins une valeur propre réelle.

Définition

Soit $u$ un endomorphisme d'un $K$ -espace vectoriel $E$ de dimension finie.

Soit $\lambda \in K$ une valeur propre de $u$.

On appelle ordre de multiplicité de la valeur propre $\lambda$ l'ordre de multiplicité

de λ en tant que racine du polynôme caractéristique.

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

- Tous les polynômes sont scindés sur $\mathbb{C}$.

- Sur $\mathbb{R}$, que dire de $X^2 + 1$, $X^2 + 4X + 4$, $X^4 + 1$ et $X^4 - 1$ ?

Propriété

Soit $E$ un $\mathbf{K}$ -espace vectoriel de dimension finie et $u$ un endomorphisme de $E$. Soit $\lambda$ une valeur propre de $u$ et $m_{\lambda}$ son ordre de multiplicité. Alors $1 \leq \dim \mathrm{E}_{\lambda}(u) \leq m_{\lambda}$.

Démonstration

Soit $E$ un $K$ -espace vectoriel de dimension finie $n$ et $u$ un endomorphisme de $E$. Soit $\lambda$ une valeur propre de $u$ et $m_{\lambda}$ son ordre de multiplicité.

Soit $p = dim(E_{\lambda}(u))$ Soit $B_{\lambda} = (e_1, \ldots, e_p)$ une base de $E_{\lambda}(u)$

On a: $\forall i\in [||1,p|],u(e_i) = \lambda e_i$

On complète $B_{\lambda}$ en une base B de E et $Mat_B(u) = \begin{pmatrix} \lambda I_p & A \\ -\ddots & -\ddots \\ 0 & B \end{pmatrix}$. $A \in M_{p,n-p}(\mathbb{K})$ $B \in M_{n-p}(\mathbb{K})$

polynôme caractéristique : $\det(Xid_{E}-u)=\left|\begin{matrix}X-\lambda & -A \\ 0_{n-p,p} & XI_{n-p}\cdots B\end{matrix}\right|$

on développera successivement par rapport aux P premières colonnes donc

$\operatorname{det}(Xid_{E} - u) = (X - \lambda)^{p} \times \operatorname{det}(XI_{n - p} - B) \text{ donc } (X - \lambda)^{p} \text{ divise } \chi_{u}(X)$.

donc λ est racine d'ordre AU MOINS p donc $m_{\lambda} \geq p$

On a déjà vu que p ≥ 1 (car $E_{\lambda}(u) \neq \{0_E\}$ )

Remarque : Si $\lambda$ est une valeur propre simple du polynôme caractéristique $\chi_{u}(X)$, alors le sous-espace vectoriel propre associé est une droite vectorielle.

Exemple 1.4.5.: Soit $h:\mathbb{R}^3\to \mathbb{R}^3:(x;y;z)\mapsto (2x - y - z;2x + y - 2z;3x - y - 2z)$.

Calculer les valeurs propres de h et déterminer les sous-espaces vectoriels propres associés.

<!-- p. 12 -->
Resume

Soit E un K-espace vectoriel de dimension finie, u un endomorphisme de E et  $\lambda \in K$. λ valeur propre de  $u \Leftrightarrow \exists x \in E, x \neq 0, u(x) = \lambda x$.

$\Leftrightarrow \exists x \in E, x \neq 0, \lambda id_{E} - u(x) = 0_{E}$.

## L18 p. 15, lignes 792-808
Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
Supposons que $\chi_{u}(X)$ est scindé et à racines simples
Alors $\chi_{u}(X)=\prod_{i=1}^{p}(X-\lambda_{i})^{1}$ p étant le nombre de valeurs propres distinctes
or $\deg(\chi_{u}(X))=n$ donc $\sum_{i=1}^{n}1=n$ Donc il y a p = n valeurs propre distinctes, donc u est diagonalisable

Remarque : Si un endomorphisme d'un R-espace vectoriel de dimension n admet n - 1 valeurs propres réelles, alors il en admet n.

### 2.2. Matrice diagonalisable

Définition : Matrice diagonalisable

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$.

On dit que  $A$  est diagonalisable si  $A$  est semblable à une matrice diagonale.

## L18 p. 16, lignes 845-861
$$

Et si on obtient $\lambda\times(\vdots)=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé :

$$
A X = \lambda X \text { avec } X \neq 0.
$$

Exemple 2.2.1.: Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A = \begin{pmatrix} 1 & 0 & 3 \\ -1 & 4 & 1 \\ 2 & 0 & 2 \end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

Théorème : Caractérisations

Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$. Les propositions suivantes sont équivalentes :

(i) A est diagonalisable.

## L18 p. 16, lignes 875-895
Théorème : Condition suffisante de diagonalisabilité

Soit $A \in \mathcal{M}_n(\mathbf{K})$.

Si le polynôme caractéristique de $A$ est scindé sur $\mathbf{K}$ et à racines simples, alors $A$ est diagonalisable.

Exemple 2.2.2.: Montrer que la matrice $A = \begin{pmatrix} 0 & 3 & -1 \\ 2 & 1 & -1 \\ 2 & -3 & 3 \end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.

Exemple 2.2.3. : De tête, déterminer les valeurs propres de

$$
A = \left( \begin{array}{ccc} 1 & 0 & 4 \\ -1 & 4 & 2 \\ 2 & 0 & 3 \end{array} \right).
$$

### 3. Trigonalisation

### 3.1. Endomorphisme trigonalisable

```txt
Définition : Endomorphisme trigonalisable

## L18 p. 17, lignes 950-978
Cela vient du théorème de d'Alembert-Gauss : tout polynôme à coefficients complexes est scindé sur C.
```

```txt
Conséquence
Tout endomorphisme d'un C-espace vectoriel est trigonalisable.
```

Propriete

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.

Supposons que le polynôme caractéristique  $\chi_{u}$  est scindé sur K.

C'est-à-dire que  $\chi_{u}(X)=\prod_{i=1}^{p}(X-\lambda_{i})^{m_{\lambda_{i}}(u)}$.

Alors  $\mathrm{Tr}(u)=\sum_{i=1}^{p}m_{\lambda_{i}}(u)\lambda_{i}\;\mathrm{et}\;\mathrm{det}(u)=\prod_{i=1}^{p}\lambda_{i}^{m_{\lambda_{i}}(u)}$.

Démonstration

Remarque : Cette propriété est vraie quand u est diagonalisable.

### 3.2. Matrice trigonalisable

Soit $A \in \mathcal{M}_n(\mathbf{K})$.

On dit que $A$ est trigonalisable si $A$ est semblable à une matrice triangulaire.

Autrement dit, s'il existe $P \in \mathrm{GL}_n(\mathbf{K})$ et $T$ triangulaire, telles que $A = PTP^{-1}$.

## L18 p. 17, lignes 994-1018
Soit  $A \in \mathcal{M}_{n}(\mathbf{K})$.

A est trigonalisable si et seulement si le polynôme caractéristique est scindé sur K.

$$
A = \left( \begin{array}{cc} 0 & -1 \\ 1 & 2 \end{array} \right)
$$

Propriete

Soit  $A \in \mathcal{M}_{n}(\boldsymbol{K})$.

Supposons que le polynôme caractéristique  $\chi_{u}$  est scindé sur K.

C'est-à-dire que  $\chi_{A}(X) = \prod_{i=1}^{p} (X - \lambda_{i})^{m_{\lambda_{i}}(A)}$.

Alors  $\mathrm{Tr}(A) = \sum_{i=1}^{p} m_{\lambda_{i}}(A) \lambda_{i} \text{ et } \det(A) = \prod_{i=1}^{p} \lambda_{i}^{m_{\lambda_{i}}(A)}$.

### 4. Applications : Puissances d'une matrice diagonalisable

<!-- p. 18 -->
Initialisation : n = 0    D'une part : $A^{0} = I_{p}$ D'autre part : $PD^{0}P^{-1} = PI_{p}P^{-1} = PP^{-1} = I_{p}$

Hérédité : Soit $n \in \mathbb{N}$

## L18 p. 22, lignes 1371-1476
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

$$
\left( \begin{array}{l} x \\ y \\ z \end{array} \right) \longmapsto \left( \begin{array}{l l} 3 x + 2 y & -2 z \\ -x & + 2 \\ x & + y \end{array} \right)
$$

$$
\det (X |_{3} - A) = \left| \begin{array}{ccc} x - 3 & -2 & 2 \\ 1 & X & -1 \\ -1 & -1 & X \end{array} \right| = \left| \begin{array}{ccc} x - 1 & -2 & 2 \\ 1 - x & X & -1 \\ 0 & -1 & X \end{array} \right| = \left| \begin{array}{ccc} x - 2 & 2 \\ 0 & x - 2 & 1 \\ 0 & -1 & x \end{array} \right|
$$

$$
\text { d i p } = (x - 1) \left| \begin{array}{l l} x - 2 & 1 \\ -1 & x \end{array} \right| = (x - 1) \left[ (x - 2) x + 1 \right]
$$

$=(X-1)[X^2-2X+1]=(X-1)(X-1)^2$

$=(X-1)^3$ donc $Sp(u)=\{1\}$ et $m_1(u)=3$

$$
\text { vecteurs propres associés a - d, on résout u(a) = 1a avec a = \left(\frac {x}{y}\right) \in \mathbb {R}^{3}}
$$

$$
u (a) = a \Leftrightarrow \left\{ \begin{array}{l l} 3 x + 2 y - 2 z = x \\ -x & + z = y \\ x + y & = z \end{array} \right. \Leftrightarrow \left\{ \begin{array}{l l} x + y - 2 = 0 \Leftrightarrow a \in \operatorname{Vect} \left(\binom {1} {\frac {1}{2}}; \binom {0} {1}\right) \end{array} \right.
$$

Remarque : au lieu de résoudre $u(a)=a$, on résout $a-u(a)=0_{\mathbb R^3}$ i.e. $(1\,\mathrm{id}_E-u)(a)=0$ en utilisant la matrice $XI_3-A$ avec $X=1$

$$
\text { mieux ! on } \text { resout } A Y = 1 Y \quad \text { ou } Y - A Y = 0 \quad \text { ou } (I_{3} - A) Y = 0 \quad \text { ou } (I_{3} - A) Y = 0
$$

$$
\text { avec } Y = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \in H_{3, 1} (I R), \text { on a } I_{3} - A = \left( \begin{array}{ccc} - 2 & -2 & 2 \\ 1 & 1 & -1 \\ -1 & -1 & 1 \\ a & s_{2} & c_{3} \end{array} \right)
$$

$$
a = x e_{1} + y e_{2} + z e_{3} \quad (e_{1}; e_{2}; e_{3}) \text { bax cano de } R^{3}
$$

$$
\operatorname{donc} (i d_{E} - u) (a) = x (i d_{E} - u) (e_{1}) + y (i d_{E} - u) (e_{2}) + z (i d_{E} - u) (e_{3}) = 0
$$

(colonnes) $C_1$ $C_2$ $C_3$

$$
\text { on cherche } x, y, z \text { to } x C_{1} + y C_{2} + z C_{3} = 0 \text { , an cherche des combinaisons linéaires nellés des 3 colonies }
$$

$$
C_{1} = -C_{3} \quad d a n c \quad C_{1} + C_{3} = 0 \quad l C_{1} + O C_{2} + l C_{3} = 0
$$

$\dim E_1(u)=\dim\mathrm{Ker}(\mathrm{id}_E-u)$

$$
= \dim (\operatorname{Re} (I_{3} - A)) = \dim | R^{3} - \dim (I m (I_{3} - A)) = \dim | R^{3} - r g (I_{3} - A) \text { or } r g (I_{3} - A) = r g \left( \begin{array}{l l l} - 2 & -2 & 2 \\ 1 & 1 & -1 \\ -1 & -1 & 1 \end{array} \right) = r g \left( \begin{array}{l l l} - 2 & 0 & 0 \\ 1 & 0 & 0 \\ -1 & 0 & 0 \end{array} \right) = 1
$$

$C_3\leftarrow C_3+C_1$ ; $C_2\leftarrow C_2-C_1$

$$
\text { donc } \dim E_{1} (u) = 2
$$

<!-- p. 23 -->
$h:\mathbb R^3\to\mathbb R^3$, $(x,y,z)\mapsto(2x-y-z,\ 2x+y-2z,\ 3x-y-2z)$

$$
\det (X I_{3} - M) = \left| \begin{array}{l l l} x - 2 & 1 & 1 \\ -2 & x - 1 & 2 \\ -3 & 1 & x + 2 \end{array} \right| = \left| \begin{array}{l l l} x - 1 & 1 & 1 \\ 0 & x - 1 & 2 \\ x - 1 & 1 & x + 2 \end{array} \right| = \left| \begin{array}{l l l} x - 1 & 1 & 1 \\ 0 & x - 1 & 2 \\ 0 & 0 & x + 1 \end{array} \right|
$$

$$
c_{1} - c_{1} + c_{3}
$$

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

## L18 p. 23, lignes 1543-1631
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
$$

$$
\text { Notons } B_{0} = (e_{1}, e_{2}, e_{3}) \text { la base canonique de } 1 R^{3} \text { et a l'endomorphisme canoniquement associe à A }
$$

ainsi $u:\mathbb R^3\to\mathbb R^3$

$$
\left( \begin{array}{l} x \\ y \\ z \end{array} \right) \mapsto \left( \begin{array}{l l} x + & 3 z \\ -1 x + 4 y + 2 \\ 2 x + & 2 z \end{array} \right) = u \left( \begin{array}{l} x \\ y \\ z \end{array} \right)
$$

on constate que $u(e_2)=4e_2$ (2e colonne de $A$), ainsi $e_2=(0,1,0)$ est vecteur propre associé à 4.

éventuelle

$$
\text { Pour trouver la } 3^{e} (\text { an est sans qu'elle existe }) \text { valeur propre: } \lambda
$$

$$
\text { On a: } T_{F} (A) = 4 + 4 + \lambda \quad \text { denote } 7 = 8 + \lambda \quad \text { denote } x = -1
$$

$$
\text { Recherche de } E_{-1} (A) =
$$

$$
\text { système on resat. } A X = -1 X \text { ou } - 1 X - A X = 0 \quad \text { avec } X = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \quad \text { or } \quad - 1 I_{3} - A = \left( \begin{array}{r r r} - 2 & 0 & -3 \\ -1 & -5 & -1 \\ -2 & 0 & -3 \end{array} \right)
$$

ou $(1I_3-A)X=0$

$$
\left\{ \begin{array}{l l} x & + 3 z = -x \\ -x + 4 y + z & = -y \\ 2 x & + 2 z = -2 \end{array} \right. \quad (\Rightarrow) \left\{ \begin{array}{l l} 2 x & + 3 z = 0 \\ -x + 5 y + z = 0 \\ 2 x + 3 z = 0 \end{array} \right.
$$

$$
\text { on cherche la dimension du noyau, donc }
$$

$$
\text { donc } - 1 \text { n - est - pas valeur propre }
$$

on cherche le rang, donc on échelonne par

$$
\text { obtenir \& nombre de pivols non nuels }
$$

$$
(=) \quad \left\{ \begin{array}{l l} x = -\frac {3}{2} z \\ y = \frac {1}{5} (-\frac {3}{2} z - z) = -\frac {1}{2} z \end{array} \right.
$$

$$
\text { avec } z = 2 \quad \text { on } a: \quad \overline {{E_{y}}} (A) = \operatorname{Vect} \left( \begin{array}{l} - 3 \\ -1 \\ 2 \end{array} \right)
$$

$$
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

## L19 p. 5, lignes 260-344
- Comme annoncé, $\chi_{u}$ est bien un polynôme, de degré au plus $n$.

- Mais à y regarder de plus près, le seul terme de degré $n$ apparaît dans la somme lorsque pour tout $i$ compris entre 1 et $n$, $\sigma(i) = i$, c'est-à-dire lorsque $\sigma = \text{id}$. Comme $\varepsilon(\text{id}) = 1$, le terme correspondant dans la somme est $\prod_{i=1}^{n}(X - m_{i,i})$. $\chi_u$ est donc de degré $n$ et unitaire.

- Aucun terme de la forme $\prod_{i=1}^{n}(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$ ne peut être de degré $n-1$. Il faudrait pour cela que la permutation $\sigma$ fixe exactement $n-1$ valeurs, sans fixer la dernière. La seule contribution de degré $n-1$ provient donc du développement du terme $\prod_{i=1}^{n}(X-m_{i,i})=X^{n}-(m_{1,1}+m_{2,2}+\cdots+m_{n,n})X^{n-1}+\cdots$. On retrouve bien l'opposé de la trace de $M$.

- Le terme constant s'obtient en calculant $\chi_u(0) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^{n} (-m_{\sigma(i),i}) = (-1)^n \det(M)$.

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

(ii)

$$
P (\alpha) = P^{\prime} (\alpha) = \dots = P^{(p - 1)} (\alpha) = 0.
$$

### Exemple

$\chi_{u}=(X-1)(X-2)^{2}$ alors 1 est valeur propre simple de u et 2 valeur propre double.

<!-- p. 6 -->
Proposition 6.15

Si $M \in \mathcal{M}_n(\mathbb{R})$, deux valeurs propres complexes conjuguées de $M$ ont même ordre de multiplicité.

### Proposition 6.16

Soient $u \in \mathcal{L}(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$.

Alors, le polynôme caractéristique de l'endomorphisme induit $\chi_{u_{|F}}$ divise $\chi_{u}$.

### Démonstration

Considérons une base $\mathcal{B}$ de $F$ que l'on complète en une base $\mathcal{B}'$ de $E$. En posant $n = \dim(E)$ et $p = \dim(F)$,

$$
\mathrm{Mat}_{\mathcal {B}^{\prime}} (u) = \left[ \begin{array}{cc} \mathrm{Mat}_{\mathcal {B}} (u_{| F}) & B \\ 0 & C \end{array} \right] \quad \text {et donc,} \quad \chi_{M} = \left| \begin{array}{cc} X I_{p} - \mathrm{Mat}_{\mathcal {B}} (u_{| F}) & -B \\ 0 & X I_{n - p} - C \end{array} \right|
$$

C'est un déterminant triangulaire par blocs. Ainsi, $\chi_{u} = \chi_{u|_{F}} \times \det(XI_{n - p} - C)$, donc $\chi_{u|_{F}} \mid \chi_{u}$.

Théorème 6.17

Soit $\lambda$ une valeur propre de $u$ d'ordre de multiplicité $m(\lambda)$. Alors, $1 \leqslant \dim (\operatorname{Ker}(u - \lambda \mathrm{id}_E)) = \dim E_\lambda \leqslant m(\lambda)$.

### Démonstration

Soit $\lambda$ une valeur propre de $u$. Posons $p = \dim(E_{\lambda})$.

- Il existe $x \neq 0_E$ tel que $u(x) = \lambda x$. Comme $E_{\lambda} \neq \{0_E\}$, $p \geqslant 1$.

- De plus, $E_{\lambda}(u)$ est stable par $u$. L'endomorphisme induit par $u$ a pour matrice $\lambda I_p$, dans n'importe quelle base. Son polynôme caractéristique est $(X - \lambda)^p$.
En vertu du lemme précédent, $(X - \lambda)^p$ divise $\chi_u$, ce qui nous assure que $p \leqslant m(\lambda)$.

Corollaire 6.18

Si $\lambda$ est racine simple, alors $\operatorname{Ker}(u-\lambda\operatorname{id}_{E})$ est de dimension 1.

### Exemple

$\operatorname{Si} M = \begin{bmatrix} 0 & 2 & -1 \\ 3 & -2 & 0 \\ -2 & 2 & 1 \end{bmatrix}, \operatorname{Sp}(M) = \{1, 2, -4\}$. Les sous-espaces propres de $M$ sont donc des droites vectorielles.

Exercice 3

Soit $A\in \mathcal{M}_n(\mathbb{K})$

## L19 p. 9, lignes 543-573
$$
P^{-1} M P = \left[ \begin{array}{cc} 1 & 0 \\ 0 & P^{\prime - 1} \end{array} \right] \left[ \begin{array}{cc} \lambda & \star \\ 0 & M^{\prime} \end{array} \right] \left[ \begin{array}{cc} 1 & 0 \\ 0 & P^{\prime} \end{array} \right] = \left[ \begin{array}{cc} \lambda & \bullet \\ 0 & P^{\prime - 1} M P^{\prime} \end{array} \right] = \left[ \begin{array}{cc} \lambda & \bullet \\ 0 & T \end{array} \right]
$$

Cette dernière matrice est bien triangulaire, ce qui achève la démonstration par récurrence.

<!-- p. 10 -->
### Proposition 6.28

La trace d'un endomorphisme est la somme de ses valeurs propres (complexes) comptées avec leur multiplicité, et le déterminant leur produit.

On rappelle que pour toute matrice $M \in \mathcal{M}_n(\mathbb{K})$ :

$$
\chi_{M} = X^{n} - \operatorname{Tr} (M) X^{n - 1} + \dots + (-1)^{n} \det (M)
$$

Il suffit de développer le polynôme caractéristique et d'identifier :

$$
\chi_{M} = (X - \lambda_{1}) \times \dots \times (X - \lambda_{n}) = X^{n} - \underbrace {(\lambda_{1} + \cdots + \lambda_{n})}_{= \operatorname{Tr} (M)} X^{n - 1} + \dots + (-1)^{n} \underbrace {\lambda_{1} \times \cdots \times \lambda_{n}}_{= \det (M)}
$$

La trigonalisabilité de $M \in \mathcal{M}_{n}(\mathbb{C})$ nous assure également que pour tout $k \in N$, $\operatorname{Tr}(M^{k}) = \sum_{i=1}^{n} \lambda_{i}^{k} = \sum_{\lambda \in \operatorname{Sp}_{\mathbb{C}}(M)} m(\lambda) \lambda^{k}$.

2 - Trigonalisation effective dans le cas où $n = 2$

On suppose $\chi_u$ scindé avec $u \in \mathcal{L}(E)$ et $\dim E = 2$. On écrit alors $\chi_u = (X - \lambda_1)(X - \lambda_2)$.

① Si $\lambda_{1} \neq \lambda_{2}$, comme $\chi_{u}$ est scindé à racines simples, $u$ est diagonalisable.

## L20 p. 3, lignes 79-125
On appelle spectre de $f$ l'ensemble des valeurs propres de $f$ dans $\mathbb{K}$, noté $Sp(f)$.

Les valeurs propres de f sont les racines du polynôme caractéristique de f :

$$
\lambda \in S p (f) \Longleftrightarrow \chi_{f} (\lambda) = \det (\lambda i d_{E} - f) = 0.
$$

On appelle multiplicité d'une valeur propre $\lambda$ de $f$, sa multiplicité comme racine de $\chi_f(X)$.

Remarque : $\lambda \in \mathrm{Sp}(f)$ est de multiplicité $m_{\lambda}$ ssi $\chi_f(X) = (X - \lambda)^{m_\lambda}Q(X)$, $Q \in \mathbb{K}[X]$ et $Q(\lambda) \neq 0$.

Si $\mathbb{K} = \mathbb{C}$, $f$ possède exactement $n = \dim(E)$ valeurs propres (complexes) comptées avec multiplicité :

$$
\chi_{f} (X) = \prod_{\lambda \in \operatorname{Sp} (f)} (X - \lambda)^{m_{\lambda}} \text {est scind\'e et} \sum_{\lambda \in \operatorname{Sp} (f)} m_{\lambda} = \deg (\chi_{f} (X)) = n.
$$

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

## L20 p. 7, lignes 303-340
On dit que f est trigonalisable ssi il existe une base B de E telle que  $\text{Mat}_{\mathcal{B}}(f)$  est triangulaire.

### Théorème 6. (condition nécessaire et suffisante de trigonalisabilité)

f est trigonalisable ssi son polynôme caractéristique $\chi_f(X)$ est scindé.

En particulier, si $E$ est un $\mathbb{C}$ -e.v. alors $f \in \mathcal{L}(E)$ est trigonalisable.

### Propriété 3. (des endomorphismes trigonalisables)

Si $f \in \mathcal{L}(E)$ est trigonalisable alors $f$ admet $n$ valeurs propres $\lambda_1, \ldots, \lambda_n$ comptées avec

multiplicité et on a : $tr(f) = \lambda_{1} + \cdots + \lambda_{n}$ et $\det(f) = \lambda_{1} \times \cdots \times \lambda_{n}$.

<!-- p. 8 -->
Remarque : Si $\mathcal{B} = (e_{1}, \cdots, e_{n})$ est une base de trigonalisation de f et $T = \text{Mat}_{\mathcal{B}}(f)$ alors les coefficients diagonaux de T sont les valeurs propres de f comptées avec multiplicité.

Exercice 9. Soit E de dimension finie et $f \in \mathcal{L}(E)$ nilpotent non nul.

Montrer que l'unique valeur propre de $f$ (dans $\mathbb{C}$ ) est 0. En déduire $tr(f)$ et $\det(f)$.

Définition 7. (matrice carrée trigonalisable) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$.

A est trigonalisable dans $\mathbb{K}$ ssi A est semblable à une matrice triangulaire de $\mathcal{M}_{n}(\mathbb{K})$ :

il existe $P \in \mathcal{M}_n(\mathbb{K})$ invertible et $T \in \mathcal{M}_n(\mathbb{K})$ triangulaire telles que $A = PTP^{-1}$.

Remarque : A est trigonalisable ssi $f \in \mathcal{L}(\mathbb{K}^{n})$ canoniquement associé à A est trigonalisable. Les résultats concernant la trigonalisabilité de f s'appliquent naturellement à A. En particulier, toute matrice $A \in \mathcal{M}_{n}(\mathbb{C})$ est trigonalisable dans $C : \exists(\lambda_{1}, \ldots, \lambda_{n}) \in \mathbb{C}^{n}$,

$$
\chi_{A} (X) = \left(X - \lambda_{1}\right) \dots \left(X - \lambda_{n}\right), \operatorname{tr} (A) = \lambda_{1} + \dots + \lambda_{n} \text {et} \det (A) = \lambda_{1} \times \dots \times \lambda_{n}.
$$

Exercice 10. Les matrices suivantes sont-elles trigonalisables dans $\mathbb{R}$ ? Si oui, les trigonaliser.

$$
M = \left( \begin{array}{cc} 1 & 1 \\ -1 & 3 \end{array} \right), \qquad N = \left( \begin{array}{cc} 0 & 1 \\ -1 & 0 \end{array} \right), \qquad K = \left( \begin{array}{ccc} 0 & 0 & 1 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right), \qquad L = \left( \begin{array}{ccc} 1 & 4 & -2 \\ 0 & 6 & -3 \\ -1 & 4 & 0 \end{array} \right).
$$

## L21 p. 7, lignes 403-430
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

## L21 p. 8, lignes 436-466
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

## L22 p. 8, lignes 443-479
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

## L22 p. 12, lignes 657-766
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

$$
1 \leqslant \dim E_{\lambda} \leqslant m (\lambda).
$$

Énonçons maintenant le théorème principal de ce chapitre. C'est un critère pour savoir si un endomorphisme – ou une matrice – est diagonalisable. Contrairement aux critères précédents, il s'agit ici d'une équivalence.

Théorème 2.

Soit $f:E\to E$ un endomorphisme. Alors :

$$

## L22 p. 16, lignes 930-970
$$
P = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{array} \right),
$$

alors $P^{-1}AP = D$.

<!-- p. 17 -->
### 3.6. Preuves

Il nous reste à prouver la proposition 7 et le théorème 2 de la section 3.3. Rappelons l'énoncé de la proposition 7.

Proposition (Proposition 7).

Soient $f$ un endomorphisme de $E$ et $\chi_f$ son polynôme caractéristique. Soient $\lambda$ une valeur propre de $f$, de multiplicité $m(\lambda)$ comme racine de $\chi_f$, et $E_\lambda$ le sous-espace propre associé. Alors on a

$$
1 \leqslant \dim E_{\lambda} \leqslant m (\lambda).
$$

Démonstration. Tout d'abord, par définition d'une valeur propre et d'un sous-espace propre, on a $\dim E_{\lambda} \geqslant 1$. Notons $p = \dim E_{\lambda}$ et $(e_{1}, \ldots, e_{p})$ une base de $E_{\lambda}$. On complète cette base en une base $(e_{1}, \ldots, e_{p}, e_{p+1}, \ldots, e_{n})$ de E. Dans cette base, la matrice de f est de la forme

$$
A = \left( \begin{array}{cc} \lambda I_{p} & C \\ \hline 0 & B \end{array} \right).
$$

En effet, pour chaque $1 \leqslant i \leqslant p$, on a $f(e_i) = \lambda e_i$. Maintenant, en calculant le déterminant d'une matrice triangulaire par blocs :

$$
\det (A - X I_{n}) = \det ((\lambda - X) I_{p}) \cdot \det (B - X I_{n - p}) = (\lambda - X)^{p} \det (B - X I_{n - p}).
$$

Cela prouve que $(\lambda-X)^{p}$ divise $\chi_{f}(X)$ et donc, par définition de la multiplicité d'une racine, on a $m(\lambda) \geqslant p$.

Passons à la preuve du théorème 2.

Théorème (Théorème 2).

Soit $f:E\to E$ un endomorphisme. Alors :

$$

## L22 p. 17, lignes 989-1019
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

Relu par Stéphanie Bodin et Vianney Combet.

## L23 p. 3, lignes 119-164
Commentaires ▷ Si X est un vecteur propre de A associé à la valeur propre λ, alors X est un vecteur non nul appartenant à ker(A - λI_n). Ce noyau est appelé le sous-espace propre associé à λ, il est noté  $E_{\lambda}(A)$ :

[ E_{\lambda}(A) = \ker(A - \lambda I_n) = \{X \in \mathcal{M}_{n,1}(\mathbb{K}) \mid AX = \lambda X\} ]

▶ Soit E un K-espace vectoriel de dimension n, B une base de E, u un endomorphisme de E. On note  $A = \text{Mat}_{\mathcal{B}}(u)$  et on a :

x est un vecteur propre de u  $\Longleftrightarrow$ $X = \text{Mat}_{\mathcal{B}}(x)$  est un vecteur propre de A

- Réduction en dimension finie

Soit E un K-espace vectoriel de dimension finie égale à n et u un endomorphisme de E.

♦ Ordre de multiplicité d'une valeur propre

Définition : Soit λ une valeur propre de u. L'ordre de multiplicité de la valeur propre λ est l'entier noté  $m_{\lambda}(u)$  défini par :

[ m_{\lambda}(u) = \max\{k \in [1, n], (X - \lambda)^k \text{ divise } \chi_u(X)\} ] .

Commentaires ▷ Il s'agit de l'ordre de multiplicité de λ en tant que racine du polynôme caractéristique de u. Puisque le polynôme caractéristique  $\chi_u$  est de degré n, on a :  $1 \leqslant m_{\lambda}(u) \leqslant n$.

<!-- p. 4 -->
$\triangleright$ Si $\chi_{u}$ est scindé sur $\mathbb{K}$ et si $\lambda_{1},\ldots,\lambda_{p}$ sont les valeurs propres de $u$, alors :

$$
\chi_{u} (X) = \prod_{i = 1}^{p} (X - \lambda_{i})^{m_{\lambda_{i}} (u)}.
$$

$\triangleright$ Si $\lambda$ est une valeur propre d'une matrice $A$ de $\mathcal{M}_{n}(\mathbb{K})$, son ordre de multiplicité est défini de manière analogue : il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $A$. On le note $m_{\lambda}(A)$.

Le théorème suivant donne une minoration plus précise de l'ordre de multiplicité d'une valeur propre.

Théorème 3.8 — Soit λ une valeur propre de u. L'ordre de multiplicité de λ est supérieur ou égal à la dimension du sous-espace propre associé :

$$
\boxed {1 \leqslant \dim (E_{\lambda} (u)) \leqslant m_{\lambda} (u)}
$$

Commentaire ▷ Si λ est une valeur propre simple de $\chi_{u}$, c'est-à-dire de multiplicité égale à 1, l'espace propre associé est une droite vectorielle.

### Diagonalisation

### ◆ Endomorphisme diagonalisable

Définition : L'endomorphisme u d'un K-espace vectoriel E de dimension finie est dit diagonalisable lorsqu'il existe une base de E dans laquelle sa matrice est diagonale.

Commentaires ▷ Une telle base est constituée de vecteurs propres de u, et n'est pas unique. On parle de base de diagonalisation de u.

## L23 p. 6, lignes 264-290
$$

Dans le premier cas, la matrice $\mathrm{Mat}_{\mathcal{B}}(u)$ est triangulaire supérieure; elle est triangulaire inférieure dans le second cas.

Tout endomorphisme diagonalisable est trigonalisable, mais la réciproque est fausse. Pour savoir si un endomorphisme est ou non trigonalisable, on utilisera le théorème suivant.

Corollaire 3.18 — Tout endomorphisme d'un C-espace vectoriel de dimension finie est trigonalisable.

Corollaire 3.19 — On suppose que $\chi_u$ est scindé sur $\mathbb{K}$, c'est-à-dire $\chi_u(X) = \prod_{i=1}^{p}(X - \lambda_i)^{n_i}$. On a alors :

$$
\operatorname{Tr} (u) = \sum_{i = 1}^{p} n_{i} \lambda_{i}
$$

et

$$
\det (u) = \prod_{i = 1}^{p} \lambda_{i}^{n_{i}}
$$

### ◆ Matrice trigonalisable

Soit $A \in \mathcal{M}_{n}(\mathbb{K}), n \geqslant 1.$

Définition : La matrice A est dite trigonalisable s'il existe une matrice inversible $P \in \mathrm{GL}_{n}(\mathbb{K})$ telle que la matrice $P^{-1}AP$ soit triangulaire.

Commentaires ▷ Une matrice A est trigonalisable si et seulement si A est semblable à une matrice triangulaire.

## L23 p. 7, lignes 299-325
(ii) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ ;

(iii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est trigonalisable;

(iv) tout endomorphisme d'un K-espace vectoriel de dimension n dont la matrice dans une base est A, est trigonalisable.

Corollaire 3.21 — Toute matrice de $\mathcal{M}_{n}(\mathbb{C})$ est trigonalisable.

Corollaire 3.22 — Si on suppose que $\chi_A(X) = \prod_{i=1}^{p}(X - \lambda_i)^{n_i}$, on a alors :

$$
\operatorname{Tr} (A) = \sum_{i = 1}^{p} n_{i} \lambda_{i}
$$

et

$$
\det (A) = \prod_{i = 1}^{p} \lambda_{i}^{n_{i}}
$$

<!-- p. 8 -->
## Méthodes

- Comment déterminer les valeurs propres de $u \in \mathcal{L}(E)$ si $E$ est de dimension infinie

Méthode 3.1 — On revient à la définition d'une valeur propre, et on résout l'équation aux éléments propres $u(x)=\lambda x$. Pour cela, on peut procéder par analyse-synthèse.

## L24 p. 15, lignes 701-771
\* si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $u$ a au moins une valeur propre.

Attention Comme le montre l'exemple 4 de la page 94, en dimension infinie, un endomorphisme d'un C-espace vectoriel n'admet pas nécessairement de valeur propre.

<!-- p. 16 -->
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

En effet, si $(\mathcal{B}_1,\ldots ,\mathcal{B}_p)$ est une base de $E$ adaptée à la décomposition considérée, la matrice de $u$ dans cette base est $A = \mathrm{Diag}(A_1,\dots ,A_p)$ où $A_{i}$ est, pour tout $i\in [[1,p]]$, la matrice de $u_{i}$ dans la base $\mathcal{B}_i$ de $E_{i}$.

Alors, pour tout $\lambda\in\mathbb{K}$ :

$$
\lambda I_{n} - A = \operatorname{Diag} \left(\lambda I_{n_{1}} - A_{1}, \dots , \lambda I_{n_{p}} - A_{p}\right),
$$

en notant $n_{1},\ldots,n_{p}$ les dimensions de $E_{1},\ldots,E_{p}$. Le résultat s'ensuit par calcul du déterminant d'une matrice diagonale par blocs.

### 5 Ordre de multiplicité d'une valeur propre

Soit $u \in \mathcal{L}(E)$, où E est toujours supposé de dimension finie.

Définition 6

On appelle ordre de multiplicité d'une valeur propre $\lambda$ de $u$, son ordre de multiplicité en tant que racine du polynôme caractéristique de $u$.

On définit de même l'ordre de multiplicité des valeurs propres d'une matrice.

Remarque En particulier, une valeur propre de $u$ est dite simple, double, triple... si c'est une racine simple, double, triple... du polynôme caractéristique de $u$.

Notation Dans la suite, l'ordre de multiplicité de $\lambda$ sera noté $m(\lambda)$.

Attention La notion d'ordre de multiplicité n'a pas de sens en dimension infinie.

Proposition 20

Pour tout $\lambda \in \mathrm{Sp}(u)$, on a :

$$
1 \leqslant \dim E_{\lambda} (u) \leqslant m (\lambda).
$$

Démonstration. Notons $n(\lambda)$ la dimension du sous-espace propre $E_{\lambda}(u)$.

Comme $E_{\lambda}(u)$ est non réduit à $\{0\}$, on a $1 \leqslant n(\lambda)$. De plus, $E_{\lambda}(u)$ est stable par $u$ et l'endomorphisme induit par $u$ sur $E_{\lambda}(u)$ est l'homothétie $\lambda \operatorname{Id}_{E_{\lambda}(u)}$ ; son polynôme caractéristique vaut donc $(X - \lambda)^{n(\lambda)}$. D'après la proposition 19, il divise $\chi_u(X)$, ce qui donne $n(\lambda) \leqslant m(\lambda)$.

<!-- p. 17 -->

Ex. 20. Si $u$ est de rang inférieur ou égal à $r$, le polynôme $\chi_u$ est divisible par $X^{n-r}$, puisque le noyau $\text{Ker } u = E_0(u)$ est de dimension supérieure ou égale à $n - r$.

Ex. 21. Ainsi, le polynôme caractéristique de la matrice :

## L24 p. 17, lignes 786-873
$$
M = \left( \begin{array}{cc} 0 & \beta \\ 1 & 0 \end{array} \bigg | \begin{array}{c} * \\ \hline 0 \end{array} \right).
$$

On a donc $\chi_A = \chi_u = \chi_M = X^{n-2}(X^2 - \beta)$.

### Çorollaire 21

Si $\lambda$ est valeur propre simple de $u$, alors $\dim E_{\lambda}(u) = 1$.

Remarque Le spectre de $u$ est, par définition, l'ensemble des racines de $\chi_{u}$ dans $\mathbb{K}$. Comme dans le cas des polynômes, on distinguera soigneusement les notions d'ensemble et de liste des valeurs propres de $u$.

- L'ensemble des valeurs propres est le spectre de $u$. S'il est égal à $\{\lambda_1, \ldots, \lambda_p\}$, avec $\lambda_1, \ldots, \lambda_p$ distincts deux à deux, alors on a :

$$
\chi_{u} = Q \prod_{i = 1}^{p} \left(X - \lambda_{i}\right)^{m (\lambda_{i})}
$$

où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$ et les $m(\lambda_i)$ sont les ordres de multiplicité.

- Une liste des valeurs propres comptées avec ordre de multiplicité est une famille de scalaires répétant les valeurs propres avec leurs multiplicités. Une telle liste est unique à l'ordre près et si $(\mu_{1},\ldots,\mu_{s})$ en est une, alors on a :

$$
\chi_{u} = Q \prod_{i = 1}^{s} (X - \mu_{i})
$$

où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$.

<!-- p. 18 -->
### Chapitre 3. Réduction des endomorphismes

Ex. 22. La diagonale d'une matrice triangulaire constitue une liste de ses valeurs propres, comptées avec leur ordre de multiplicité.

- Bien sûr, la liste $(\mu_1, \ldots, \mu_s)$ est formée des $\lambda_1, \ldots, \lambda_p$ répétés autant de fois que leur multiplicité, c'est-à-dire, à l'ordre près :

$$
(\mu_{1}, \ldots , \mu_{s}) = (\underbrace {\lambda_{1} , \ldots , \lambda_{1}}_{m (\lambda_{1}) \text { fois }}, \ldots \ldots , \underbrace {\lambda_{p} , \ldots , \lambda_{p}}_{m (\lambda_{p}) \text { fois }}).
$$

On a donc :

$$
s = m \left(\lambda_{1}\right) + \dots + m \left(\lambda_{p}\right).
$$

- Si $\chi_{u}$ est scindé, alors on a $s = n$ et :

$$
\chi_{u} = \prod_{k = 1}^{p} \left(X - \lambda_{k}\right)^{m (\lambda_{k})} = \prod_{i = 1}^{n} \left(X - \mu_{i}\right).
$$

Proposition 22

Si $\chi_{u} = \prod_{i=1}^{n}(X - \mu_{i})$ est scindé, alors:

$$
\operatorname{tr} u = \sum_{i = 1}^{n} \mu_{i} \quad \text {et} \quad \det u = \prod_{i = 1}^{n} \mu_{i}.
$$

Démonstration. C'est une conséquence des relations entre les coefficients et les racines d'un polynôme scindé, puisque :

$$
\chi_{u} = X^{n} - (\operatorname{tr} u) X^{n - 1} + \dots + (-1)^{n} \det u.
$$

Autre formulation Si $\mathrm{Sp}(u)=\{\lambda_{1},\ldots,\lambda_{p}\}$, avec $\lambda_{1},\ldots,\lambda_{p}$ distincts deux à deux :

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

## L25 p. 5, lignes 99-131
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

## L25 p. 8, lignes 200-231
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

2) Le polynôme caractéristique de u est le produit des polynômes caractéristiques des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

### Matrices semblables

Proposition 4.46.— Soit $P \in \mathrm{GL}_{n}(\mathbb{K})$ fixée. L'application $M \mapsto P^{-1}MP$ est un automorphisme de la $\mathbb{K}$-algèbre $\mathcal{M}_{n}(\mathbb{K})$.

Définition : Matrices semblables —. Deux matrices A et B de $\mathcal{M}_{n}(\mathbb{K})$ sont semblables lorsqu'il existe une matrice $P \in GL_{n}(\mathbb{K})$ telle que : $B = P^{-1}$ A $P$.

Proposition 4.47.— Caractérisation de la similitude de deux matrices —. Deux matrices carrées de $\mathcal{M}_{n}(\mathbb{K})$ sont semblables si, et seulement si, elles représentent un même endomorphisme d'un $\mathbb{K}$ -espace vectoriel de dimension $n$ relativement à deux bases de cet espace.

## L25 p. 21, lignes 538-564
développant par rapport à la première colonne), où  $P(X)=X^{p}-\sum_{j=0}^{p-1}a_{j}X^{j}$.

On retiendra le résultat obtenu pour ce polynôme caractéristique et la méthode utilisée pour le calculer.

▶ L'équation  $P(X)=0$  est l'équation caractéristique de la récurrence linéaire ( $\star$ ) d'ordre p.

Remarque : On rencontrera ultérieurement d'autres applications de la réduction des matrices carrées lors de l'étude des systèmes différentiels linéaires.

En dimension finie $n$:

- les valeurs propres sont, bien sûr, les racines du polynôme caractéristique;

- les valeurs propres d'une matrice triangulaire sont ses éléments diagonaux;

- si l'endomorphisme (la matrice) n'est pas de rang $n$, alors 0 est valeur propre et, d'après le théorème du rang, le sous-espace propre associé est de dimension $n - r$, $r$ étant le rang de l'endomorphisme (la matrice);

- si le polynôme caractéristique est scindé, alors la trace de l'endomorphisme (la matrice) est la somme de ses valeurs propres, ce qui permet de trouver les valeurs propres non nulles lorsque le rang est 1 ou 2;

- si les sommes des éléments de chaque ligne d'une matrice sont toutes égales, cette somme est valeur propre et le vecteur dont toutes les coordonnées sont 1 est un vecteur propre associé.

Mise en œuvre : Tous les exercices du chapitre.

Exemple : E étant le R-espace vectoriel $C^{1}([0,1],\mathbb{R})$, trouver l'ensemble des valeurs propres de l'endomorphisme T défini par :

$$
\forall f \in E, T (f): x \mapsto \int_{0}^{x} f (t) \mathrm{d} t.
$$

## L25 p. 21, lignes 570-599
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

## L26 p. 3, lignes 126-169
$$

(iii) Deux matrices semblables de $\mathcal{M}_{n}(\mathbf{K})$ ont le même polynôme caractéristique, par conséquent elles ont le même spectre, la même trace et le même déterminant.

(iv) Le polynôme caractéristique d'un endomorphisme $f$ de $E$ est égal au polynôme caractéristique de sa matrice dans n'importe quelle base de $E$. En effet, deux matrices d'un même endomorphisme dans deux bases de $E$ sont semblables et par conséquent elles ont le même polynôme caractéristique.

(v) Une matrice de $\mathcal{M}_{n}(\mathbf{K})$ et sa transposée ont le même polynôme caractéristique, elles ont donc le même spectre.

### [S3.5] Liens entre spectre, trace et déterminant

Supposons $\chi_A(x) = \prod_{i=1}^{n}(x - \lambda_i)$ où les valeurs propres $\lambda_i$ peuvent être éventuelle-ment égales. Alors :

$$
\det (A) = \prod_{i = 1}^{n} \lambda_{i} \quad \text { et } \quad \operatorname{Tr} (A) = \sum_{i = 1}^{n} \lambda_{i}.
$$

Thème 3 - Réduction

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

(ii) il existe une base de E dans laquelle la matrice de f est diagonale;

## L27 p. 3, lignes 114-130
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

## L27 p. 3, lignes 136-152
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

## L27 p. 4, lignes 197-213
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

## L27 p. 5, lignes 248-264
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

## L28 p. 14, lignes 674-744
\* si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $u$ a au moins une valeur propre.

Attention Comme le montre l'exemple 4 de la page 94, en dimension infinie, un endomorphisme d'un C-espace vectoriel n'admet pas nécessairement de valeur propre.

<!-- p. 15 -->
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

En effet, si $(\mathcal{B}_1,\ldots ,\mathcal{B}_p)$ est une base de $E$ adaptée à la décomposition considérée, la matrice de $u$ dans cette base est $A = \mathrm{Diag}(A_1,\dots ,A_p)$ où $A_{i}$ est, pour tout $i\in [[1,p]]$, la matrice de $u_{i}$ dans la base $\mathcal{B}_i$ de $E_{i}$.

Alors, pour tout $\lambda\in\mathbb{K}$ :

$$
\lambda I_{n} - A = \operatorname{Diag} \left(\lambda I_{n_{1}} - A_{1}, \dots , \lambda I_{n_{p}} - A_{p}\right),
$$

en notant $n_{1},\ldots,n_{p}$ les dimensions de $E_{1},\ldots,E_{p}$. Le résultat s'ensuit par calcul du déterminant d'une matrice diagonale par blocs.

### 5 Ordre de multiplicité d'une valeur propre

Soit $u \in \mathcal{L}(E)$, où E est toujours supposé de dimension finie.

Définition 6

On appelle ordre de multiplicité d'une valeur propre $\lambda$ de $u$, son ordre de multiplicité en tant que racine du polynôme caractéristique de $u$.

On définit de même l'ordre de multiplicité des valeurs propres d'une matrice.

Remarque En particulier, une valeur propre de $u$ est dite simple, double, triple... si c'est une racine simple, double, triple... du polynôme caractéristique de $u$.

Notation Dans la suite, l'ordre de multiplicité de $\lambda$ sera noté $m(\lambda)$.

Attention La notion d'ordre de multiplicité n'a pas de sens en dimension infinie.

Proposition 20

Pour tout $\lambda \in \mathrm{Sp}(u)$, on a :

$$
1 \leqslant \dim E_{\lambda} (u) \leqslant m (\lambda).
$$

Démonstration. Notons $n(\lambda)$ la dimension du sous-espace propre $E_{\lambda}(u)$.

Comme $E_{\lambda}(u)$ est non réduit à $\{0\}$, on a $1 \leqslant n(\lambda)$. De plus, $E_{\lambda}(u)$ est stable par $u$ et l'endomorphisme induit par $u$ sur $E_{\lambda}(u)$ est l'homothétie $\lambda \operatorname{Id}_{E_{\lambda}(u)}$ ; son polynôme caractéristique vaut donc $(X - \lambda)^{n(\lambda)}$. D'après la proposition 19, il divise $\chi_u(X)$, ce qui donne $n(\lambda) \leqslant m(\lambda)$.

<!-- p. 16 -->

Ex. 20. Si u est de rang inférieur ou égal à r, le polynôme $\chi_{u}$ est divisible par $X^{n-r}$, puisque le noyau $\operatorname{Ker} u = E_{0}(u)$ est de dimension supérieure ou égale à n - r.

Ex. 21. Ainsi, le polynôme caractéristique de la matrice :

## L28 p. 16, lignes 759-846
$$
M = \left( \begin{array}{cc} 0 & \beta \\ 1 & 0 \end{array} \bigg | \begin{array}{c} * \\ \hline 0 \end{array} \right).
$$

On a donc $\chi_A = \chi_u = \chi_M = X^{n-2}(X^2 - \beta)$.

### Çorollaire 21

Si $\lambda$ est valeur propre simple de $u$, alors $\dim E_{\lambda}(u) = 1$.

Remarque Le spectre de $u$ est, par définition, l'ensemble des racines de $\chi_{u}$ dans $\mathbb{K}$. Comme dans le cas des polynômes, on distinguera soigneusement les notions d'ensemble et de liste des valeurs propres de $u$.

- L'ensemble des valeurs propres est le spectre de $u$. S'il est égal à $\{\lambda_1, \ldots, \lambda_p\}$, avec $\lambda_1, \ldots, \lambda_p$ distincts deux à deux, alors on a :

$$
\chi_{u} = Q \prod_{i = 1}^{p} \left(X - \lambda_{i}\right)^{m (\lambda_{i})}
$$

où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$ et les $m(\lambda_i)$ sont les ordres de multiplicité.

- Une liste des valeurs propres comptées avec ordre de multiplicité est une famille de scalaires répétant les valeurs propres avec leurs multiplicités. Une telle liste est unique à l'ordre près et si $(\mu_{1},\ldots,\mu_{s})$ en est une, alors on a :

$$
\chi_{u} = Q \prod_{i = 1}^{s} (X - \mu_{i})
$$

où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$.

<!-- p. 17 -->
### Chapitre 3. Réduction des endomorphismes

Ex. 22. La diagonale d'une matrice triangulaire constitue une liste de ses valeurs propres, comptées avec leur ordre de multiplicité.

- Bien sûr, la liste $(\mu_1, \ldots, \mu_s)$ est formée des $\lambda_1, \ldots, \lambda_p$ répétés autant de fois que leur multiplicité, c'est-à-dire, à l'ordre près :

$$
(\mu_{1}, \ldots , \mu_{s}) = (\underbrace {\lambda_{1} , \ldots , \lambda_{1}}_{m (\lambda_{1}) \text { fois }}, \ldots \ldots , \underbrace {\lambda_{p} , \ldots , \lambda_{p}}_{m (\lambda_{p}) \text { fois }}).
$$

On a donc :

$$
s = m \left(\lambda_{1}\right) + \dots + m \left(\lambda_{p}\right).
$$

- Si $\chi_{u}$ est scindé, alors on a $s = n$ et :

$$
\chi_{u} = \prod_{k = 1}^{p} \left(X - \lambda_{k}\right)^{m (\lambda_{k})} = \prod_{i = 1}^{n} \left(X - \mu_{i}\right).
$$

Proposition 22

Si $\chi_{u} = \prod_{i=1}^{n}(X - \mu_{i})$ est scindé, alors:

$$
\operatorname{tr} u = \sum_{i = 1}^{n} \mu_{i} \quad \text {et} \quad \det u = \prod_{i = 1}^{n} \mu_{i}.
$$

Démonstration. C'est une conséquence des relations entre les coefficients et les racines d'un polynôme scindé, puisque :

$$
\chi_{u} = X^{n} - (\operatorname{tr} u) X^{n - 1} + \dots + (-1)^{n} \det u.
$$

Autre formulation Si $\mathrm{Sp}(u)=\{\lambda_{1},\ldots,\lambda_{p}\}$, avec $\lambda_{1},\ldots,\lambda_{p}$ distincts deux à deux :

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

## L28 p. 28, lignes 1404-1422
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
