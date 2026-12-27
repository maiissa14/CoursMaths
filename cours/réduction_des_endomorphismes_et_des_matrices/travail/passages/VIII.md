# Dossier de la partie VIII

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
V. Multiplicité d'une valeur propre
VI. Diagonalisation
VII. Trigonalisation et endomorphismes nilpotents
VIII. Applications de la réduction
  A. Puissances d'une matrice
    1. Matrices diagonalisables
    2. Matrices trigonalisables
  B. Commutation et équations matricielles
    1. Diagonalisation simultanée
    2. Commutant
    3. Racines carrées et équations matricielles
  C. Suites récurrentes linéaires
    1. Ordre 2
    2. Ordre p
  D. Systèmes différentiels linéaires
    1. Systèmes à coefficients constants
    2. Équations différentielles d'ordre 2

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
| D9 | VII, VIII | forme triangulaire | triangulaire supérieure par défaut |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L15:l144-289 | E est de dimension finie non nulle, K est R ou C |
| L17:l54-146 | E est de dimension finie, u est un endomorphisme de E |
| L18:l616-1010 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L21:l1-720 | K est R ou C, les matrices sont carrées de taille n ; χ_A(X)=det(A-XI) |
| L27:l63-666 | SEP(A,λ) est le sous-espace propre E_λ(A), vp veut dire valeur propre ; χ_A(λ)=det(A-λI) |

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
R356 Matrice de rang 1 : M²=(tr M)M

## Erreurs des sources déjà repérées

ERREUR | R316 | - | L18 p.26 | E_5 dirigé par (1,-2,1) et première ligne de P^-1 (2,-1,1)/2 | E_5 dirigé par (1,2,1) et première ligne (1,-1,1)/2 | A(1,2,1)=5(1,2,1), et la formule de A^n redonne A pour n=1
ERREUR | R319 | - | L18 p.27 | dernière matrice de T^n | coefficient (1,3) n(n+3)2^(n-3) et diagonale 2^n | la matrice juste avant est la bonne, vérifiée pour n=2 et n=3

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R311 | Puissances d'une matrice | définition | L25:l243-249 | VIII.A.1 | garder L25 |
| R312 | Puissances d'une matrice diagonalisable | théorème + preuve | L15:l271,L18:l929-935,L18:l937-941,l1012-1035,L19:l705-715,L20:l295-297,L25:l418-422,L27:l575-577,l617-619 | VIII.A.1 | mixte |
| R313 | Puissances d'une matrice 2x2, valeurs propres -5 et 2 | exemple | L21:l547-573 | VIII.A.1 | garder L21 |
| R314 | Puissances d'une matrice 2x2, valeurs propres 2 et 3 | exemple | L27:l622-666 | VIII.A.1 | garder L27 |
| R315 | Puissances d'une matrice 3x3, valeurs propres 2 et -1 | exemple | L15:l273-275,L15:l277-289 | VIII.A.1 | garder L15 |
| R316 | Puissances d'une matrice 3x3, valeurs propres 3 et 5 | exemple | L18:l1035,L18:l1729-1807 | VIII.A.1 | garder L18, à compléter : E_5 dirigé par (1,2,1), P^{-1} de lignes ½(1,-1,1), ½(-2,0,2), ½(1,1,-1) |
| R317 | Puissances d'une matrice 3x3, valeurs propres 0, -1 et 2 | exemple | L25:l424-450 | VIII.A.1 | garder L25 |
| R318 | Puissances par trigonalisation | méthode | L19:l717-736,L25:l418-422 | VIII.A.2 | mixte |
| R319 | Puissances d'une matrice triangulaire 3x3 | exemple | L18:l1037,L18:l1809-1870 | VIII.A.2 | garder L18, à compléter : coefficient (1,3) égal à n(n+3)2^{n-3}, diagonale 2^n |
| R320 | Diagonalisation simultanée de deux endomorphismes | proposition + preuve | L17:l79-85,L17:l87-95 | VIII.B.1 | garder L17, s'appuie sur R239 |
| R321 | Diagonalisation simultanée de p endomorphismes | corollaire | L17:l97 | VIII.B.1 | garder L17, à compléter : récurrence |
| R322 | Trigonalisation simultanée | remarque | L17:l103 | VIII.B.1 | garder L17 |
| R323 | Commutant d'un endomorphisme | définition | L17:l120-122 | VIII.B.2 | garder L17 |
| R324 | Le commutant est une sous-algèbre | proposition | L17:l124-126 | VIII.B.2 | garder L17, sans K[u], à compléter : preuve |
| R325 | Commutant d'un endomorphisme diagonalisable | propriété | L17:l128-142,L27:l361-364,l412-414 | VIII.B.2 | mixte |
| R326 | Commutant de diag(1,1,2) | exemple | L27:l419-427,l447,l451-473 | VIII.B.2 | garder L27 |
| R327 | Racines carrées d'un endomorphisme diagonalisable | méthode | L17:l105-113,L27:l305-313,l343-345 | VIII.B.3 | mixte |
| R328 | Racines carrées si valeurs propres simples | propriété | L17:l116 | VIII.B.3 | garder L17 |
| R329 | Équation V²=λI : infinité de solutions | propriété | L17:l118 | VIII.B.3 | garder L17, à compléter : cas λ=0 avec les matrices de carré nul |
| R330 | Racines carrées d'une matrice 2x2 | exemple | L27:l323-325,l331,l341,l347-359,l367-410 | VIII.B.3 | garder L27 |
| R331 | Diagonaliser ou trigonaliser sur C puis revenir à R | méthode | L27:l512-514,l544 | VIII.B.3 | garder L27 |
| R332 | Matrice réelle vérifiant A²=-I | exemple | L27:l549-555,l579-599 | VIII.B.3 | garder L27, à compléter : sans polynôme annulateur, AX=λX donne λ²=-1, χ_A réel donc i et -i de même multiplicité, trace et déterminant par trigonalisation sur C |
| R333 | Suites récurrentes d'ordre 2 par les matrices | méthode | L19:l738-770 | VIII.C.1 | garder L19 |
| R334 | Forme des suites récurrentes linéaires d'ordre 2 | théorème | L19:l772-794 | VIII.C.1 | garder L19, à compléter : équation caractéristique r²=ar+b, racine double non nulle |
| R335 | Récurrence d'ordre 2 avec second membre constant | méthode | L25:l455-477 | VIII.C.1 | garder L25 |
| R336 | Suite u_{n+2}-3u_{n+1}+2u_n=5 | exemple | L25:l479-514 | VIII.C.1 | garder L25 |
| R337 | Suites récurrentes d'ordre p : espace de dimension p | théorème + preuve | L19:l796-809,L19:l811-833 | VIII.C.2 | garder L19 |
| R338 | Suites récurrentes d'ordre p par les matrices | méthode | L25:l516-528 | VIII.C.2 | garder L25 |
| R339 | Base de solutions si p valeurs propres simples | propriété | L19:l835-853 | VIII.C.2 | garder L19 |
| R340 | Trois suites récurrentes simultanées | exercice | L20:l126-132 | VIII.C.2 | garder L20, à compléter : corrigé, (u_n,v_n,w_n) = (2^n(4,3,-2)+(-4)^n(2,-3,2))/6 |
| R341 | Système différentiel linéaire à coefficients constants | définition | L19:l856-870,L25:l544 | VIII.D.1 | mixte |
| R342 | Résoudre X'=AX si A est diagonalisable | méthode | L19:l872-886 | VIII.D.1 | garder L19 |
| R343 | Solutions de X'=AX si A est diagonalisable | théorème | L19:l888-896 | VIII.D.1 | garder L19 |
| R344 | Inutile de calculer P^{-1}, solutions réelles | remarque | L19:l898 | VIII.D.1 | garder L19 |
| R345 | Résoudre X'=AX si A est trigonalisable | méthode | L19:l908-919 | VIII.D.1 | garder L19 |
| R346 | Équation d'ordre n ramenée à un système | propriété | L19:l921-927 | VIII.D.2 | garder L19 |
| R347 | Équation d'ordre 2 par les matrices | méthode | L19:l929-941 | VIII.D.2 | garder L19 |
| R348 | Ordre 2, deux valeurs propres réelles | propriété | L19:l943-951 | VIII.D.2 | garder L19 |
| R349 | Ordre 2, deux valeurs propres conjuguées | propriété | L19:l953-965 | VIII.D.2 | garder L19 |
| R350 | Ordre 2, valeur propre double | propriété | L19:l972-986 | VIII.D.2 | garder L19, y(t) désigne y_1(t) |

# Extraits des sources

## L15 p. 12, lignes 263-289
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

Posons maintenant $e_1 = (1, 1, 0)$, $e_2 = (1, 0, 1)$ et $e_3 = (1, -1, 1)$. La famille $(e_1, e_2, e_3)$ est libre en tant que famille de vecteurs propres de $A$ associés à des valeurs propres distinctes, c'est donc une base de $\mathbb{R}^3$ pour une raison de cardinal et nous pouvons noter $P$ la matrice de $(e_1, e_2, e_3)$ dans la base canonique de $\mathbb{R}^3$. Après calcul :

$$
P^{-1} = \left( \begin{array}{ccc} 1 & 0 & -1 \\ -1 & 1 & 2 \\ 1 & -1 & -1 \end{array} \right), \qquad \text { puis } A = P \left( \begin{array}{ccc} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{array} \right) P^{-1} \text { par changement de base. }
$$

Finalement, pour tout $k \in N$ : $A^{k} = \left( P\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{pmatrix} P^{-1} \right)^{k} = P\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{pmatrix} P^{-1} \times \ldots \times P\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{pmatrix} P^{-1}$

$$
= P \left( \begin{array}{ccc} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{array} \right)^{k} P^{-1} = P \left( \begin{array}{ccc} 2^{k} & 0 & 0 \\ 0 & 2^{k} & 0 \\ 0 & 0 & (-1)^{k} \end{array} \right) P^{-1} = \left( \begin{array}{ccc} (-1)^{k} & a_{k} & a_{k} \\ a_{k} & (-1)^{k} & -a_{k} \\ -a_{k} & a_{k} & 2^{k} + a_{k} \end{array} \right) \qquad \text {si on pose} a_{k} = 2^{k} - (-1)^{k}.
$$

## L17 p. 11, lignes 71-150
$$

Ainsi, $\operatorname{Ker}(P(u))$ est stable par v. La démonstration est analogue pour $\operatorname{Im}(P(u))$.

Dès lors, si $u \circ v = v \circ u$, on peut considérer l'endomorphisme induit par v sur $E_{\lambda}(u)$ pour tout $\lambda \in \mathrm{Sp}(u)$.

N'oublions pas que parmi les endomorphismes qui commutent avec u, on rencontre tous les polynômes en u.

### A – Diagonalisation simultanée

### Proposition 7.29

Soient $u, v \in \mathcal{L}(E)$ tels que $u \circ v = v \circ u$. On suppose que $u$ et $v$ sont diagonalisables. Alors, il existe une base de diagonalisation commune à $u$ et $v$.

Autrement dit, si $A, B \in \mathcal{M}_n(\mathbb{K})$ sont diagonalisables et si $AB = BA$, alors il existe $P \in \mathrm{GL}_n(\mathbb{K})$ telle que les matrices $P^{-1}AP$ et $P^{-1}BP$ soient toutes deux diagonales.

### Démonstration

L'endomorphisme $u$ est diagonalisable donc $E = \bigoplus_{\lambda \in \mathrm{Sp}(u)} E_{\lambda}(u)$. Soit $\lambda \in \mathrm{Sp}(u)$.

$E_{\lambda}(u)$ étant stable par $\nu$, introduisons $\nu_{\lambda}$, l'endomorphisme induit par $\nu$ sur $E_{\lambda}(u)$.

- $\nu_{\lambda}$ est, tout comme $\nu$, diagonalisable. Il est alors possible de considérer une base de $E_{\lambda}(u)$ constituée de vecteurs propres de $\nu_{\lambda}$, donc de $\nu$ (et de toute évidence, ce sont aussi des vecteurs propres de $u$ ).

- En concatenant les bases obtenues pour chaque sous-espace propre $E_{\lambda}(u)$, on obtient une base de diagonalisation commune à $u$ et $v$.

Par récurrence, si $u_1, \ldots, u_p$ sont diagonalisables et si $u_i \circ u_j = u_j \circ u_i$ pour tous $i, j \in [1, p]$, alors il existe une base de diagonalisation commune à $u_1, \ldots, u_p$.

### Exercice 16

Soient $n, p \in \mathbb{N}^{*}$. Montrer, à l'aide des matrices $\text{diag}(\pm 1, \ldots, \pm 1)$ que les groupes $(\text{GL}_{n}(\mathbb{K}), \times)$ et $(\text{GL}_{p}(\mathbb{K}), \times)$ sont isomorphes si et seulement si $n = p$.

Il est aussi possible de justifier l'existence de bases communes de trigonalisation (cf. feuille d'exercices), sous réserve de commutativité.

### B – Racines carrées d'un endomorphisme

Étant donné $u \in \mathcal{L}(E)$ diagonalisable, on cherche les endomorphismes $\nu$ tels que $u = v^2$. Si une solution $\nu$ existe, alors $u$ et $\nu$ commutent. Travaillons dans une base $\mathcal{B}$ adaptée à $E = \bigoplus_{i=1}^{r} E_{\lambda_i}(u)$ et posons $v_i = v|_{E_{\lambda_i}}$.

$$
\operatorname{Mat}_{\mathcal {B}} (\nu) = \left[ \begin{array}{ccc} \operatorname{Mat} (\nu_{1}) & & \\ & \ddots & \\ & & \operatorname{Mat} (\nu_{r}) \end{array} \right] \quad \text {et} \quad \operatorname{Mat}_{\mathcal {B}} (u) = \left[ \begin{array}{ccc} \lambda_{1} I_{m_{1}} & & \\ & \ddots & \\ & & \lambda_{r} I_{m_{r}} \end{array} \right]
$$

La question revient donc à trouver $v_i \in \mathcal{L}(E_{\lambda_i})$ tel que $v_i^2 = u_i = \lambda_i \mathrm{id}_{E_{\lambda_i}}$.

<!-- p. 12 -->
- Lorsque $u$ est à valeurs propres simples, il suffit de résoudre l'équation $\text{diag}(\mu_1^2, \ldots, \mu_n^2) = \text{diag}(\lambda_1, \ldots, \lambda_n)$. Le nombre (fini) de solutions dépendra alors du corps $\mathbb{K}$ de résolution.

- Il s'agit plus généralement de résoudre l'équation $V^2 = \lambda I_n$. Les solutions sont (dans $\mathbb{C}$ ) en nombre infinitors lorsque $n \geqslant 2$. Si $\lambda \neq 0$, il suffit de considérer $\begin{bmatrix} \cos(\theta) & \sin(\theta) \\ \sin(\theta) & -\cos(\theta) \end{bmatrix}^2 = I_2$ pour s'en convaincre. Et pour $\lambda = 0$ ?

### C – Commutant d'un endomorphisme

Soit $u \in \mathcal{L}(E)$. On appelle commutant de $u$ l'ensemble défini par $\mathcal{C}(u) = \{v \in \mathcal{L}(E) \mid u \circ v = v \circ u\}$.

Soit $u \in \mathcal{L}(E)$. $\mathcal{C}(u)$ est une sous-algèbre de $\mathcal{L}(E)$ qui contient $\mathbb{K}[u]$.

Proposition 7.30 — Soit $u\in\mathcal L(E)$. $\mathcal C(u)$ est une sous-algèbre de $\mathcal L(E)$ qui contient $\mathbb K[u]$.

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

## L18 p. 17, lignes 921-949
En effet, $\det(XI_n-T)=\prod_{i=1}^n(X-t_{i,i})$ où les $t_{i,i}$ sont les coefficients de la diagonale de $T$.

Conséquence : Toute matrice de $\mathcal M_n(\mathbb C)$ est trigonalisable.

Exemple 3.2.1. : Montrer que $A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ est trigonalisable, mais pas diagonalisable. Puis trigonaliser $A$.

Propriété

Soit A une matrice diagonalisable. de  $Mp(K)$

Alors  $\exists P \in \mathrm{GL}_{\mathrm{p}}(\mathbf{K}), \exists D$  diagonale,  $A = PDP^{-1}$.

Alors  $\forall n \in N, A^{n} = PD^{n}P^{-1}$.

Démonstration par récurrence

Soit A une matrice diagonalisable.

Alors  $\exists P \in \mathrm{GL}_{n}(\mathbf{K}), \exists D$  diagonale,  $A = PDP^{-1}$.

```txt
Ces deux quantités ne dépendent pas de la base choisie.
On se place dans une base où la matrice de u est triangulaire supérieure.
On a juste à lire les résultats sur la diagonale.
```

```txt

## L18 p. 17, lignes 1004-1045
Soit  $A \in \mathcal{M}_{n}(\boldsymbol{K})$.

Supposons que le polynôme caractéristique  $\chi_{u}$  est scindé sur K.

C'est-à-dire que  $\chi_{A}(X) = \prod_{i=1}^{p} (X - \lambda_{i})^{m_{\lambda_{i}}(A)}$.

Alors  $\mathrm{Tr}(A) = \sum_{i=1}^{p} m_{\lambda_{i}}(A) \lambda_{i} \text{ et } \det(A) = \prod_{i=1}^{p} \lambda_{i}^{m_{\lambda_{i}}(A)}$.

### 4. Applications : Puissances d'une matrice diagonalisable

<!-- p. 18 -->
Initialisation : n = 0    D'une part : $A^{0} = I_{p}$ D'autre part : $PD^{0}P^{-1} = PI_{p}P^{-1} = PP^{-1} = I_{p}$

Hérédité : Soit $n \in \mathbb{N}$

Supposons que: $A^n = PD^n P^{-1}$

Démontrons que : $A^{n+1} = PD^{n+1}P^{-1}$

$$
A^{n + 1} = A^{n} \times A = P D^{n} P^{-1} \times P D P^{-1}
$$

$$
= P D^{n} D P^{-1} = P D^{n + 1} P^{-1}
$$

donc la propriété est héréditaire ....

donc $\forall n\in \mathbb{N}$ $A^n = PD^n P^{-1}$

done $\forall n\in\mathbb{N}$, $A^{-}=PD^{-}P^{-}$ Exemple 4.1.1.: Calculer $A^{n}$ pour $n\in\mathbb{N}$ avec $A=\begin{pmatrix}4&1&-1\\2&5&-2\\1&1&2\end{pmatrix}$.

Exemple 4.1.2.: Soit $T = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$. Calculer $T^n$ pour $n \in \mathbb{N}$.

<!-- p. 19 -->
$E$ : $K$-ev, $F$ et $G$ des sev de $E$, $F\oplus G=E$, $p$ = projecteur sur $F$ parallèlement à $G$ (projection vectorielle). Rappel : $p:E\to E$ ; $G=\mathrm{Ker}\,p$

$$
x \mapsto \rho (x) = x_{F}
$$

## L18 p. 25, lignes 1721-1870
\Longleftrightarrow \left( \begin{array}{l} 0 \\ 1 \end{array} \right) = a \binom {1} {-1} + \binom {1} {0} \quad \Longleftrightarrow \left\{ \begin{array}{l l} 0 = a + 1 \\ 1 = \cdot a + 0 \end{array} \right. \quad \Longleftrightarrow \quad a = -1
$$

$A^{-1}=\frac1{\det(A)}\times\mathrm{Cof}(A)^T$

Adj(A)

<!-- p. 26 -->
$$
A = \left( \begin{array}{l l l} 4 & 1 & -1 \\ 2 & 5 & -2 \\ 1 & 1 & 2 \end{array} \right)
$$

$$
\chi_{A} (x) = \det (X I_{3} - A) = \left| \begin{array}{l l l} x - 4 & -1 & 1 \\ -2 & x - 5 & 2 \\ -1 & -1 & x - 2 \end{array} \right| = \left| \begin{array}{l l l} x - 3 & -1 & 1 \\ 0 & x - 5 & 2 \\ x - 3 & -1 & x - 2 \end{array} \right| = (x - 3) \left| \begin{array}{l l l} 1 & -1 & 1 \\ 0 & x - 5 & 2 \\ 1 & -1 & x - 2 \end{array} \right|
$$

$$
c_{1} - c_{1} + c_{3}
$$

$$
= (x - 3) \left| \begin{array}{l l l} 0 & 0 & 3 - x \\ 0 & x - s & 2 \\ 1 & -1 & x - 2 \end{array} \right|
$$

$$
= (x - 3) \left| \begin{array}{l l} 0 & 3 - x \\ x - 5 & 2 \end{array} \right)
$$

$$
3 I_{3} - A \left( \begin{array}{l l l} - 1 & -1 & 1 \\ -2 & -2 & 2 \\ -1 & -1 & 1 \end{array} \right)
$$

$$
= (x - 3)^{2} (x - 5)
$$

$$
\begin{array}{r l} {1 C_{1} + 1 C_{3}} & {= 0} \\ {1 C_{2} + 1 C_{3}} & {= 0} \end{array}
$$

$$
\operatorname{Vect} \left(\left( \begin{array}{l} 1 \\ 0 \\ 1 \end{array} \right); \left( \begin{array}{l} 0 \\ 1 \\ 1 \end{array} \right)\right)
$$

$$
\text { donc A diagonalisable su } B
$$

$$
5 I_{3} - A = \left( \begin{array}{l l l} 1 & -1 & 1 \\ -2 & 0 & 2 \\ -1 & -1 & 3 \end{array} \right)
$$

$$
1 C_{1} - 2 C_{2} + 1 C_{3} = 0 \quad \text { donc } \quad E_{5} (A) = \operatorname{Vect} \left( \begin{array}{l} 1 \\ -2 \\ 1 \end{array} \right)
$$

donc $A=PDP^{-1}$ avec

$$
D = \left( \begin{array}{ccc} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{array} \right)
$$

$$
P = \left( \begin{array}{l l l} 1 & 0 & 1 \\ 0 & 1 & -2 \\ 1 & 1 & 1 \end{array} \right)
$$

$$
\text { donc } \quad P^{-1} = \frac {1}{-2} \left( \begin{array}{ccc} - 2 & - (-1) & -1 \\ -2 & 0 & -2 \\ -1 & -1 & 1 \end{array} \right) = \frac {1}{2} \left( \begin{array}{ccc} 2 & -1 & 1 \\ -2 & 0 & 2 \\ -1 & 1 & -1 \end{array} \right)
$$

$$
A^{n} = P D^{n} P^{-1}
$$

$$
= \left( \begin{array}{ccc} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 1 & 1 & 1 \end{array} \right) \left( \begin{array}{ccc} 3^{n} & 0 & 0 \\ 0 & 3^{n} & 0 \\ 0 & 0 & 5^{n} \end{array} \right) \frac {1}{2} \left( \begin{array}{ccc} 2 & -1 & 1 \\ -2 & 0 & 2 \\ 1 & 1 & -1 \end{array} \right)
$$

$$
= \frac {1}{2} \left( \begin{array}{ccc} 3^{n} & 0 & 5^{n} \\ 0 & 3^{n} & 2 \times 5^{n} \\ 5^{n} & 3^{n} & 5^{n} \end{array} \right) \left( \begin{array}{ccc} 2 & -1 & 1 \\ -2 & 0 & 2 \\ 1 & 1 & -1 \end{array} \right) = \frac {1}{2} \left( \begin{array}{ccc} 2 \times 3 + 5^{n} & 5^{n} - 3^{n} & 3^{n} - 5^{n} \\ -2 \times 3^{n} + 2 \times 5^{n} & 2 \times 5^{n} & 2 \times 3^{n} - 2 \times 5^{n} \\ -3 + 5^{n} & 5^{n} - 3^{n} & 3 \times 3^{n} - 5^{n} \end{array} \right)
$$

$A=PTP^{-1}$

$$
R^{n} = P T^{n} P^{-1}
$$

$$
T = \left( \begin{array}{l l l} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{array} \right)
$$

Soit $n\in\mathbb N$

$$
T^{2} = \left( \begin{array}{l l l} 4 & 4 & 5 \\ 0 & 4 & 4 \\ 0 & 0 & 4 \end{array} \right) \quad T^{3} = \left( \begin{array}{l l l} 8 & 1 2 & 1 8 \\ 0 & 8 & 1 2 \\ 0 & 0 & 8 \end{array} \right)
$$

conjecture :

$$
T = \left( \begin{array}{l l l} 2^{n} a_{n} & b_{n} \\ 0 & 2^{n} & a_{n} \\ 0 & 0 & 2^{n} \end{array} \right)
$$

$$
T^{n + 1} = T^{n} \times T = \left( \begin{array}{ccc} z^{n + 1} & 2^{n} + 2 a_{n} & z^{n} + a_{n} + 2 b_{n} \\ 0 & 2^{n + 1} & z^{n} + 2 a_{n} \\ 0 & 0 & z^{n + 1} \end{array} \right)
$$

autre méthode :

$$
T = 2 I_{3} + N
$$

$$
\text { avec } N = \left( \begin{array}{l l l} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{array} \right)
$$

$T^n=(2I_3+N)^n=\sum_{k=0}^n\binom nkN^k(2I_3)^{n-k}$ car $2I_3$ et $N$ commutent

$$
N^{1} = \left( \begin{array}{l l l} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{array} \right)
$$

$$
N^{2} = \left( \begin{array}{ccc} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right)
$$

$$
N^{3} = O_{3}
$$

$$
\forall k \geq 3, N^{k} = O_{3}
$$

$N$ est nilpotente d'

<!-- p. 27 -->
$$
T^{n} = \sum_{k = 0}^{2} {\binom {n} {k}} N^{k} (2 I_{3})^{n - k} + \sum_{k = 3}^{n} {\binom {n} {k}} O_{3}
$$

$$
= \binom {n} {0} N^{0} (2 I_{3})^{n} + \binom {n} {1} N^{-1} (2 I_{3})^{n - 1} + \binom {n} {2} N^{2} (2 I_{3})^{n - 2}
$$

$$
= 2^{n} I_{3} + n 2^{n - 1} N + \frac {n (n - 1)}{2} 2^{n - 2} N^{2} = \left( \begin{array}{l l l} 2^{n} & n 2^{n - 1} & n 2^{n - 1} + \frac {n (n - 1)}{2} 2^{n - 2} \\ 0 & 2^{n} & n 2^{n - 1} \\ 0 & 0 & 2^{n} \end{array} \right) = \left( \begin{array}{l l l} 2^{n} & n 2^{n - 1} & n 2^{n - 1} \\ 0 & 2^{n} & n 2^{n - 1} \\ 0 & 0 & 0 \end{array} \right)
$$

## L19 p. 12, lignes 697-986
$\Longleftarrow$ Si $M$ est trigonalisable et de valeurs propres toutes nulles, alors $M$ est semblable à $T = \begin{bmatrix} 0 & \times & \times \\ \vdots & \ddots & \times \\ 0 & \cdots & 0 \end{bmatrix}$.

Or $T^n = 0$ (via l'endomorphisme de $\mathbb{K}^n$ canoniquement associé). Il s'ensuit que $M^n = 0$.

### Exercice 7

Trigonaliser la matrice $M = \begin{bmatrix} -2 & 2 & 3 \\ -2 & 1 & 2 \\ -3 & 2 & 4 \end{bmatrix}$.

### V | Applications classiques de la réduction

### A – Calcul de puissances

Soient $A \in \mathcal{M}_{n}(\mathbb{K})$ et $p \in \mathbb{N}^{*}$. On cherche à calculer $A^{p}$ par réduction de $A$.

① Si A est diagonalisable alors il existe $P \in \mathrm{GL}_{n}(\mathbb{K})$ tel que :

$D = P^{-1}AP$ avec $D = \begin{bmatrix} \lambda_1 & 0 & 0 \\ 0 & \ddots & 0 \\ 0 & 0 & \lambda_n \end{bmatrix}$ où $P$ est constituée de vecteurs propres de $A$.

Par récurrence, $A^p = (PDP^{-1})^p = PD^pP^{-1}$ avec $D^p = \mathrm{diag}(\lambda_1^p,\dots ,\lambda_n^p)$.

② Si A est trigonalisable alors il existe $P \in \mathrm{GL}_{n}(\mathbb{K})$ tel que :

$$
T = P^{-1} A P \text {avec} T = \left[ \begin{array}{ccc} \lambda_{1} & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & \lambda_{n} \end{array} \right]
$$

Donc $A^p = (PTP^{-1})^p = PT^p P^{-1}$. Le calcul de $T^p$ est cependant plus délicat que dans le cas précédent.

$$
T = \left[ \begin{array}{ccc} \lambda_{1} & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & \lambda_{n} \end{array} \right] = D + N \text {avec} D = \left[ \begin{array}{ccc} \lambda_{1} & 0 & 0 \\ 0 & \ddots & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right] \text {et} N = \left[ \begin{array}{ccc} 0 & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & 0 \end{array} \right]
$$

<!-- p. 13 -->
N est nilpotente donc $N^{p}$ se calcule aisément, tout comme $D^{p}$. À condition que N et D commutent, on peut utiliser la formule du binôme... Lorsque n = 2 ou n = 3, on cherchera généralement T sous la forme :

$$
\left[ \begin{array}{cc} \lambda & 1 \\ 0 & \lambda \end{array} \right] \quad \mathrm{ou} \quad \left[ \begin{array}{ccc} \lambda & 0 & 0 \\ 0 & \mu & 1 \\ 0 & 0 & \mu \end{array} \right]
$$

Les puissances de T peuvent alors se calculer facilement.

### B – Suites récurrentes linéaires

1 – Suites récurrentes linéaires d'ordre 2

On considère une suite $(u_n)_{n\in \mathbb{N}}$ vérifiant la relation de récurrence $a u_{n + 2} + b u_{n + 1} + c u_n = 0$ avec $a,b,c\in \mathbb{R}$ et $a\neq 0$. On suppose que $u_0,u_1\in \mathbb{R}$. On cherche à exprimer $u_{n}$ en fonction de $n$.

Posons pour cela $X_{n}=\begin{bmatrix}u_{n+1}\\ u_{n}\end{bmatrix}.X_{n+1}=\begin{bmatrix}u_{n+2}\\ u_{n+1}\end{bmatrix}=\begin{bmatrix}-\frac{b}{a}u_{n+1}-\frac{c}{a}u_{n}\\ u_{n+1}\end{bmatrix}=\begin{bmatrix}-\frac{b}{a}&-\frac{c}{a}\\ 1&0\end{bmatrix}X_{n}=AX_{n}\text{ avec }A=\begin{bmatrix}-\frac{b}{a}&-\frac{c}{a}\\ 1&0\end{bmatrix}.$

Par récurrence, $X_{n}=AX_{n-1}=A^{2}X_{n-2}=\cdots=A^{n}X_{0}=A^{n}\begin{bmatrix}u_{1}\\ u_{0}\end{bmatrix}$. Réduisons A pour déterminer $A^{n}$.

$$
\chi_{A} = \left| \begin{array}{cc} X + \frac {b}{a} & \frac {c}{a} \\ -1 & X \end{array} \right| = X^{2} + \frac {b}{a} X + \frac {c}{a} \quad \text {donc} \quad \chi_{A} (X) = 0 \Longleftrightarrow a X^{2} + b X + c = 0.
$$

D'après ce qui précède, deux possibilités :

(i) A admet deux racines simples $\lambda_1$ et $\lambda_2$. A est diagonalisable et $A = P\begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix} P^{-1}$.

Donc $\begin{bmatrix} u_{n+1} \\ u_n \end{bmatrix} = X_n = P\begin{bmatrix} \lambda_1^n & 0 \\ 0 & \lambda_2^n \end{bmatrix} P^{-1}X_0$. Ainsi, il existe $\alpha, \beta \in \mathbb{C}$ tel que pour tout $n \in \mathbb{N}$, $u_n = \alpha \lambda_1^n + \beta \lambda_2^n$. Lorsque les racines ne sont pas réelles, elles sont conjuguées :

$$
\exists (\alpha , \beta) \in \mathbb {C}^{2}, u_{n} = \alpha \lambda^{n} + \beta \overline {{\lambda}}^{n}
$$

Comme $u_{n}\in\mathbb{R}, u_{n}=\overline{u_{n}}$ conduit à $\beta=\overline{\alpha}$. En posant $\lambda=\rho e^{i\theta}$,

$$
\forall n \in \mathbb {N}, \quad u_{n} = \rho^{n} \left(\alpha \mathrm{e}^{i n \theta} + \overline {{\alpha \mathrm{e}^{i n \theta}}}\right) = 2 \rho^{n} \operatorname{Re} (\alpha \mathrm{e}^{i n \theta}) = \rho^{n} (A \cos (n \theta) + B \sin (n \theta)) \text {avec} A, B \in \mathbb {R}
$$

(ii) $A$ admet une racine double $\lambda$. Comme $A \neq \lambda I_2$, $A = P\begin{bmatrix} \lambda & 1 \\ 0 & \lambda \end{bmatrix} P^{-1}$.

$\operatorname{Donc}\left[\begin{array}{c}u_{n+1}\\ u_n\end{array}\right]=X_n=P\left[\begin{array}{cc}\lambda^n & n\lambda^{n-1}\\ 0 & \lambda^n\end{array}\right]P^{-1}X_0.\text{ Il existe } \alpha,\beta\in\mathbb{R}\text{ tel que pour tout }n\in\mathbb{N},u_n=(\alpha+n\beta)\lambda^n.$

Théorème 6.32 : Suite récurrente linéaire d'ordre 2

Soit $(u_{n})_{n\in\mathbb{N}}$ une suite vérifiant la relation de récurrence $u_{n+2}=au_{n+1}+bu_{n}$ (\*)

- Si l'équation possède deux racines réelles distinctes $\lambda_1$ et $\lambda_2$, il existe $\alpha, \beta \in \mathbb{R}$ tels que :

$$
\forall n \in \mathbb {N}, u_{n} = \alpha \lambda_{1}^{n} + \beta \lambda_{2}^{n}
$$

- Si l'équation possède une racine double $\lambda$, il existe $\alpha, \beta \in \mathbb{R}$ tels que :

$$
\forall n \in \mathbb {N}, u_{n} = (\alpha + n \beta) \lambda^{n}
$$

- Si l'équation possède deux racines complexes conjuguées $\rho e^{\pm i\theta}$, il existe $\alpha, \beta \in \mathbb{R}$ tels que :

$$
\forall n \in \mathbb {N}, u_{n} = \rho^{n} (\alpha \cos (n \theta) + \beta \sin (n \theta))
$$

L'ensemble des suites vérifiant la relation (\*) est un espace vectoriel de dimension 2.

<!-- p. 14 -->
2 – Suites récurrentes linéaires d'ordre p

On généralise aisément ce théorème à des suites récurrentes linéaires d'ordre supérieur.

Théorème 6.33

Soient $p \in \mathbb{N}^{*}$ et $(a_{0}, \ldots, a_{p-1}) \in \mathbb{K}^{p}$. L'ensemble des suites vérifiant une relation de récurrence de la forme :

$$
\forall n \in \mathbb {N}, u_{n + p} = a_{p - 1} u_{n + p - 1} + a_{p - 2} u_{n + p - 2} + \dots + a_{0} u_{n} (*)
$$

forme un espace vectoriel de dimension $p$.

### Démonstration

Notons $E_{p}$ l'ensemble des suites de $\mathbb{K}^{\mathbb{N}}$ qui vérifient la relation (\*).

- Montrons tout d'abord que $E_{p}$ est un espace vectoriel.

- La suite nulle vérifie bien la relation de récurrence (\*).

- Soient $(u_n)_{n\in \mathbb{N}}$ et $(v_n)_{n\in \mathbb{N}}$ deux suites de $E_{p}$ et $\lambda \in \mathbb{K}$. On pose alors $w_{n} = \lambda u_{n} + v_{n}$ pour tout $n\in \mathbb{N}$. Montrons que $(w_{n})_{n\in \mathbb{N}}\in E_{p}$. On a pour tout $n\in \mathbb{N}$,

$$
u_{n + p} = a_{p - 1} u_{n + p - 1} + a_{p - 2} u_{n + p - 2} + \dots + a_{0} u_{n}; \quad v_{n + p} = a_{p - 1} v_{n + p - 1} + a_{p - 2} v_{n + p - 2} + \dots + a_{0} v_{n}
$$

Donc pour tout $n \in \mathbb{N}$,

$$
\begin{array}{r} w_{n + p} = \lambda u_{n + p} + \nu_{n + p} = a_{p - 1} (\lambda u_{n + p - 1} + \nu_{n + p - 1}) + \dots + a_{0} (\lambda u_{n} + \nu_{n}) \\ = a_{p - 1} w_{n + p - 1} + a_{p - 2} w_{n + p - 2} + \dots + a_{0} w_{n} \end{array}
$$

- Montrons maintenant que $E_p$ est de dimension $p$ en établissant un isomorphisme entre $E_p$ et $\mathbb{K}^p$. Considérons l'application $\varphi : E_p \to \mathbb{K}^p$ définie par $\varphi((u_n)_{n \in \mathbb{N}}) = (u_0, \ldots, u_{p-1})$. C'est tout simplement l'application qui à une suite de $E_p$ lui associe ses $p$ premières valeurs. Cette application est bien linéaire et toute suite de $E_p$ est entièrement définie par la donnée de $p$ conditions initiales. Bref, $\varphi$ est un isomorphisme d'espaces vectoriels, ce qui montre que $E_p$ est de dimension $p$.

Pour p = 2, on retrouve le résultat du paragraphe précédent.

Essayons d'obtenir une base de $E_p$. L'idée consiste là encore à transformer notre relation de récurrence scalaire d'ordre $p$ en une récurrence vectorielle d'ordre 1. Posons pour cela :

$$
X_{n} = \left[ \begin{array}{c} u_{n + p - 1} \\ u_{n + p - 2} \\ \vdots \\ u_{n} \end{array} \right] \in \mathbb {K}^{p}; A = \left[ \begin{array}{ccccc} a_{p - 1} & a_{p - 2} & \ldots & \ldots & a_{0} \\ 1 & 0 & \ldots & \ldots & 0 \\ 0 & 1 & 0 & \ldots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \ldots & 0 & 1 & 0 \end{array} \right] \in \mathcal {M}_{p} (\mathbb {K})
$$

Comme $X_{n+1}=AX_{n}$ pour tout entier n, on trouve $X_{n}=A^{n}X_{0}$. Ceci nous invite à réduire A pour calculer $A^{n}$. On remarquera que le polynôme caractéristique de A n'est rien d'autre que $X^{p}-a_{p-1}X^{p-1}-\cdots-a_{1}X-a_{0}$. Supposons maintenant que A admet p valeurs propres simples. A est alors diagonalisable. Il existe donc $\lambda_{1},\ldots,\lambda_{n}\in K$ et $P\in\mathrm{GL}_{p}(\mathbb{K})$ tels que :

$$
\left[ \begin{array}{c} u_{n + p - 1} \\ u_{n + p - 2} \\ \vdots \\ u_{n} \end{array} \right] = P \cdot \left[ \begin{array}{ccc} \lambda_{1}^{n} & & \\ & \ddots & \\ & & \lambda_{p}^{n} \end{array} \right] \cdot P^{-1} \cdot \left[ \begin{array}{c} u_{p - 1} \\ u_{p - 2} \\ \vdots \\ u_{0} \end{array} \right]
$$

$u_{n}$ est donc une combinaison linéaire des $\lambda_{i}^{n}$ et l'ensemble des suites vérifiant la relation (\*) est :

$$
\operatorname{Vect} (n \mapsto \lambda_{1}^{n}, \dots , n \mapsto \lambda_{p}^{n})
$$

Comme la famille est génératrice et qu'elle comporte $p = \dim(E_{p})$ vecteurs, c'est bien une base de $E_{p}$.

<!-- p. 15 -->
### C – Équations différentielles linéaires à coefficients constants

Un système d'équations différentielles linéaires d'ordre 1 à coefficients constants est un système de la forme :

$$
\left\{ \begin{array}{c} x_{1}^{\prime} (t) = a_{11} x_{1} (t) + \dots + a_{1 n} x_{n} (t) + b_{1} \\ x_{2}^{\prime} (t) = a_{21} x_{1} (t) + \dots + a_{2 n} x_{n} (t) + b_{2} \\ \vdots \qquad \qquad \qquad \vdots \\ x_{n}^{\prime} (t) = a_{n 1} x_{1} (t) + \dots + a_{n n} x_{n} (t) + b_{n} \end{array} \right.
$$

Il peut s'écrire sous la forme $X'(t) = AX(t) + B$ avec, pour tout $t$ dans un certain intervalle $I \subset \mathbb{R}$,

$$
X (t) = \left[ \begin{array}{c} x_{1} (t) \\ \vdots \\ x_{n} (t) \end{array} \right] \in \mathbb {K}^{n}; A = \left[ \begin{array}{ccc} a_{11} & \ldots & a_{1 n} \\ \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n n} \end{array} \right] \in \mathcal {M}_{n} (\mathbb {K}); B = \left[ \begin{array}{c} b_{1} \\ \vdots \\ b_{n} \end{array} \right] \in \mathbb {K}^{n}
$$

Nous étudierons plus en détail ces systèmes linéaires dans un chapitre ultérieur; nous exprimerons en particulier la solution générale à l'aide de l'exponentielle matricielle et justifierons l'existence et l'unicité de la solution dans le cas d'un problème de Cauchy (théorème de Cauchy-Lipschitz dans sa version linéaire). Retenons pour le moment que l'on peut facilement exprimer les solutions d'un tel système en réduisant la matrice A.

1 - Résolution de $X' = AX$ lorsque $A$ est diagonalisable

Soient $A \in \mathcal{M}_n(\mathbb{K})$ une matrice diagonalisable et $P \in \mathrm{GL}_n(\mathbb{K})$ telle que $D = P^{-1}AP = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$.

$$
X^{\prime} = A X \iff X^{\prime} = P D P^{-1} X \iff P^{-1} X^{\prime} = D P^{-1} X \iff Y^{\prime} = D Y \text { avec } Y = P^{-1} X
$$

Ainsi, pour tout $i \in [1, n]$, $y_i'(t) = \lambda_i y_i(t)$ donc $y_i(t) = C_i e^{\lambda_i t}$ avec $C_i \in \mathbb{R}$. D'où le résultat suivant :

$$
X (t) = P Y (t) = P \left[ \begin{array}{c} C_{1} \mathrm{e}^{\lambda_{1} t} \\ \vdots \\ C_{n} \mathrm{e}^{\lambda_{n} t} \end{array} \right] = C_{1} \mathrm{e}^{\lambda_{1} t} X_{1} + \dots + C_{n} \mathrm{e}^{\lambda_{n} t} X_{n}
$$

Les solutions s'écrivent comme des combinaisons linéaires des solutions $t \mapsto e^{\lambda t} X$ où X est un vecteur propre associé à la valeur propre $\lambda$.

Théorème 6.34

Soit $A \in \mathcal{M}_{n}(\mathbb{C})$ une matrice diagonalisable. Il existe alors une base $(X_{1}, \ldots, X_{n})$ de vecteurs propres associés aux valeurs propres $\lambda_{1}, \ldots, \lambda_{n}$, éventuellement multiples.

Les solutions de l'équation $X' = AX$ sont de la forme :

$$
X (t) = C_{1} \mathrm{e}^{\lambda_{1} t} X_{1} + \dots + C_{n} \mathrm{e}^{\lambda_{n} t} X_{n} \quad \text {avec} \quad C_{1}, \ldots , C_{n} \in \mathbb {K}
$$

On notera qu'il est inutile de calculer $P^{-1}$ pour déterminer X. De plus, pour une matrice diagonalisable dans $\mathcal{M}_{n}(\mathbb{C})$ seulement, il suffit d'extraire les parties réelle et imaginaire pour trouver les solutions réelles.

### Exercice 8

Résoudre les systèmes :

$$
\left\{ \begin{array}{l} x_{1}^{\prime} = 3 x_{1} - 2 x_{2} \\ x_{2}^{\prime} = -x_{1} + 2 x_{2} \end{array} \right. \quad \mathrm{et} \quad \left\{ \begin{array}{l} x_{1}^{\prime} = x_{1} + 2 x_{2} \\ x_{2}^{\prime} = -x_{1} + 3 x_{2} \end{array} \right.
$$

2 - Résolution de $X' = AX$ lorsque $A$ est trigonalisable

On notera que cela est toujours possible, quitte à travailler dans $\mathcal{M}_{n}(\mathbb{C})$.

Supposons que $A = P T P^{-1}$ avec $T = \begin{bmatrix} \lambda_{1} & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & \lambda_{n} \end{bmatrix}$. Avec les notations précédentes,

<!-- p. 16 -->
$$
Y^{\prime} (t) = P^{-1} X^{\prime} (t) = T Y (t) \Longleftrightarrow \left\{ \begin{array}{c} y_{1}^{\prime} (t) = \lambda_{1} y_{1} (t) + t_{12} y_{2} (t) + \dots + t_{1, n} y_{n} (t) \\ y_{2}^{\prime} (t) = \lambda_{2} y_{2} (t) + \dots + t_{2, n} y_{n} (t) \\ \vdots \\ y_{n}^{\prime} (t) = \lambda_{n} y_{n} (t) \end{array} \right.
$$

On détermine alors $y_{n}$ puis on remonte... On calcule ensuite $X = PY$ (il est toujours inutile de calculer $P^{-1}$ ).

3 – Application aux équations différentielles linéaires scalaires d'ordre 2

L'étude des systèmes différentiels est en partie motivée par le fait que toute équation différentielle linéaire scalaire d'ordre n se ramène, au moyen de l'équivalence suivante, à un système différentiel linéaire d'ordre 1 :

$$
x^{(n)} = a_{0} x + a_{1} x^{\prime} + \dots + a_{n - 1} x^{(n - 1)} \iff X^{\prime} = A X \text {avec} X = \left[ \begin{array}{c} y \\ y^{\prime} \\ \vdots \\ y^{(n - 1)} \end{array} \right] \text {et} A = \left[ \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ 0 & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ 0 & \dots & 0 & 0 & 1 \\ a_{0} & a_{1} & \dots & \dots & a_{n - 1} \end{array} \right]
$$

On cherchera seulement à résoudre l’équation différentielle linéaire d’ordre 2 à coefficients constants suivante :

$$
a x^{\prime \prime} + b x^{\prime} + c x = 0 (a \neq 0)
$$

Commençons par vectorialiser l'équation pour se ramener à une équation d'ordre 1. Posons pour cela $X = \begin{bmatrix} x \\ x' \end{bmatrix}$.

$$
\left[ \begin{array}{c} x^{\prime} \\ x^{\prime \prime} \end{array} \right] = \left[ \begin{array}{cc} 0 & 1 \\ -c / a & -b / a \end{array} \right] \left[ \begin{array}{c} x \\ x^{\prime} \end{array} \right], \quad \text {soit} \quad X^{\prime} = A X \quad \text {avec} \quad A = \left[ \begin{array}{cc} 0 & 1 \\ -c / a & -b / a \end{array} \right]
$$

Les valeurs propres de A ne sont rien d'autres que les racines de l'équation (caractéristique!) $ar^{2} + br + c = 0$. Sans aucune surprise, trois cas sont envisageables.

(i) Si $A$ admet deux valeurs propres réelles $\lambda_{1}$ et $\lambda_{2}$ distinctes, $A$ est diagonalisable.

Il existe alors $P \in \mathrm{GL}_{2}(\mathbb{R})$ telle que $A = PDP^{-1}$ avec $D = \mathrm{diag}(\lambda_{1}, \lambda_{2})$.

$$
X (t) = \left[ \begin{array}{c} x (t) \\ x^{\prime} (t) \end{array} \right] = C_{1} \mathrm{e}^{\lambda_{1} t} X_{1} + C_{2} \mathrm{e}^{\lambda_{2} t} X_{2}
$$

x est donc combinaison linéaire de $t \mapsto e^{\lambda_{1}t}$ et de $t \mapsto e^{\lambda_{2}t}$.

(ii) Si $A$ admet deux valeurs propres complexes non réelles conjuguées $\lambda$ et $\lambda$, $A$ est diagonalisable. On peut donc écrire $x(t) = C_1 \mathrm{e}^{\lambda t} + C_2 \mathrm{e}^{\bar{\lambda} t}$ avec $(C_1, C_2) \in \mathbb{C}^2$. Écrivons $\lambda$ sous la forme $\alpha + i\beta$ avec $\beta \neq 0$. Comme les solutions recherchées sont réelles, on a, en particulier :

$$
x (0) = C_{1} + C_{2} \in \mathbb {R}; \quad x \left(\frac {\pi}{2 \beta}\right) = i \mathrm{e}^{\frac {\alpha \pi}{2 \beta}} (C_{1} - C_{2}) \in \mathbb {R}
$$

Ce qui conduit à $C = C_{1} = \overline{C_{2}}$, puis :

$$
x (t) = \mathrm{e}^{\alpha t} \left(C \mathrm{e}^{i \beta t} + \overline {{C \mathrm{e}^{i \beta t}}}\right) = 2 \mathrm{e}^{\alpha t} \operatorname{Re} \left(C \mathrm{e}^{i \beta t}\right) = \mathrm{e}^{\alpha t} \left(c_{1} \cos (\beta t) + c_{2} \sin (\beta t)\right) \quad \left(c_{1}, c_{2}\right) \in \mathbb {R}^{2}
$$

x est ainsi une combinaison linéaire (à coefficients réels) de $t \mapsto e^{\alpha t} \cos(\beta t)$ et $t \mapsto e^{\alpha t} \sin(\beta t)$.

### Exercice 9

| À quelle(s) condition(s) sur $\alpha$ et $\beta$ les solutions obtenues sont-elles bornées sur $\mathbb{R}_{+}$ ?

<!-- p. 17 -->
(iii) Si $A$ admet une valeur propre double $\lambda$, $A$ n'est pas diagonalisable.

En effet, $A$ serait alors semblable donc égale à $\lambda I_{2}$ ce qui n'est pas possible au vu de la forme de $A$. Elle est cependant trigonalisable! Il existe même $P \in \mathrm{GL}_{2}(\mathbb{R})$ telle que $T = P^{-1}AP$ avec $T = \begin{bmatrix} \lambda & 1 \\ 0 & \lambda \end{bmatrix}$.

$$
X^{\prime} = A X \iff X^{\prime} = P T P^{-1} X \iff P^{-1} X^{\prime} = T P^{-1} X \iff Y^{\prime} = T Y \text { avec } Y = P^{-1} X
$$

Le nouveau système obtenu est alors de la forme :

$$
\left\{ \begin{array}{l} y_{1}^{\prime} (t) = \lambda y_{1} (t) + y_{2} (t) \\ y_{2}^{\prime} (t) = \lambda y_{2} (t) \end{array} \right.
$$

On trouve alors $y_{2}(t)=c_{1}\mathrm{e}^{\lambda t}$ puis $y_{1}^{\prime}(t)=\lambda y_{1}(t)+c_{1}\mathrm{e}^{\lambda t}$ donc $y(t)=(c_{1}t+c_{2})\mathrm{e}^{\lambda t}$. En conclusion, x est une combinaison linéaire de $t\mapsto e^{\lambda t}$ et $t\mapsto t\mathrm{e}^{\lambda t}$.

## L20 p. 3, lignes 118-140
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

## L20 p. 7, lignes 287-305
$A$ n'est pas diagonalisable;

4. Si $\chi_A(X)$ est scindé et $\forall \lambda \in \mathrm{Sp}(A)$, $\dim(E_{\lambda}(A)) = n - \mathrm{rg}(\lambda I_n - A) = m_{\lambda}$ :

$A$ est diagonalisable; on cherche une base de chaque $E_{\lambda}(A)$ en résolvant $AX = \lambda X$;

comme en 2., on forme $P$ par concatenation des bases des $E_{\lambda}(A)$, $\lambda \in \mathrm{Sp}(A)$; on conclut.

5. Si $A = PDP^{-1}$, avec $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^k P^{-1}$,

avec $D^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k)$; ainsi $A^k$ est diagonalisable dans la même base que $A$.

### 2.2 Trigonalisation d'un endomorphisme

Définition 6. (endomorphisme trigonalisable)

On dit que f est trigonalisable ssi il existe une base B de E telle que  $\text{Mat}_{\mathcal{B}}(f)$  est triangulaire.

### Théorème 6. (condition nécessaire et suffisante de trigonalisabilité)

## L21 p. 10, lignes 539-581
### 3.1. Matrice diagonalisable

Définition 3.

Soit $A \in M_n(\mathbb{K})$. On dit que $A$ est diagonalisable sur $\mathbb{K}$ s'il existe une matrice $P \in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit une matrice diagonale.

Il y a beaucoup d'intérêt à se ramener à une matrice diagonale. Voici juste une application.

Exemple 14.

Soient

$$
A = \left( \begin{array}{cc} 1 & 2 \\ 3 & -4 \end{array} \right) \qquad P = \left( \begin{array}{cc} 1 & 1 \\ -3 & \frac {1}{2} \end{array} \right) \qquad P^{-1} = \left( \begin{array}{cc} \frac {1}{7} & -\frac {2}{7} \\ \frac {6}{7} & \frac {2}{7} \end{array} \right).
$$

Alors

$$
D = P^{-1} A P = \left( \begin{array}{cc} - 5 & 0 \\ 0 & 2 \end{array} \right) \qquad \text {donc} \qquad D^{k} = \left( \begin{array}{cc} (-5)^{k} & 0 \\ 0 & 2^{k} \end{array} \right).
$$

La matrice D étant diagonale, la matrice A est diagonalisable. Calculons maintenant $A^{k}$.

Comme $D = P^{-1}AP$ alors $A = PDP^{-1}$, donc

$$
A^{k} = (P D P^{-1})^{k} = \underbrace {(P D P^{-1}) (P D P^{-1}) \cdots (P D P^{-1})}_{k \text {occurrences}} = P D^{k} P^{-1}.
$$

D'où

$$
A^{k} = \left( \begin{array}{cc} \frac {6}{7} \times 2^{k} + \frac {1}{7} \times (-5)^{k} & \frac {2}{7} \times 2^{k} - \frac {2}{7} \times (-5)^{k} \\ \frac {3}{7} \times 2^{k} - \frac {3}{7} \times (-5)^{k} & \frac {1}{7} \times 2^{k} + \frac {6}{7} \times (-5)^{k} \end{array} \right).
$$

### 3.2. Un critère pour diagonaliser

Comment trouver cette matrice P qui permet de diagonaliser?

Nous allons donner une méthode sous l'hypothèse que la matrice admette n valeurs propres distinctes. Nous verrons des critères plus puissants dans les chapitres suivants.

<!-- p. 11 -->

## L25 p. 9, lignes 235-257
1. Une matrice est semblable à elle-même.

2. Si $A$ et $B$ sont semblables, alors $B$ et $A$ sont semblables.

3. Si $A$ et $B$ sont semblables et si $B$ et $C$ sont semblables, alors $A$ et $C$ sont semblables.

Remarque : Le calcul : $\forall \lambda \in \mathbb{K}$, $\forall P \in \mathrm{GL}_n(\mathbb{K})$, $P(\lambda I_n)P^{-1} = \lambda I_n$ montre que la seule matrice semblable à une matrice d'homothétie est elle-même.

### Réduction d'une matrice carrée

Définition : Puissances successives d'une matrice —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée d'ordre n. On définit les puissances successives de A par récurrence :

$$
\boxed {\left\{ \begin{array}{l l} A^{0} = I_{n} \\ \forall k \in \mathbb {N}, A^{k + 1} = A A^{k} \end{array} \right.}
$$

Définition : Polynômes d'une matrice —. Soit $P \in K[X]$ un polynôme à coefficients dans K : $P = a_{p}X^{p} + a_{p-1}X^{p-1} + \cdots + a_{1}X + a_{0}$. On définit pour toute matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ la matrice $P(A) \in \mathcal{M}_{n}(\mathbb{K})$ par :

$$
\boxed {P (A) = a_{p} A^{p} + a_{p - 1} A^{p - 1} + \dots + a_{1} A + a_{0} I_{n}}
$$

Vocabulaire : Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit qu'un polynôme $P \in \mathbb{K}[X]$ est un polynôme annulateur de $A$ lorsque $P(A) = 0$.

## L25 p. 19, lignes 410-552
$$
\begin{array}{l l} f (u_{3}) = -2 u_{1} + u_{2} + u_{3} & \Leftrightarrow \left( \begin{array}{ccc} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} 1 \\ 1 \\ -2 \end{array} \right) + \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \\ & \Leftrightarrow x - 3 y - z = 1. \end{array}
$$

On peut choisir $u_3 = (2,0,1)$. $u_3 \notin P$, donc $\mathcal{B} = (u_1, u_2, u_3)$ est bien une base de $\mathbb{R}^3$. Par construction, la matrice représentant $f$ dans $\mathcal{B}$ est $T$.
Ainsi $A$ et $T$ sont semblables.

### Comment utiliser la réduction d'une matrice pour en calculer les puissances

☐ Méthode 4.10.— On trouve une matrice $P \in \mathrm{GL}_{n}(\mathbb{K})$ telle que $P^{-1}MP = D$, où D est diagonale, à défaut triangulaire. Alors (par une récurrence facile): $\forall k \in N, M^{k} = PD^{k}P^{-1}.$

Mise en œuvre : de l'exercice 4.28 à l'exercice 4.30.

Example : Calculer $A^{n}$ pour $A = \left( \begin{array}{ccc} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{array} \right)$ et $n \in N^{*}$.

$$
\cdot \chi_{A} (X) = \left| \begin{array}{ccc} X & -1 & 0 \\ -1 & X & -1 \\ -1 & -1 & X - 1 \end{array} \right| \stackrel {{C_{1} \leftarrow C_{1} - C_{2}}} {{=}} \left| \begin{array}{ccc} X + 1 & -1 & 0 \\ -1 - X & -X & -1 \\ 0 & -1 & X - 1 \end{array} \right| = (X + 1) \left| \begin{array}{ccc} 1 & -1 & 0 \\ -1 & X & -1 \\ 0 & -1 & X - 1 \end{array} \right|
$$

$$
\stackrel {L_{2} \leftarrow L_{2} + L_{1}} {=} (X + 1) \left| \begin{array}{ccc} 1 & -1 & 0 \\ 0 & X - 1 & -1 \\ 0 & -1 & X - 1 \end{array} \right| = X (X + 1) (X - 2).
$$

$$
\triangleright (x, y, z) \in E_{0} (A) \Leftrightarrow \left\{ \begin{array}{c} y = 0 \\ x + z = 0 \\ x + y + z = 0 \end{array} \right. \Leftrightarrow \left\{ \begin{array}{c} y = 0 \\ x + z = 0 \end{array} \right., \text {donc} E_{0} (A) = \mathbb {R} (1, 0,-1).
$$

$$
\triangleright (x, y, z) \in E_{-1} (A) \Leftrightarrow \left\{ \begin{array}{c} x + y = 0 \\ x + y + z = 0 \\ x + y + 2 z = 0 \end{array} \right. \Leftrightarrow \left\{ \begin{array}{c} x + y = 0 \\ z = 0 \end{array} \right., \text {donc} E_{-1} (A) = \mathbb {R} (1,-1, 0).
$$

$\triangleright (x,y,z)\in E_2(A)\Leftrightarrow \left\{ \begin{array}{ll} - 2x + y = 0\\ x - 2y + z = 0\\ x + y - z = 0 \end{array} \right.\Leftrightarrow \left\{ \begin{array}{l}y = 2x\\ z = 3x \end{array} \right.,\text{donc }E_{2}(A) = \mathbb{R}(1,2,3).$

$\triangleright$ Si on pose $P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & -1 & 2 \\ -1 & 0 & 3 \end{pmatrix}$ et $D = \begin{pmatrix} 0 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$, alors $A = PDP^{-1}$, puis, pour tout entier naturel $n$, $A^n = PD^n P^{-1}$.

$\triangleright$ On a $D^n = \begin{pmatrix} 0 & 0 & 0 \\ 0 & (-1)^n & 0 \\ 0 & 0 & 2^n \end{pmatrix}$ et $P^{-1} = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} & -\frac{1}{2} \\ \frac{1}{3} & -\frac{2}{3} & \frac{1}{3} \\ \frac{1}{6} & \frac{1}{6} & \frac{1}{6} \end{pmatrix}$, donc, après calculs:

$$
\forall n \in \mathbb {N}^{*}, A^{n} = \frac {1}{6} \left( \begin{array}{ccc} 2 (-1)^{n} + 2^{n} & -4 (-1)^{n} + 2^{n} & 2 (-1)^{n} + 2^{n} \\ 2 (-1)^{n + 1} + 2^{n + 1} & -4 (-1)^{n + 1} + 2^{n + 1} & 2 (-1)^{n + 1} + 2^{n + 1} \\ 3 \times 2^{n} & 3 \times 2^{n} & 3 \times 2^{n} \end{array} \right).
$$

106

<!-- p. 20 -->
## Comment trouver, à l'aide d'une méthode matricielle, les suites numériques $(u_{n})$ vérifiant une relation de récurrence linéaire à deux pas

Méthode 4.11.— Le problème est de trouver toutes les suites numériques $(u_{n})_{n\in\mathbb{N}}$ telles que :

$$
\forall n \in \mathbb {N}, u_{n + 2} + a u_{n + 1} + b u_{n} = k
$$

- L'application $\varphi$ de l'ensemble des suites numériques dans lui-même associant à la suite $u = (u_n)_{n \in \mathbb{N}}$ la suite $v = (v_n)_{n \in \mathbb{N}}$ telle que :

$$
\forall n \in \mathbb {N}, v_{n} = u_{n + 2} + a u_{n + 1} + b u_{n}
$$

est une application linéaire, donc le problème est l'équation linéaire $\varphi(u)=k$.

- On commence donc par résoudre l'équation homogène $\varphi(u) = \tilde{0}$, où $\tilde{0}$ désigne la suite nulle. Si $(u_n)$ est solution, pour tout $n: \binom{u_{n+1}}{u_{n+2}} = \begin{pmatrix} 0 & 1 \\ -b & -a \end{pmatrix} \binom{u_n}{u_{n+1}}$. Si on pose $A = \begin{pmatrix} 0 & 1 \\ -b & -a \end{pmatrix}$ et $U_n = \binom{u_n}{u_{n+1}}$, alors $U_{n+1} = AU_n$, puis (par une récurrence facile) $U_n = A^n U_0$, et on est ramené au calcul des puissances de $A$.

- On cherche, ensuite, une solution particulière de $\varphi(u) = k$ parmi les suites constantes, puis, en cas d'échec, parmi les suites linéaires $(C n)_{n \in \mathbb{N}}$ et, en dernier recours, parmi les suites $(P(n))_{n \in \mathbb{N}}$, où $P$ est un polynôme de petit degré.

- Les suites cherchées sont les sommes de la solution particulière et des solutions de l'équation homogène.

### Mise en œuvre : exercice 4.30.

Exemple : Trouver toutes les suites numériques $(u_{n})_{n\in\mathbb{N}}$ telles que :

$$
\forall n \in \mathbb {N}, u_{n + 2} - 3 u_{n + 1} + 2 u_{n} = 5.
$$

$\triangleright$ Recherchons d'abord les suites $(u_n)_{n\in \mathbb{N}}$ telles que: $\forall n\in \mathbb{N}$, $u_{n + 2} - 3u_{n + 1} + 2u_n = 0$.

Posons: $U_{n} = \left( \begin{array}{c}u_{n}\\ u_{n + 1} \end{array} \right)$ et $A = \left( \begin{array}{cc}0 & 1\\ -2 & 3 \end{array} \right)$, on a: $U_{n + 1} = AU_n$, d'où $U_{n} = A^{n}U_{0}$.

$\chi_A(X) = (X - 2)(X - 1)$.

$(x,y)\in E_{1}(A)\Leftrightarrow x-y=0,\ \text{donc }E_{1}(A)=\mathbb{R}(1,1).$

$(x,y)\in E_{2}(A)\Leftrightarrow-2x+y=0,\mathrm{~donc~}E_{2}(A)=\mathbb{R}(1,2).$

Posons $P = \left( \begin{array}{cc} 1 & 1 \\ 1 & 2 \end{array} \right)$, on a: $D = \left( \begin{array}{cc} 1 & 0 \\ 0 & 2 \end{array} \right) = P^{-1}AP$, d'où $A^{n} = PD^{n}P^{-1}$, avec :

$$
D^{n} = \left( \begin{array}{cc} 1 & 0 \\ 0 & 2^{n} \end{array} \right) \text {et} P^{-1} = \left( \begin{array}{cc} 2 & -1 \\ -1 & 1 \end{array} \right).
$$

$A^n = \left( \begin{array}{ll}1 & 1\\ 1 & 2 \end{array} \right)\left( \begin{array}{ll}1 & 0\\ 0 & 2^n \end{array} \right)\left( \begin{array}{ll}2 & -1\\ -1 & 1 \end{array} \right) = \left( \begin{array}{ll}2 - 2^n & 2^n -1\\ 2 - 2^{n + 1} & 2^{n + 1} - 1 \end{array} \right).$

$U_{n} = \left( \begin{array}{c}u_{n}\\ u_{n + 1} \end{array} \right) = \left( \begin{array}{cc}2 - 2^{n} & 2^{n} - 1\\ 2 - 2^{n + 1} & 2^{n + 1} - 1 \end{array} \right)\left( \begin{array}{c}u_{0}\\ u_{1} \end{array} \right)$ et, par suite, $u_{n} = (2 - 2^{n})u_{0} + (2^{n} - 1)u_{1}$

L'ensemble des suites vérifiant : $\forall n\in\mathbb{N}, u_{n+2}-3u_{n+1}+2u_n=0$ est :

$$
\left\{\left. (\alpha (2 - 2^{n}) + \beta (2^{n} - 1)\right)_{n \in \mathbb {N}}, (\alpha , \beta) \in \mathbb {R}^{2} \right\}.
$$

$\triangleright$ Recherchons maintenant une suite particulière vérifiant: $\forall n\in\mathbb{N}$, $u_{n+2}-3u_{n+1}+2u_n=5$. Il n'y a aucune suite constante satisfaisante. Cherchons une suite linéaire $(C n)_{n\in\mathbb{N}}$ qui soit solution: on trouve facilement $C=-5$.

<!-- p. 21 -->
Finalement, l'ensemble des suites vérifiant : $\forall n\in\mathbb{N}$, $u_{n+2}-3 u_{n+1}+2 u_n=5$ est : $\left\{(-5n+\alpha(2-2^n)+\beta(2^n-1))_{n\in\mathbb{N}}, (\alpha,\beta)\in\mathbb{R}^2\right\}$.

- Comment trouver, à l'aide d'une méthode matricielle, les suites numériques $(u_{n})$ vérifiant une relation de récurrence linéaire d'ordre p

Méthode 4.12.— On dit que la suite numérique  $(u_{n})_{n\geq n_{0}}$  vérifie une relation de récurrence linéaire d'ordre p à coefficients constants lorsqu'il existe un p-uplet  $(a_{0}, a_{1}, \ldots, a_{p-1})$  fixé d'éléments de K tel que:

$\forall n \geq n_{0}, u_{n+p} = a_{p-1}u_{n+p-1} + a_{p-2}u_{n+p-2} + \cdots + a_{1}u_{n+1} + a_{0}u_{n}$  ( $\star$ ).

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

- si l'endomorphisme (la matrice) n'est pas de rang $n$, alors 0 est valeur propre et, d'après le théorème du rang, le sous-espace propre associé est de dimension $n - r$, $r$ étant le rang de l'endomorphisme (la matrice);

## L27 p. 6, lignes 297-435
Soit $A\in \mathbf{M}_4(\mathbb{R})$ telle que:

$$
A^{3} - 2 A^{2} - A + 2 \mathrm{I}_{4} = 0.
$$

Montrer que $A$ est diagonalisable dans $\mathbf{M}_4(\mathbb{R})$.

### Méthode

Pour résoudre une équation matricielle, comme par exemple :

$$
B^{2} = A,
$$

où A est donnée et B inconnue

- Lorsque les valeurs propres et les vecteurs propres sont calculables, appliquer la CNS de diagonalisabilité.

- Lorsque $A$ satisfait une équation, appliquer la CNS de diagonalisabilité faisant intervenir un polynôme annulateur.

→ Exercices 4.1 à 4.5, 4.9, 4.11 à 4.13, 4.16, 4.17,

4.19, 4.21 à 4.25, 4.32, 4.34 à 4.36

$$
A = \left( \begin{array}{cc} 1 & 1 \\ 0 & 2 \end{array} \right).
$$

donc $P$ est scindé simple sur $\mathbb{R}$.

D'après le cours, on conclut que $A$ est diagonalisable dans $\mathbf{M}_4(\mathbb{R})$.

### Exemple

$$
P = (X - 1) (X^{2} - X - 2) = (X - 1) (X + 1) (X - 2),
$$

Le polynôme $P = \mathrm{X}^3 - 2\mathrm{X}^2 - \mathrm{X} + 2$ de $\mathbb{R}[\mathrm{X}]$ est annulateur de $A$ et on remarque que 1 est zéro de $P$, d'où :

Remarquons que l'ordre (4) de la matrice A n'a rien à voir, a priori, avec le degré (3) d'un polynôme annulateur de A.

Trouver toutes les matrices $B \in \mathbf{M}_2(\mathbb{R})$ telles que $B^2 = A$, où :

Essayer d'utiliser, si c'est possible, une diagonalisation de A, pour se ramener à une équation $C^{2} = D$, où D est diagonale et C inconnue. Avant de résoudre $C^{2} = D$, on peut souvent préciser la forme de C, en utilisant le fait que C et D commutent.

→ Exercices 4.6, 4.10

### a) Réduction de $A$ :

La matrice A est triangulaire (supérieure), donc ses vp se lisent sur la diagonale, ce sont 1 et 2.

Puisque A est carrée d'ordre 2 et que A admet deux vp distinctes, on déduit, d'après le cours, que est diagonalisable dans $\mathbf{M}_{2}(\mathbb{R})$.

On a, pour tout $X = \begin{pmatrix} x \\ y \end{pmatrix} \in \mathbf{M}_{2,1}(\mathbb{R})$ :

$$
\bullet \quad X \in \operatorname{SEP} (A, 1) \Longleftrightarrow A X = X \Longleftrightarrow \left\{ \begin{array}{l} x + y = x \\ 2 y = y \end{array} \Longleftrightarrow y = 0, \right.
$$

donc SEP $(A,1)$ admet pour base $(V_{1})$, où $V_{1} = \binom{1}{0}$

<!-- p. 7 -->
### Méthode

Pour étudier le commutant d'une matrice $A$ de $\mathbf{M}_n(K)$

$$
\bullet \quad X \in \operatorname{SEP} (A, 2) \Longleftrightarrow A X = 2 X \Longleftrightarrow \left\{ \begin{array}{l} x + y = 2 x \\ 2 y = 2 y \end{array} \Longleftrightarrow x = y, \right.
$$

donc SEP $(A,2)$ admet pour base $(V_{2})$, où $V_{2} = \binom{1}{1}$.

En notant $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $D = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, la matrice P est inversible et on a $A = PDP^{-1}$.

b) Transformation de l'équation :

Pour toute matrice $B \in \mathbf{M}_2(\mathbb{R})$, en notant $E = P^{-1}BP$ de sorte que $B = PEP^{-1}$, on a :

$$
\begin{array}{r l} B^{2} = A \Longleftrightarrow (P E P^{-1})^{2} = P D P^{-1} \\ & \Longleftrightarrow P E^{2} P^{-1} = P D P^{-1} \Longleftrightarrow E^{2} = D. \end{array}
$$

c) Utilisation d'une commutation :

Si une matrice $E$ de $\mathbf{M}_2(\mathbb{R})$ vérifie $E^2 = D$, alors $E$ commute avec $D$, car: $DE = E^2 E = E^3 = EE^2 = ED$.

En notant $E = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$, on a :

$$
D E = E D \Longleftrightarrow \left( \begin{array}{cc} 1 & 0 \\ 0 & 2 \end{array} \right) \left( \begin{array}{cc} x & y \\ z & t \end{array} \right) = \left( \begin{array}{cc} x & y \\ z & t \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & 2 \end{array} \right) \Longleftrightarrow \left\{ \begin{array}{l} y = 0 \\ z = 0 \end{array} \right.
$$

On a donc $E = \begin{pmatrix} x & 0 \\ 0 & t \end{pmatrix}$, où $(x, t) \in \mathbb{R}^{2}$, c'est-à-dire que E est diagonale. On a alors :

$$
E^{2} = D \Longleftrightarrow \left( \begin{array}{cc} x^{2} & 0 \\ 0 & t^{2} \end{array} \right) = \left( \begin{array}{cc} 1 & 0 \\ 0 & 2 \end{array} \right) \Longleftrightarrow \left\{ \begin{array}{l} x^{2} = 1 \\ y^{2} = 2 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} x = \pm 1 \\ t = \pm \sqrt {2}, \end{array} \right.
$$

où les deux ± sont indépendants.

d) Résolution de l'équation proposée :

Les solutions de l'équation $B^{2} = A$, d'inconnue B, sont les $B = PEP^{-1}$, où P a été définie plus haut et où E est l'une des quatre matrices diagonales de termes diagonaux $\pm1$ et $\pm\sqrt{2}$.

L'équation proposée admet exactement quatre solutions, l'une d'elles est par exemple :

$$
B_{1} = P E_{1} P^{-1} = \left( \begin{array}{cc} 1 & 1 \\ 0 & 1 \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & \sqrt {2} \end{array} \right) \left( \begin{array}{cc} 1 & -1 \\ 0 & 1 \end{array} \right) = \left( \begin{array}{cc} 1 & \sqrt {2} - 1 \\ 0 & \sqrt {2} \end{array} \right).
$$

On peut contrôler : $B_{1}^{2}=\begin{pmatrix}1&\sqrt{2}-1\\0&\sqrt{2}\end{pmatrix}^{2}=\begin{pmatrix}1&1\\0&2\end{pmatrix}=A.$

Essayer, lorsque $A$ est diagonale ou diagonalisable, de se ramener à des calculs sur les éléments ou à des calculs par blocs

→ Exercise 4.39

© Dunod. Toute reproduction non autorisée est un délit

<!-- p. 8 -->
### Exemple

Déterminer le commutant de la matrice

$$
A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{array} \right)
$$

dans $\mathbf{M}_3(\mathbb{R})$.

ou encore :

### Méthode

$$
A^{2} (A - \mathrm{I}_{3})^{4} = 0.
$$

## L27 p. 8, lignes 439-481
Soit $A\in \mathbf{M}_3(\mathbb{C})$ telle que:

### Méthode

Montrer : $A^{3}(A - \mathrm{I}_{3})^{3} = 0.$

Pour résoudre une question faisant intervenir la trigonalisabilité

La matrice $A$ est déjà diagonale.

Pour étudier une équation matricielle dans un contexte de polynômes de matrices carrées

Soit $M \in \mathbf{M}_{3}(\mathbb{R})$. Décomposons M en blocs: $M = \begin{pmatrix} X & Y \\ Z & T \end{pmatrix}$, où $X \in \mathbf{M}_{2}(\mathbb{R})$, $Y \in \mathbf{M}_{2,1}(\mathbb{R})$, $Z \in \mathbf{M}_{1,2}(\mathbb{R})$, $T \in \mathbf{M}_{1}(\mathbb{R})$.

$$
\Longleftrightarrow \left( \begin{array}{cc} X & Y \\ 2 Z & 2 T \end{array} \right) = \left( \begin{array}{cc} X & 2 Y \\ Z & 2 T \end{array} \right) \Longleftrightarrow \left\{ \begin{array}{l} Y = 0 \\ Z = 0 \end{array} \right..
$$

$$
\Big \{\left( \begin{array}{cc} X & 0 \\ 0 & T \end{array} \right) ; X \in \mathbf {M}_{2} (\mathbb {R}), T \in \mathbf {M}_{1} (\mathbb {R}) \Big \}
$$

$$
\mathrm{Ona:}
$$

$$
\Big \{\left( \begin{array}{ccc} a & b & 0 \\ c & d & 0 \\ 0 & 0 & t \end{array} \right) ; (a, b, c, d, t) \in \mathbb {R}^{5} \Big \}.
$$

$$
A M = M A \iff \left( \begin{array}{cc} \mathrm{I}_{2} & 0 \\ 0 & 2 \end{array} \right) \left( \begin{array}{cc} X & Y \\ Z & T \end{array} \right) = \left( \begin{array}{cc} X & Y \\ Z & T \end{array} \right) \left( \begin{array}{cc} \mathrm{I}_{2} & 0 \\ 0 & 2 \end{array} \right)
$$

On conclut que le commutant de $A$ dans $\mathbf{M}_3(\mathbb{R})$ est :

Essayer de faire intervenir une diagonalisation ou une trigonalisation.

→ Exercices 4.11 à 4.13, 4.19, 4.24, 4.25

En notant $B = A(A - \mathrm{I}_3)$, on a, puisque $A$ et $A - \mathrm{I}_3$ commutent :

$$

## L27 p. 9, lignes 504-522
### Méthode

Pour étudier une ma-trice carrée satisfaisant une équation

### Exemple

Soient $n \in N^{*}$, $A \in \mathbf{M}_{n}(\mathbb{C})$ telle que $A^{3} = I_{n}$. Montrer que A est diagonalisable dans $\mathbf{M}_{n}(\mathbb{C})$.

### Méthode

Pour étudier une ma-trice $A$ de $\mathbf{M}_{n}(\mathbb{R})$ qui annule un polynôme $P$ de $\mathbb{R}[\mathrm{X}]$ non scindé sur $\mathbb{R}$

Puisque $N \in \mathbf{M}_n(\mathbb{C})$, $N$ est trigonalisable dans $\mathbf{M}_n(\mathbb{C})$ d'après le cours.

D'autre part, $N$ est nilpotente, donc $\mathrm{Sp}_{\mathbb{C}}(N) = \{0\}$.

Il existe donc $P \in \mathbf{GL}_n(\mathbb{C})$ et $T \in \mathbf{T}_{n,s}(\mathbb{C})$ à termes diagonaux tous nuls, telles que $N = PTP^{-1}$. On déduit :

$$

## L27 p. 9, lignes 536-563
Le polynôme $P = \mathrm{X}^3 - 1$ est annulateur de $A$ et on a

$$
P = (\mathrm{X} - 1) (\mathrm{X} - \mathrm{j}) (\mathrm{X} - \mathrm{j}^{2}),
$$

donc P est scindé sur C, donc, d'après le cours, que A est diagonalisable dans $\mathbf{M}_{n}(\mathbb{C})$.

Essayer d'utiliser une diagonalisation ou une trigonalisation de $A$ dans $\mathbf{M}_{n}(\mathbb{C})$, puis de revenir aux réels.

© Dunod. Toute reproduction non autorisée est un délit

<!-- p. 10 -->
### Exemple

Soient $n \in \mathbb{N}^*$, $A \in \mathbf{M}_n(\mathbb{R})$ telle que $A^2 = -\mathrm{I}_n$.

Montrer :

$n$ est pair, $\operatorname{tr}(A) = 0$, $\det (A) = 1$.

### Méthode

Pour obtenir des renseignements, par exemple sur la trace ou le déterminant, d'une ma-trice $A$ de $\mathbf{M}_{n}(K)$, lors-qu'on dispose d'un polynôme $P$ annulateur de $A$

### Exemple

Soit $A\in \mathbf{M}_3(\mathbb{R})$ telle que:

## L27 p. 10, lignes 567-607
$$

Montrer :

$$
\operatorname{tr} (A) \in \{6, 9, 1 2, 1 5 \}.
$$

### Méthode

Pour calculer les puissances d'une matrice carrée

Le polynôme $P = \mathrm{X}^2 + 1$ est annulateur de $A$ et on a :

$$
P = (X - i) (X + i),
$$

donc $P$ est scindé simple sur $\mathbb{C}$, donc, d'après le cours, $A$ est diagonalisable dans $\mathbf{M}_{n}(\mathbb{C})$ et $\mathrm{Sp}_{\mathbb{C}}(A) \subset \{-\mathrm{i}, \mathrm{i}\}$.

Comme $A$ est réelle, il en résulte que les vp complexes de $A$ sont i et $-\mathrm{i}$ avec le même ordre de multiplicité, donc $n$ est pair, $n = 2p$, $p \in \mathbb{N}^*$ et $A$ est semblable, dans $\mathbf{M}_n(\mathbb{C})$, à la matrice diagonale $D$ de termes diagonaux i ( $p$ fois) et $-\mathrm{i}$ ( $p$ fois).

On déduit : $\operatorname{tr}(A)=\operatorname{tr}(D)=p\mathrm{i}+p(-\mathrm{i})=0,$

$$
\mathrm{et:} \quad \det (A) = \det (D) = \mathrm{i}^{p} (-\mathrm{i})^{p} = (-\mathrm{i}^{2})^{p} = 1^{p} = 1.
$$

Remarquons que l'on peut préciser le polynôme caractéristique de $A$ :

$$
\chi_{A} (\lambda) = \chi_{D} (\lambda) = (\mathrm{i} - \lambda)^{p} (-\mathrm{i} - \lambda)^{p} = (\lambda^{2} + 1)^{p}.
$$

Utiliser : le spectre de A est inclus dans l'ensemble des zéros de P dans K.

→ Exercices 4.24, 4.25

Le polynôme $P = X^{2} + 7X + 10$ est annulateur de A et on a : $P = (X - 2)(X - 5),$

donc $P$ est scindé simple sur $\mathbb{R}$, donc, d'après le cours, $A$ est diagonalisable dans $\mathbf{M}_3(\mathbb{R})$ et $\mathrm{Sp}_{\mathbb{R}}(A) \subset \{2, 5\}$.

## L27 p. 10, lignes 609-668
En notant $\alpha$ (resp. $\beta$ ) l'ordre de multiplicité de la vp 2 (resp. 5) de A et avec la convention habituelle lorsque cet ordre est nul (le nombre n'est alors pas vp), on a :

$$
\alpha \in \mathbb {N}, \beta \in \mathbb {N}, \alpha + \beta = 3, \operatorname{tr} (A) = 2 \alpha + 5 \beta .
$$

On déduit $\beta\in\{0,1,2,3\}$ et on conclut: tr $(A)\in\{6,9,12,15\}$.

Essayer d'utiliser une diagonalisation ou une trigonalisation de $A$.

→ Exercices 4.7, 4.8

<!-- p. 11 -->
On note $A = \begin{pmatrix} 5 & -3 \\ 2 & 0 \end{pmatrix} \in \mathbf{M}_{2}(\mathbb{R})$.

a) Montrer que $A$ est diagonalisable dans $\mathbf{M}_{2}(\mathbb{R})$ et diagonaliser $A$.

b) Calculer, pour tout $n \in \mathbb{N}$, la ma-trice $A^n$.

a) Le polynôme caractéristique de $A$ est :

$$
\chi_{A} (\lambda) = \left| \begin{array}{cc} 5 - \lambda & -3 \\ 2 & -\lambda \end{array} \right| = \lambda^{2} - 5 \lambda + 6 = (\lambda - 2) (\lambda - 3),
$$

donc $\mathrm{Sp}_{\mathbb{R}}(A) = \{2,3\}$ et chaque vp est d'ordre 1.

Puisque $A$ est carrée d'ordre 2 et que $A$ admet deux vp distinctes, $A$ est diagonalisable dans $\mathbf{M}_{2}(\mathbb{R})$.

On a, pour tout $X = \begin{pmatrix} x \\ y \end{pmatrix} \in \mathbf{M}_{2,1}(\mathbb{R})$ :

★ Recherche de SEP (A, 2) :

$$
X \in \operatorname{SEP} (A, 2) \quad \Longleftrightarrow \quad A X = 2 X \Longleftrightarrow \left\{ \begin{array}{l} 5 x - 3 y = 2 x \\ 2 x = 2 y \end{array} \right.
$$

$\Longleftrightarrow x=y$,

donc SEP $(A,2)$ admet pour base $(V_{1})$, où $V_{1} = \binom{1}{1}$

★ Recherche de SEP (A, 3) :

$$
\begin{array}{r l} {X \in \mathrm{SEP} (A, 3)} & {\Longleftrightarrow A X = 3 X \Longleftrightarrow \left\{ \begin{array}{l l} 5 x - 3 y = 3 x \\ 2 x = 3 y \end{array} \right.} \\ & {\Longleftrightarrow 2 x = 3 y} \end{array}
$$

donc SEP $(A,3)$ admet pour base $(V_{2})$, où $V_{2} = \binom{3}{2}$.

En notant $P = \begin{pmatrix} 1 & 3 \\ 1 & 2 \end{pmatrix}$, $D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$, la matrice P est inversible et on a: $A = PDP^{-1}$.

b) On a, pour tout $n \in \mathbb{N}$ :

$$
\begin{array}{c} A^{n} = (P D P^{-1})^{n} = P D^{n} P^{-1} = \left( \begin{array}{cc} 1 & 3 \\ 1 & 2 \end{array} \right) \left( \begin{array}{cc} 2^{n} & 0 \\ 0 & 3^{n} \end{array} \right) \left( \begin{array}{cc} - 2 & 3 \\ 1 & -1 \end{array} \right) \\ = \left( \begin{array}{cc} - 2 \cdot 2^{n} + 3 \cdot 3^{n} & 3 \cdot 2^{n} - 3 \cdot 3^{n} \\ -2 \cdot 2^{n} + 2 \cdot 3^{n} & 3 \cdot 2^{n} - 2 \cdot 3^{n} \end{array} \right). \end{array}
$$

On peut contrôler que cette formule est bien vraie pour $n = 0$ et pour $n = 1$.

© Dunod. Toute reproduction non autorisée est un délit
