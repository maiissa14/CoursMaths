# Dossier de la partie VII

## Plan

I. Sous-espaces stables, matrices semblables et but de la réduction
II. Éléments propres d'un endomorphisme
III. Éléments propres d'une matrice carrée
IV. Polynôme caractéristique
V. Multiplicité d'une valeur propre
VI. Diagonalisation
VII. Trigonalisation et endomorphismes nilpotents
  A. Endomorphismes et matrices trigonalisables
    1. Définitions
    2. Lien entre endomorphisme et matrice
  B. Critère de trigonalisabilité
    1. Par le polynôme caractéristique
    2. Conséquences
  C. Trigonaliser en pratique
    1. Méthodes
    2. Exemples
  D. Endomorphismes nilpotents
    1. Définition et indice de nilpotence
    2. Caractérisations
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
| D9 | VII, VIII | forme triangulaire | triangulaire supérieure par défaut |
| D10 | VI, VII | hors programme | la trigonalisation effective est HP PT/PTSI, l'énoncé du critère de trigonalisabilité est au programme |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L18:l616-1010 | E est de dimension finie n au moins 1 |
| L19:l182-986 | E est de dimension finie n, K est R ou C |
| L20:l64-340 | E est de dimension finie n au moins 1, l'endomorphisme s'appelle f |
| L22:l1-1012 | E est de dimension finie sauf mention contraire, l'endomorphisme s'appelle f ; χ_f(X)=det(A-XI) |
| L23:l127-317 | E est de dimension finie n |
| L24:l648-1374 | E est de dimension finie n |
| L28:l621-1347 | E est de dimension finie n |
| L25:l93-223 | E est de dimension finie n |
| L26:l112-224 | E est de dimension finie n |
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

ERREUR | R293 | - | L19 p.11 | valeur propre triple, diagonale λ1, λ2, λ2 | diagonale λ, λ, λ | la valeur propre est unique
ERREUR | R310 | - | L27 p.9 | det(P(I+N)P^-1) | det(P(I+T)P^-1) | N=PTP^-1 donc I+N=P(I+T)P^-1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R270 | Endomorphisme trigonalisable | définition | L18:l889-898,L19:l496-504,L20:l299-303,L23:l246-252,L24:l1192-1204,L25:l181,L26:l212-216,L28:l1165-1177 | VII.A.1 | mixte |
| R271 | Matrice trigonalisable | définition | L18:l972-978,L19:l496-504,L20:l324-328,L23:l284-290,L24:l1192-1204,L25:l287,L26:l212-216,L28:l1165-1177 | VII.A.1 | mixte |
| R272 | Trigonalisable sur R ou sur C | remarque | L23:l292 | VII.A.1 | garder L23 |
| R273 | Trigonaliser, base de trigonalisation | remarque | L18:l904-910,L23:l236-238,l254-266,L24:l1216-1220,L28:l1189-1193 | VII.A.1 | mixte |
| R274 | Triangulaire supérieure ou inférieure | remarque | L18:l902,L24:l1247,L28:l1220 | VII.A.1 | mixte |
| R275 | Suite croissante de sous-espaces stables | propriété | L24:l1206-1214,L28:l1179-1187 | VII.A.1 | mixte |
| R276 | Diagonale de T formée des valeurs propres | propriété | L18:l982,L20:l318 | VII.A.1 | mixte |
| R277 | Diagonalisable implique trigonalisable | remarque | L18:l900,L23:l268 | VII.A.1 | mixte |
| R278 | A trigonalisable si et seulement si u trigonalisable | proposition + preuve | L24:l1235-1239,L24:l1241,L26:l218,L28:l1208-1212,L28:l1214 | VII.A.2 | mixte |
| R279 | Trigonalisable et endomorphisme canoniquement associé | corollaire | L18:l980,L20:l330-334,L24:l1243-1245,L28:l1216-1218 | VII.A.2 | mixte |
| R280 | Trigonalisable si et seulement si χ est scindé | théorème + preuve | L18:l912-916,L19:l506-508,L19:l516-548,L20:l305-309,L23:l240-244,L24:l1272-1278,L24:l1282-1312,L25:l185,L26:l220-222,L28:l1245-1251,L28:l1255-1285 | VII.B.1 | mixte, démonstration HP PT/PTSI |
| R281 | Caractérisations d'une matrice trigonalisable | théorème | L18:l992-996,L23:l295-303,L25:l297,L26:l220-222 | VII.B.1 | mixte |
| R282 | Ordre des valeurs propres au choix | remarque | L24:l1280,L28:l1253 | VII.B.1 | mixte |
| R283 | Tout est trigonalisable sur C | corollaire + preuve | L18:l925,L18:l949-956,L19:l510-514,L20:l305-309,L20:l330-334,L23:l270,L23:l305,L24:l1325-1329,L24:l1331,L25:l187,L25:l299,L26:l224,L28:l1298-1302,L28:l1304 | VII.B.1 | mixte |
| R284 | Transposée d'une matrice trigonalisable | exemple | L24:l1317,L28:l1290 | VII.B.2 | mixte |
| R285 | Endomorphisme induit d'un trigonalisable | propriété | L24:l1319-1321,L25:l217,L28:l1292-1294 | VII.B.2 | mixte |
| R286 | Trigonalisation dans une base orthonormée | exemple | L24:l1225-1231,L28:l1198-1204 | VII.B.2 | mixte |
| R287 | Trace et déterminant lus dans une base de trigonalisation | preuve | L18:l943-947 | VII.B.2 | autre preuve de R201 |
| R288 | Trace des puissances | propriété | L19:l567 | VII.B.2 | garder L19 |
| R289 | Montrer qu'une matrice est trigonalisable | méthode | L23:l625-633,L27:l445,l475-477,l489-491 | VII.C.1 | mixte |
| R290 | Commencer la base par un vecteur propre | méthode | L24:l1249-1261,L28:l1222-1234 | VII.C.1 | HP PT/PTSI |
| R291 | Commencer par une base d'un sous-espace propre | méthode | L24:l1263-1269,L28:l1236-1242 | VII.C.1 | HP PT/PTSI |
| R292 | Trigonalisation effective en dimension 2 | méthode | L19:l569-597 | VII.C.1 | HP PT/PTSI, à compléter : comment choisir e_2 pour obtenir 1 |
| R293 | Trigonalisation effective en dimension 3 | méthode | L19:l599-636 | VII.C.1 | HP PT/PTSI, valeur propre triple : la matrice de l633 a λ partout sur la diagonale |
| R294 | Trigonaliser une matrice 3x3 à valeur propre double | méthode | L23:l654-672 | VII.C.1 | HP PT/PTSI |
| R295 | Paramètre pour trigonalisable non diagonalisable | exemple | L23:l635-652 | VII.C.2 | garder L23 |
| R296 | Trigonaliser une matrice 2x2 | exemple | L18:l927,l998-1000,L18:l1658-1726 | VII.C.2 | HP PT/PTSI, valeur propre 1, C_1=(1,-1), C_2=(1,0), T de lignes (1,-1) et (0,1) |
| R297 | Trigonaliser une matrice 3x3, valeurs propres 1 double et 2 | exemple | L23:l674-711 | VII.C.2 | HP PT/PTSI |
| R298 | Trigonaliser une matrice 3x3, valeurs propres 0 et -1 double | exemple | L24:l1333-1363,l1366-1374,L28:l1306-1336,l1339-1347 | VII.C.2 | HP PT/PTSI |
| R299 | Réduire la matrice B de valeurs propres 1 double et 2 | exercice | L19:l638-640 | VII.C.2 | HP PT/PTSI, à compléter : corrigé avec E_1 dirigé par (1,1,-3) et E_2 par (2,2,-5) |
| R300 | Trigonaliser une matrice 3x3 à valeur propre triple | exemple | L25:l380-382,l409-416,L25:l665-678 | VII.C.2 | HP PT/PTSI, à compléter : début perdu, prendre u_1=(1,0,1), u_2=(3,1,0) base de E_1(A), T de lignes (1,0,-2), (0,1,1), (0,0,1) |
| R301 | Endomorphisme nilpotent, indice de nilpotence | définition | L19:l642-652 | VII.D.1 | garder L19, à compléter : exposant k au moins 1 |
| R302 | Matrice 3x3 nilpotente | exemple | L19:l654-656 | VII.D.1 | garder L19, à compléter : calculer M² puis M³=0, indice 3 |
| R303 | Indice de nilpotence au plus dim E | proposition + preuve | L19:l658-660,L19:l662-676 | VII.D.1 | garder L19 |
| R304 | Indice de nilpotence maximal | propriété | L19:l679-685 | VII.D.1 | garder L19 |
| R305 | Nilpotent d'indice 2 en dimension 2 | exemple | L15:l50 | VII.D.1 | garder L15, à compléter : preuve avec x tel que u(x) non nul et la base (u(x),x) |
| R306 | 0 seule valeur propre d'un nilpotent | propriété | L20:l320-322,L22:l551,L24:l113-117,L28:l86-90 | VII.D.2 | mixte, à compléter : trace et déterminant nuls, χ=X^n sur C |
| R307 | Nilpotent et trigonalisable avec 0 seule valeur propre | théorème + preuve | L19:l687-689,L19:l691-699 | VII.D.2 | garder L19 |
| R308 | Conditions équivalentes de nilpotence | proposition | L25:l162-169,l173-179 | VII.D.2 | garder L25, sans la condition sur le polynôme minimal, à compléter : preuve par R307 et R303 |
| R309 | Un nilpotent diagonalisable est nul | exemple | L24:l1004,L28:l977 | VII.D.2 | mixte |
| R310 | det(I+N)=1 pour N nilpotente | exemple | L27:l494-502,l516-530 | VII.D.2 | garder L27, corriger l527 : det(P(I+T)P^{-1}) |
| R362 | Montrer que A est semblable à une matrice triangulaire donnée | méthode | L25:l657 | VII.C.1 | HP PT/PTSI, renvoyer à l'exemple R300 |

# Extraits des sources

## L15 p. 4, lignes 42-58
Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $u \in \mathcal{L}(E)$ et $P_1, P_2 \in \mathbb{K}[X]$ premiers entre eux. Faisons l'hypothèse que $P_1P_2$ annule $u$.

- D'après le lemme de décomposition des noyaux : $E = \text{Ker } P_1(u) \oplus \text{Ker } P_2(u)$. Donnons-nous une base $\mathcal{B}_1$ de $\text{Ker } P_1(u)$ et une base $\mathcal{B}_2$ de $\text{Ker } P_2(u)$, puis notons $\mathcal{B}$ leur concatenation. Ensuite, $u$ commute à $P_1(u)$ et $P_2(u)$, donc $\text{Ker } P_1(u)$ et $\text{Ker } P_2(u)$ sont stables par $u$, ce qui nous permet de poser $A_1 = \text{Mat}_{\mathcal{B}_1}(u|_{\text{Ker } P_1(u)})$ et $A_2 = \text{Mat}_{\mathcal{B}_2}(u|_{\text{Ker } P_2(u)})$. Avec ces notations : $\text{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A_1 & \\ & A_2 \end{pmatrix}$. La morale de l'histoire, c'est que si on sait couper un polynôme annulateur de $u$ en morceaux, on sait couper $u$ lui-même en morceaux.

- Faisons l'hypothèse supplémentaire que $P_1 = X - \lambda_1$ et $P_2 = X - \lambda_2$ avec $\lambda_1 \neq \lambda_2$ et posons $n_1 = \dim \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ et $n_2 = \dim \operatorname{Ker}(u - \lambda_2 \operatorname{Id}_E)$. Pour tout $x \in \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ : $u(x) = \lambda_1 x$, donc $A_1 = \lambda_1 I_{n_1}$, et de même $A_2 = \lambda_2 I_{n_2}$. A fortiori: $\operatorname{Mat}_{\mathcal{B}}(u) = \operatorname{diag}(\lambda_1, \ldots, \lambda_1, \lambda_2, \ldots, \lambda_2)$. On dit qu'on a diagonalisé $u$, mais nous y reviendrons.

Les exemples qui précèdent et le suivant sont emblématiques de nombreux problèmes d'algèbre linéaire. En dimension finie, on peut calculer la matrice d'un endomorphisme dans n'importe quelle base, mais le résultat n'est-il pas plus éclairant dans certaines bases bien choisies? La réponse à cette question relève d'une branche de l'algèbre linéaire qu'on appelle la réduction des endomorphismes. Réduire un endomorphisme, c'est trouver une base dans laquelle sa matrice est facile à interpréter géométriquement — par exemple diagonale, triangulaire, pleine de zéros... On peut aussi réduire une matrice carrée, c'est-à-dire réduire l'endomorphisme qui lui est canoniquement associé.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 et $f \in \mathcal{L}(E)$. Si $f$ est nilpotent d'indice 2, alors $f$ a pour matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ dans une certaine base de $E$.

<!-- p. 8 -->
Démonstration Notons $(e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$ et $f$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Comme: $f(e_1) = (0, 0, 0)$, $f(e_2) = e_1$ et $f(e_3) = e_1 + e_3$, la matrice de $f$ dans la base $(e_3, e_1, e_2)$ est la matrice $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$, donc $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ sont semblables. De la même manière: $f(e_1) = (0, 0, 0)$, $f(4e_2) = 4e_1$ et $f(2e_3) = 2e_1 + 2e_3$, donc la matrice de $f$ dans la base $(e_1, 4e_2, 2e_3)$ est $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, donc les matrices $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ sont semblables.

Définition (Trace d'un endomorphisme en dimension finie) Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle. Pour tout $u \in \mathcal{L}(E)$, la trace de la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$ ne dépend pas du choix de la base $\mathcal{B}$ de $E$ choisie. On l'appelle trace de $u$, notée $\operatorname{tr}(u)$.

- Linéarité : Pour tous $u, v \in \mathcal{L}(E)$ et $\lambda, \mu \in \mathbb{K}$ : $\operatorname{tr}(\lambda u + \mu v) = \lambda \operatorname{tr}(u) + \mu \operatorname{tr}(v)$.

## L18 p. 16, lignes 881-1008
Exemple 2.2.2.: Montrer que la matrice $A = \begin{pmatrix} 0 & 3 & -1 \\ 2 & 1 & -1 \\ 2 & -3 & 3 \end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.

Exemple 2.2.3. : De tête, déterminer les valeurs propres de

$$
A = \left( \begin{array}{ccc} 1 & 0 & 4 \\ -1 & 4 & 2 \\ 2 & 0 & 3 \end{array} \right).
$$

### 3. Trigonalisation

### 3.1. Endomorphisme trigonalisable

```txt
Définition : Endomorphisme trigonalisable

Soit u un endomorphisme d'un K-espace vectoriel de dimension finie n.
On dit que u est trigonalisable s'il existe une base de E dans laquelle la matrice de u est triangulaire (supérieure ou inférieure).
```

Remarques : • Les endomorphismes diagonalisables, sont trigonalisables.

- Dans la majorité des cas, on cherche une matrice triangulaire supérieure.

Vocabulaire : « Trigonaliser un endomorphisme u » consiste à trouver une base de trigonalisation. C'est-à-dire une base $\mathcal{B} = (e_1; \ldots; e_n)$ de $E$ vérifiant :

$$
\forall k \in [ [ 1; n ] ], u (e_{k}) \in \operatorname{Vect} (e_{1}; \dots ; e_{k})
$$

(pour une matrice triangulaire supérieure)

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
A = \left( \begin{array}{cc} 0 & -1 \\ 1 & 2 \end{array} \right)
$$

Propriete

Soit  $A \in \mathcal{M}_{n}(\boldsymbol{K})$.

Supposons que le polynôme caractéristique  $\chi_{u}$  est scindé sur K.

C'est-à-dire que  $\chi_{A}(X) = \prod_{i=1}^{p} (X - \lambda_{i})^{m_{\lambda_{i}}(A)}$.

## L18 p. 25, lignes 1650-1734
$$

3 valeurs propres simples

$$
1 \leq \dim E_{2} (A) \leq m_{2} (A) \quad \text { or } \quad m_{-2} (A) = m_{2} (A) = m_{4} (A) = 1 \quad \text { and } \quad \dim E_{2} (A) = \dim E_{2} (A) = \dim E_{4} (A) = 1
$$

$$
A = \left( \begin{array}{l l} 0 & -1 \\ 1 & 2 \end{array} \right)
$$

$$
\det (x_{2} - A) = \left| \begin{array}{l l} x & 1 \\ -1 & x - 2 \end{array} \right| = x (x - 2) + 1
$$

$$
\chi_{A} (x) \text { est } \quad \text { scinde }^{-} \text { sur } \mathbb {R} \quad \text { donc } A \text { est } \quad \text { trigonalisable }
$$

$=X^2-2X+1=(X-1)^2$

$$
\text { Chaoir } (y^{x}) \text { pour que } ((-1)_{-1}; (y^{x})) \text { sait une base de } \mathbb {R}^{3}
$$

$$
\begin{array}{l l} {1 \mathrm{est~valeur~propre~double}} & {S_{P} (A) = \{1 \}} \\ {\mathrm{danc}} & {1 \leq \dim E_{1} (A) \leq 2} \end{array}
$$

$$
\text { Par example, } \binom{1}{0} \text { Trouver a }
$$

$$
\dim E_{1} (A) \neq 2 \quad \text { cos ie } n \cdot y \text { a qu'une }
$$

$$
O_{n} a T = P^{-1} A P = \frac {1}{4} \left( \begin{array}{l l} 0 & -1 \\ 1 & 1 \end{array} \right) \left( \begin{array}{l l} 0 & -1 \\ 1 & 2 \end{array} \right) \left( \begin{array}{l l} 1 & 1 \\ -1 & 0 \end{array} \right)
$$

$$
\text { seule relation de dépendance sur les calanches }
$$

$$
d e 1 I_{2} - A = \left( \begin{array}{l l} 1 & 1 \\ -1 & -1 \end{array} \right)
$$

En fait: $A = P T P^{-1} \Leftrightarrow AP = P T$

$$
\text { si } \dim E_{y} (A) = 2 \text { alors } A \text { est diagonalisable }
$$

$$
\text { et } A \text { est semblable } a (0 1) = I_{2} \text { ce qui }
$$

$$
P = (C_{1} C_{2}) \quad \text { and } \quad A P = (A C_{1} A C_{2})
$$

$=(AC_1\ AC_2)$ … est faux.

$$
A = P T P^{-1} \quad (\Rightarrow) \left\{ \begin{array}{l l} A C_{1} = -1 C_{1} (a + a \text { savait }) \\ A C_{2} = a C_{1} + e \\ \text { colour } = 1 \text { de } A \end{array} \right.
$$

$$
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

## L19 p. 8, lignes 488-556
Soient $u \in \mathcal{L}(E)$ diagonalisable et $\lambda \in \mathrm{Sp}(u)$. On note $p_{\lambda}$ le projecteur spectral associé à $\lambda$, i.e. la projection sur $E_{\lambda}(u)$ parallèlement à la somme des autres sous-espaces propres. Montrer que $p_{\lambda}$ est un polynôme en $u$.

### Exercice 5

Trouver le spectre d'une matrice compagnon et une condition nécessaire et suffisante de diagonalisabilité.

<!-- p. 9 -->
### III | Trigonalisation d'un endomorphisme

### 1 - Définition

Définition 6.26 : Trigonalisabilité

- Un endomorphisme $u$ de $E$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

- Une matrice est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

Théorème 6.27

u est trigonalisable si et seulement si son polynôme caractéristique est scindé.

Toute matrice est donc trigonalisable dans $\mathcal{M}_{n}(\mathbb{C})$. Ainsi, pour toute matrice $M \in \mathcal{M}_{n}(\mathbb{C})$, il existe une matrice triangulaire $T$ (dont la diagonale est constituée par les valeurs propres de $M$ ) et $P$ inversible telles que :

$$
T = P^{-1} M P = \left[ \begin{array}{l l l} \lambda_{1} & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & \lambda_{n} \end{array} \right]
$$

### Démonstration

⇒ Supposons l'endomorphisme u trigonalisable. Il existe donc une base de E dans laquelle la matrice de u est de la forme :

$$
\left[ \begin{array}{ccc} \lambda_{1} & \times & \times \\ 0 & \ddots & \times \\ 0 & 0 & \lambda_{n} \end{array} \right]
$$

Son polynôme caractéristique est alors $\prod_{i=1}^{n}(X-\lambda_i)$, il est scindé.

$\Longleftarrow$ Raisonnons par récurrence sur la dimension de $E$.

- Initialisation – Le résultat est vrai en dimension 1 puisque toute matrice représentative de $u$ est triangulaire supérieure.

- Hérédité – Supposons le résultat établi au rang n - 1, montrons qu'il est encore vrai au rang n. Le polynôme caractéristique de u étant scindé et de degré $n \geqslant 1$, il admet au moins une racine $\lambda$. En notant $e_{1}$ un vecteur propre associé, que l'on complète en une base $\mathcal{B} = (e_{1}, \ldots, e_{n})$ de E, la matrice de u dans cette base est de la forme :

$$
M = \left[ \begin{array}{cc} {{\lambda}} & {{\star}} \\ {{0}} & {{M^{\prime}}} \end{array} \right] \mathrm{ou} M^{\prime} \in \mathcal {M}_{n - 1} (\mathbb {K})
$$

$\chi_{M}=(X-\lambda)\chi_{M^{\prime}}.\chi_{M^{\prime}}$ étant scindé, par hypothèse de récurrence, la matrice $M^{\prime}$ est trigonalisable. On peut alors écrire $T=P^{\prime-1}M^{\prime}P^{\prime}$ avec $P^{\prime}\in\mathrm{GL}_{n-1}(\mathbb{K})$. Considérons alors la matrice :

$$
P = \left[ \begin{array}{cc} 1 & 0 \\ 0 & P^{\prime} \end{array} \right] \in \mathrm{GL}_{n} (\mathbb {K})
$$

En effectuant un produit par blocs, il vient :

$$
P^{-1} M P = \left[ \begin{array}{cc} 1 & 0 \\ 0 & P^{\prime - 1} \end{array} \right] \left[ \begin{array}{cc} \lambda & \star \\ 0 & M^{\prime} \end{array} \right] \left[ \begin{array}{cc} 1 & 0 \\ 0 & P^{\prime} \end{array} \right] = \left[ \begin{array}{cc} \lambda & \bullet \\ 0 & P^{\prime - 1} M P^{\prime} \end{array} \right] = \left[ \begin{array}{cc} \lambda & \bullet \\ 0 & T \end{array} \right]
$$

Cette dernière matrice est bien triangulaire, ce qui achève la démonstration par récurrence.

<!-- p. 10 -->
### Proposition 6.28

La trace d'un endomorphisme est la somme de ses valeurs propres (complexes) comptées avec leur multiplicité, et le déterminant leur produit.

On rappelle que pour toute matrice $M \in \mathcal{M}_n(\mathbb{K})$ :

## L19 p. 10, lignes 559-707
$$

Il suffit de développer le polynôme caractéristique et d'identifier :

$$
\chi_{M} = (X - \lambda_{1}) \times \dots \times (X - \lambda_{n}) = X^{n} - \underbrace {(\lambda_{1} + \cdots + \lambda_{n})}_{= \operatorname{Tr} (M)} X^{n - 1} + \dots + (-1)^{n} \underbrace {\lambda_{1} \times \cdots \times \lambda_{n}}_{= \det (M)}
$$

La trigonalisabilité de $M \in \mathcal{M}_{n}(\mathbb{C})$ nous assure également que pour tout $k \in N$, $\operatorname{Tr}(M^{k}) = \sum_{i=1}^{n} \lambda_{i}^{k} = \sum_{\lambda \in \operatorname{Sp}_{\mathbb{C}}(M)} m(\lambda) \lambda^{k}$.

2 - Trigonalisation effective dans le cas où $n = 2$

On suppose $\chi_u$ scindé avec $u \in \mathcal{L}(E)$ et $\dim E = 2$. On écrit alors $\chi_u = (X - \lambda_1)(X - \lambda_2)$.

① Si $\lambda_{1} \neq \lambda_{2}$, comme $\chi_{u}$ est scindé à racines simples, $u$ est diagonalisable.

Dans une certaine base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{cc} \lambda_{1} & 0 \\ 0 & \lambda_{2} \end{array} \right]
$$

② Si $\lambda_{1} = \lambda_{2} = \lambda$, $u$ est-elle diagonalisable?

Si c'est le cas,

$$
M = P D P^{-1} = P \left[ \begin{array}{cc} \lambda & 0 \\ 0 & \lambda \end{array} \right] P^{-1} = \lambda I_{2}
$$

Et $u$ vaut alors $\lambda \mathrm{id}_F$.

Sinon, dim $E_{\lambda} = 1$. Soit $e_1 \in E_{\lambda}$, $e_1 \neq 0_E$ et on complète la famille libre $(e_1)$ en une base $(e_1, e_2)$ de $E$. Dans cette base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{cc} \lambda & \times \\ 0 & \lambda \end{array} \right]
$$

On peut toujours choisir $e_{2}$ de sorte que $\text{Mat}(u)=\begin{bmatrix}\lambda & 1\\ 0 & \lambda\end{bmatrix}$.

3 - Trigonalisation effective dans le cas où $n = 3$

On suppose $\chi_u$ scindé avec $u\in \mathcal{L}(E)$ et $\dim E = 3$. On écrit $\chi_u$ sous la forme $\chi_u = (X - \lambda_1)(X - \lambda_2)(X - \lambda_3)$.

① Si les $\lambda_{i}$ sont distincts, $\chi_{u}$ étant scindé à racines simples, u est diagonalisable.

Dans une certaine base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{ccc} \lambda_{1} & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{3} \end{array} \right]
$$

② Si $\lambda_{1}$ est racine simple et si $\lambda_{2}=\lambda_{3}$, deux possibilités :

- soit $\dim E_{\lambda_2} = 2$ et $u$ est diagonalisable.

- soit $\dim E_{\lambda_2} = 1$ et alors, $u$ n'est pas diagonalisable.

On choisit alors $e_1 \in E_{\lambda_1}$ et $e_2 \in E_{\lambda_2}$ non nuls que l'on complète en une base $(e_1, e_2, e_3)$ de $E$. Dans cette base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{ccc} \lambda_{1} & 0 & \times \\ 0 & \lambda_{2} & \times \\ 0 & 0 & \lambda_{2} \end{array} \right]
$$

<!-- p. 11 -->
On essaie souvent de choisir $(e_1, e_2, e_3)$ de sorte que $\operatorname{Mat}(u) = \begin{bmatrix} \lambda_1 & 0 & 0 \\ 0 & \lambda_2 & 1 \\ 0 & 0 & \lambda_2 \end{bmatrix}$.

③ λ est racine triple. Là aussi, plusieurs possibilités :

- si $\dim E_{\lambda} = 3$ alors $u$ est diagonalisable. $u = \lambda \mathrm{id}_E$.

- si dim $E_{\lambda} = 2$ et alors on complète une base $(e_1, e_2)$ de $E_{\lambda}$ en une base $(e_1, e_2, e_3)$ de $E$. Dans cette base,

$$
\operatorname{Mat} (u) = \left[ \begin{array}{ccc} \lambda_{1} & 0 & \times \\ 0 & \lambda_{2} & \times \\ 0 & 0 & \lambda_{2} \end{array} \right]
$$

- si $\dim E_{\lambda} = 1$, la question est plus délicate et sera abordée en fin de chapitre.

### Exercice 6

Réduire la matrice $M = \begin{bmatrix} 8 & -1 & 2 \\ 7 & 0 & 2 \\ -18 & 3 & -4 \end{bmatrix}$.

### IV | Endomorphismes nilpotents

Dans cette partie, E désigne toujours un K-espace vectoriel de dimension finie n.

- Définition 6.29 : Endomorphisme nilpotent

Un endomorphisme u de E est dit nilpotent s'il existe $k \in N$ tel que $u^{k} = 0_{\mathcal{L}(E)}$. On appelle alors indice de nilpotence de u le plus petit de ces entiers p.

Si l'on note $p \in \mathbb{N}^*$ l'indice de nilpotence d'un endomorphisme nilpotent $u, u^p = 0_{\mathcal{L}(E)}$ et $u^{p-1} \neq 0_{\mathcal{L}(E)}$.

On définit de façon analogue la propriété de nilpotence d'une matrice.

### Exemple

La matrice $\begin{bmatrix}3&-3&-1\\ 2&-2&-2\\ -1&1&-1\end{bmatrix}$ est nilpotente. Quel est son indice de nilpotence?

Proposition 6.30

L'indice de nilpotence d'un endomorphisme nilpotent est inférieur ou égal à dim(E).

### Démonstration

Soit p l'indice de nilpotence d'un endomorphisme nilpotent u. Comme $u^{p-1} \neq 0_{\mathcal{L}(E)}$, il existe $x \in E$ tel que $u^{p-1}(x) \neq 0_{E}$. Montrons alors que la famille $(x, u(x), \ldots, u^{p-1}(x))$ est libre.
Soit, pour cela, $(\lambda_{0}, \ldots, \lambda_{p-1}) \in \mathbb{K}^{p}$ tel que $\lambda_{0}x + \lambda_{1}u(x) + \cdots + \lambda_{p-2}u^{p-2}(x) + \lambda_{p-1}u^{p-1}(x) = 0_{E}$.
On applique successivement $u, u^{2}, \ldots, u^{p-1}$ de telle sorte que, par nilpotence,

$$
\begin{array}{r} \lambda_{0} x + \lambda_{1} u (x) + \dots + \lambda_{p - 2} u^{p - 2} (x) + \lambda_{p - 1} u^{p - 1} (x) = 0_{E} \\ \lambda_{0} u (x) + \lambda_{1} u^{2} (x) + \dots + \lambda_{p - 2} u^{p - 1} (x) = 0_{E} \end{array}
$$

$$
\begin{array}{c} \vdots \\ \lambda_{0} u^{p - 2} (x) + \lambda_{1} u^{p - 1} (x) = 0_{E} \\ \lambda_{0} u^{p - 1} (x) = 0_{E} \end{array}
$$

Comme $u^{p-1}(x) \neq 0_{E}$, on trouve $\lambda_{0} = 0$ puis, en remontant, on a successivement $\lambda_{0} = \lambda_{1} = \cdots = \lambda_{p-1} = 0$. Nous avons une famille libre de p vecteurs. Nécessairement, $p \leqslant \dim(E)$.

<!-- p. 12 -->
Ce résultat appelle plusieurs remarques. D'une part, on a obligatoirement $u^n = 0_{\mathcal{L}(E)}$ puisque $p \leqslant n$. D'autre part, si l'indice de nilpotence est maximal, c'est-à-dire s'il est égal à $n$ alors la famille de vecteurs introduite dans la preuve est une base de $E$. On peut alors écrire la matrice de $u$ dans la base $(u^{n-1}(x), u^{n-2}(x), \ldots, u(x), x)$ :

$$
M = \left[ \begin{array}{ccccc} 0 & 1 & 0 & \dots & 0 \\ 0 & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ \vdots & & \ddots & \ddots & 1 \\ 0 & \dots & \dots & 0 & 0 \end{array} \right]
$$

Cette matrice est triangulaire supérieure et elle n'est clairement pas diagonalisable. Nous allons montrer plus généralement que 0 est la seule valeur propre complexe d'un endomorphisme nilpotent.

Proposition 6.31

Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et si 0 est sa seule valeur propre.

### Démonstration

Démontrons ce résultat par une approche matricielle.

Supposons la matrice M nilpotente. Quitte à travailler dans C, soit λ une valeur propre de M et X un vecteur propre associé. MX = λX et une récurrence simple donne $M^{n}X = \lambda^{n}X = 0$. Comme $X \neq 0$, il vient λ = 0. La seule valeur propre complexe de M est 0. $\chi_{M} = X^{n}$ est scindé sur R comme sur C, la matrice est trigonalisable.

$\Longleftarrow$ Si $M$ est trigonalisable et de valeurs propres toutes nulles, alors $M$ est semblable à $T = \begin{bmatrix} 0 & \times & \times \\ \vdots & \ddots & \times \\ 0 & \cdots & 0 \end{bmatrix}$.

Or $T^n = 0$ (via l'endomorphisme de $\mathbb{K}^n$ canoniquement associé). Il s'ensuit que $M^n = 0$.

### Exercice 7

Trigonaliser la matrice $M = \begin{bmatrix} -2 & 2 & 3 \\ -2 & 1 & 2 \\ -3 & 2 & 4 \end{bmatrix}$.

### V | Applications classiques de la réduction

### A – Calcul de puissances

## L20 p. 7, lignes 291-340
$A$ est diagonalisable; on cherche une base de chaque $E_{\lambda}(A)$ en résolvant $AX = \lambda X$;

comme en 2., on forme $P$ par concatenation des bases des $E_{\lambda}(A)$, $\lambda \in \mathrm{Sp}(A)$; on conclut.

5. Si $A = PDP^{-1}$, avec $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^k P^{-1}$,

avec $D^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k)$; ainsi $A^k$ est diagonalisable dans la même base que $A$.

### 2.2 Trigonalisation d'un endomorphisme

Définition 6. (endomorphisme trigonalisable)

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

## L22 p. 10, lignes 543-559
### Mini-exercices.

1. Calculer le polynôme caractéristique d'une matrice triangulaire.

2. Trouver une application linéaire $f: \mathbb{R}^{2} \to \mathbb{R}^{2}$ qui n'admet aucune valeur propre réelle. Montrer que les valeurs propres complexes d'un tel endomorphisme $f$ seront toujours conjuguées.

3. Calculer le polynôme caractéristique de $A = \begin{pmatrix} -1 & \alpha + 1 & 0 \\ 1 & \alpha & 1 \\ 3 & -\alpha - 1 & 2 \end{pmatrix}$ en fonction de $\alpha \in \mathbb{R}$. Montrer que $-1$ est valeur propre et en déduire les autres valeurs propres. Quelle est la multiplicité de chaque valeur propre ? Trouver un vecteur propre pour chaque valeur propre.

4. Soit E un C-espace vectoriel de dimension n. Soit $f : E \to E$ un endomorphisme tel que $f^{n}$ soit l'application nulle (c'est-à-dire, pour tout $x \in E$, $f \circ f \circ \cdots \circ f(x) = 0$ ). Si $\lambda$ est une valeur propre de f, que peut valoir $\lambda$ ? En déduire le polynôme caractéristique de f.

### 3. Diagonalisation

Dans le chapitre « Valeurs propres, vecteurs propres », nous avions énoncé un critère qui permet de diagonaliser certaines matrices. Ici nous allons énoncer un critère plus fort : nous trouvons des conditions qui sont exactement équivalentes à ce qu'une matrice soit diagonalisable.

### 3.1. Endomorphisme diagonalisable

### Définition 6.

## L23 p. 5, lignes 228-313
◆ Matrices symétriques réelles

Théorème 3.16 (théorème spectral) — Toute matrice symétrique à coefficients réels est diagonalisable.

Commentaire ▷ Ce théorème ne s'applique pas aux matrices symétriques à coefficients complexes.
```

<!-- p. 6 -->
(sup)

(inf)

```txt
Théorème 3.17 — Les propositions suivantes sont équivalentes :
(i) u est trigonalisable;
(ii) le polynôme caractéristique de u est scindé sur K.
```

### Trigonalisation

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$ et $u$ un endomorphisme de $E$.

### ◆ Endomorphisme trigonalisable

Définition : L'endomorphisme u est dit trigonalisable s'il existe une base de E dans laquelle sa matrice est triangulaire (supérieure ou inférieure).

Commentaires ▷ Trigonaliser l'endomorphisme u revient à déterminer une base de trigonalisation de u, c'est-à-dire une base $\mathcal{B} = (e_1, \ldots, e_n)$ de $E$ vérifiant :

$$
\forall k \in [ 1, n ], \quad u (e_{k}) \in \operatorname{Vect} (e_{1}, \dots , e_{k});\tag{sup}
$$

ou vérifiant

$$
\forall k \in [ 1, n ], \quad u (e_{k}) \in \operatorname{Vect} (e_{k}, \dots , e_{n}).\tag{inf}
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

▷ Une matrice réelle A est trigonalisable sur R (resp. sur C) si la matrice P est réelle (resp. complexe).

<!-- p. 7 -->
### Théorème 3.20 — Les propositions suivantes sont équivalentes :

(i) A est trigonalisable;

(ii) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ ;

(iii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est trigonalisable;

(iv) tout endomorphisme d'un K-espace vectoriel de dimension n dont la matrice dans une base est A, est trigonalisable.

Corollaire 3.21 — Toute matrice de $\mathcal{M}_{n}(\mathbb{C})$ est trigonalisable.

Corollaire 3.22 — Si on suppose que $\chi_A(X) = \prod_{i=1}^{p}(X - \lambda_i)^{n_i}$, on a alors :

$$
\operatorname{Tr} (A) = \sum_{i = 1}^{p} n_{i} \lambda_{i}
$$

et

## L23 p. 13, lignes 617-711
$$
\stackrel {L_{3} \leftarrow L_{3} + L_{2}} {\Longleftrightarrow} \quad \left\{ \begin{array}{c} 2 x + y + 2 z = 0 \\ 6 x + y + 4 z = 0 \\ y + z = 0 \end{array} \right. \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} 2 x + z = 0 \\ y + z = 0 \end{array} \right..
$$

Le vecteur $X_{3}=\begin{pmatrix}1\\2\\-2\end{pmatrix}$ dirige la droite $E_{1}(A)$.

▷ Soit $P = \begin{pmatrix} 1 & 0 & 1 \\ -3 & 2 & 2 \\ 0 & -1 & -2 \end{pmatrix}$, on sait que P est inversible et vérifie : $P^{-1}AP = \text{diag}(-1, -1, 1)$.

- Comment prouver qu'une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est trigonalisable

Méthode 3.7 — On applique le théorème 3.20, pour cela :

▶ on calcule le polynôme caractéristique de A ;

▶ on vérifie qu'il est scindé sur K.

Mise en œuvre : exercice 3.13 et exercice 3.28.

Exemple 3.8 - Soit $a \in \mathbb{R}$ et $A = \begin{pmatrix} 3 & a \\ 2 & 1 \end{pmatrix}$. Déterminer la valeur de a telle que $A$ soit uniquement trigonalisable sur $\mathbb{R}$, non diagonalisable (sur $\mathbb{R}$ et sur $\mathbb{C}$ ).

On a $\chi_A(X) = X^2 - 4X + 3 - 2a = (X - 2)^2 - (1 + 2a)$. Plusieurs cas se présentent suivant les valeurs de $1 + 2a$.

<!-- p. 14 -->
(i) Si $1 + 2a > 0$, $\chi_{A}$ est scindé simple sur R et A est diagonalisable sur R (théorème 3.15).

(ii) Si $1 + 2a < 0$, $\chi_A$ n'est pas scindé sur $\mathbb{R}$ donc $A$ n'est pas trigonalisable sur $\mathbb{R}$. Cependant puisque $\chi_A$ est scindé simple sur $\mathbb{C}$, $A$ est diagonalisable sur $\mathbb{C}$.

(iii) Si $1 + 2a = 0$, $\chi_A$ est scindé sur $\mathbb{R}$ et 2 est l'unique valeur propre de $A$. Si $A$ était diagonalisable, il existerait une matrice inversible $P$ telle que :

$$
P^{-1} A P = 2 I_{2} \quad \Longleftrightarrow \quad A = 2 I_{2}.
$$

Puisque $A$ est différente de $2I_{2}$, la matrice $A$ n'est pas diagonalisable. Puisque $\chi_{A}$ est scindé sur $\mathbb{R}$, elle est trigonalisable sur $\mathbb{R}$.

Finalement, A est trigonalisable, non diagonalisable si et seulement si a = -1/2.

- Comment trigonaliser une matrice $A \in \mathcal{M}_{3}(\mathbb{K})$ sachant que son polynôme caractéristique est $\chi_{A}(X) = (X - \lambda)^{2}(X - \beta)$, $\lambda \neq \beta$

Méthode 3.8 — On suppose que $E_{\lambda}(A)$ est de dimension 1 ($A$ n'est pas diagonalisable).

▶ On détermine une base de $E_{\lambda}(A)$, ce qui revient à déterminer un vecteur propre $X_1$ associé à $\lambda$.

▶ On détermine une base de $E_{\beta}(A)$, ce qui revient à déterminer un vecteur propre $X_2$ associé à $\beta$.

▶ On choisit un vecteur $X_3$ de sorte que la famille $(X_1, X_2, X_3)$ soit libre.

▶ On introduit $P$ la matrice ayant pour colonnes $X_1, X_2$ et $X_3$. On sait que la matrice $P$ est inversible et qu'il existe $(a, b) \in \mathbb{K}^2$ tel que:

$P^{-1}AP = \begin{pmatrix} \lambda & 0 & a \\ 0 & \beta & b \\ 0 & 0 & \lambda \end{pmatrix} = T$.

▶ Pour déterminer les scalaires $a$ et $b$, on utilise l'égalité $AP = PT$ et plus particulièrement la relation obtenue en égalant les troisièmes colonnes de ces matrices :

$AX_3 = P\begin{pmatrix} a \\ b \\ \lambda \end{pmatrix} = aX_1 + bX_2 + \lambda X_3$.

Mise en œuvre : exercice 3.13 et exercice 3.28.

Example 3.9 - Trigonaliser la matrice $A = \left( \begin{array}{ccc}0 & 1 & 1\\ 1 & 2 & -1\\ -1 & 1 & 2 \end{array} \right)$

On a montré (voir exemple 3.6) que $\chi_A(X) = (X - 2)(X - 1)^2$ et que $A$ n'était pas diagonalisable mais trigonalisable puisque $\chi_A$ est scindé sur $\mathbb{R}$.

<!-- p. 15 -->
▷ Recherche d'une base de $E_{1}(A)$. On a :

$$
\begin{array}{l} X = \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \in E_{1} (A) \qquad \Longleftrightarrow \qquad (A - I_{3}) X = 0 \qquad \Longleftrightarrow \qquad \left( \begin{array}{ccc} - 1 & 1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{array} \right) \binom{x}{y} = 0 \\ \Longleftrightarrow \qquad \left\{ \begin{array}{c c c} - x + y + z = 0 & L_{2} \leftarrow L_{2} + L_{1} & \left\{ \begin{array}{c} y = 0 \\ x = z \end{array} \right.. \end{array} \right. \end{array}
$$

Le vecteur $X_{1}=\begin{pmatrix}1\\0\\1\end{pmatrix}$ forme une base de $E_{1}(A)$.

$\triangleright$ Recherche d'une base de $E_{2}(A)$. On remarque que (voir calcul de $\chi_{A}$ ):

$$
A \left( \begin{array}{c} 1 \\ 1 \\ 1 \end{array} \right) = \left( \begin{array}{c} 2 \\ 2 \\ 2 \end{array} \right) = 2 \left( \begin{array}{c} 1 \\ 1 \\ 1 \end{array} \right);
$$

ainsi en posant $X_{2}=\begin{pmatrix}1\\ 1\\ 1\end{pmatrix}$ on détermine une base de $E_{2}(A)$.

▷ Pour simplifier les calculs, on choisit $X_{3}$ parmi les vecteurs de la base canonique; par exemple posons $X_{3} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$. Soit alors $P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 0 \end{pmatrix}$. Puisque $\det(P) = -1 \neq 0$, P est une matrice inversible et il existe $(a, b) \in \mathbb{R}^{2}$ tel que :

$$
P^{-1} A P = T = \left( \begin{array}{ccc} 1 & 0 & a \\ 0 & 2 & b \\ 0 & 0 & 1 \end{array} \right) \qquad \Longleftrightarrow \qquad A P = P T.
$$

En particulier, on a :

$$
A X_{3} = P \left( \begin{array}{c} a \\ b \\ 1 \end{array} \right) \qquad \Longleftrightarrow \qquad \left( \begin{array}{c} 0 \\ 1 \\ -1 \end{array} \right) = \left( \begin{array}{c} a + b + 1 \\ b \\ a + b \end{array} \right).
$$

On en déduit que b = 1 et a = -2 et par conséquent :

$$
P^{-1} A P = \left( \begin{array}{ccc} 1 & 0 & -2 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{array} \right).
$$

## L24 p. 3, lignes 105-125
Rappelons que, si $p$ est le projecteur d'image $F$ et de noyau $G$, on a $s = 2p - \mathrm{Id}_E$. Ainsi la relation $s(x) = \lambda x$ équivaut à $p(x) = \frac{\lambda + 1}{2} x$.

On déduit de ce qui a été prouvé sur les projections que, si $s \neq \pm Id_{E}$, alors s admet pour valeurs propres 1 et -1 et que les sous-espaces propres associés sont respectivement F et G.

<!-- p. 4 -->
### Chapitre 3. Réduction des endomorphismes

Endomorphismes nilpotents. Un endomorphisme nilpotent $u$ n'admet que 0 pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N} \quad u^k(x) = \lambda^k x$.

En prenant k tel que $u^{k}=0$, cela donne $\lambda^{k}=0$ puisque $x\neq0$, donc $\lambda=0$.

Réciproquement, si $E \neq \{0\}$, 0 est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

Ex. 2. Soit $E = \mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.

Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_{\lambda}: t \mapsto \exp(\lambda t)$.

En conclusion, tout $\lambda\in\mathbb{K}$ est valeur propre de $D$ et $E_{\lambda}(D)=\mathrm{Vect}\left(e_{\lambda}\right)$.

Ex. 3. Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :

## L24 p. 21, lignes 996-1012
- Sinon, on sait que $\operatorname{Sp}(p) = \{0,1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

Ex. 27. Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda \operatorname{Id}_E$.

De même, lorsque $A \in \mathcal{M}_n(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda \operatorname{Id}_{\mathbb{K}^n}$, c'est-à-dire si, et seulement si, $A = \lambda I_n$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

## L24 p. 25, lignes 1184-1382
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
\forall i \in [ [ 0, n ] ] \quad \dim F_{i} = i \qquad \text { et } \qquad \forall i \in [ [ 1, n ] ] \quad F_{i - 1} \subset F_{i}.
$$

### Terminologie

- Trigonaliser un endomorphisme $u$ signifie trouver une base dans laquelle la ma-trice de $u$ est triangulaire supérieure.

- Trigonaliser une matrice signifie trigonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $T$ triangulaire supérieure et une matrice $P$ inversible telles que $A = PTP^{-1}$.

<!-- p. 26 -->
### Chapitre 3. Réduction des endomorphismes

Ex. 39. Supposons $\mathbb{K} = \mathbb{R}$ et $E$ euclidien. Soit $u$ un endomorphisme trigonalisable de $E$. Considérons une base $\mathcal{B} = (e_1, \ldots, e_n)$ de trigonalisation de $u$. Par le procédé d'orthonormalisation de Gram-Schmidt, on peut alors trouver une base orthonormée $\mathcal{C} = (f_1, \ldots, f_n)$ de $E$ telle que :

$$
\forall i \in [ [ 1, n ] ] \quad \mathrm{Vect} (e_{1}, \ldots , e_{i}) = \mathrm{Vect} (f_{1}, \ldots , f_{i}).
$$

D'après l'interprétation ci-dessus, la matrice de $u$ est alors également triangulaire supérieure dans la base $\mathcal{C}$. Autrement dit, un endomorphisme trigonalisable de $E$ peut être trigonalisé dans une base orthonormée.

### Proposition 33

Soit A une matrice représentant un endomorphisme u.

Alors A est trigonalisable si, et seulement si, u est trigonalisable.

Démonstration. Comme pour la proposition 23 de la page 109 en remplaçant « diagonalisable » et « diagonale » respectivement par « trigonalisable » et « triangulaire supérieure ».

### Çorollaire 34

La matrice A est trigonalisable si, et seulement si, son endomorphisme canoniquement associé est trigonalisable.

Remarque On aurait pu aussi choisir la forme triangulaire inférieure. En effet, si la matrice de $u \in \mathcal{L}(E)$ dans la base $(e_{1}, e_{2}, \ldots, e_{n})$ est triangulaire supérieure, alors la matrice de u dans la base $(e_{n}, e_{n-1}, \ldots, e_{1})$ est triangulaire inférieure (attention : ce n'est pas la transposée!).

### Point méthode

- Une base de trigonalisation commençant par un vecteur propre, pour trigonaliser un endomorphisme $u$, on commence souvent par compléter un vecteur propre de $u$ en une base de $E$, base dans laquelle la matrice de $u$ est donc de la forme :

$$
\left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}) \qquad \text {où} \qquad A \in \mathcal {M}_{n - 1} (\mathbb {K}) \quad \text {et} \quad L \in \mathcal {M}_{1, n - 1} (\mathbb {K}).
$$

- Il suffit alors de montrer que l'on peut prendre $A$ triangulaire supérieure pour conclure. Comme la matrice $A$ n'est pas a priori la matrice d'un endomorphisme induit par $u$, on raisonne le plus souvent matriciellement en trigonalisant la matrice $A$.

### Remarques

- La démonstration du théorème 35 de la page ci-contre est une illustration de cette méthode.

- Il peut être parfois plus intéressant d'utiliser la forme suivante :

$$
\left( \begin{array}{cc} \lambda I_{p} & B \\ 0 & A \end{array} \right) \qquad \text {où} \qquad A \in \mathcal {M}_{n - p} (\mathbb {K}) \quad \text {et} \quad B \in \mathcal {M}_{p, n - p} (\mathbb {K})
$$

en complétant une base du sous-espace propre $E_{\lambda}(u)$ en une base de E.

<!-- p. 27 -->
### 2 Utilisation du polynôme caractéristique

Théorème 35

Exo 3.28

Un endomorphisme $u \in \mathcal{L}(E)$ est trigonalisable si, et seulement si, son polynôme caractéristique est scindé sur K.

Remarque De plus on voit, en adaptant la démonstration ci-dessous, que quel que soit l'ordre dans lequel on écrit la liste $(\lambda_{1},\ldots,\lambda_{n})$ des valeurs propres de u, comptées avec ordre de multiplicité, on peut trouver une base de E dans laquelle la matrice de u est triangulaire supérieure avec $(\lambda_{1},\ldots,\lambda_{n})$ pour diagonale.

Démonstration. D'après la proposition 33 de la page précédente, il est équivalent d'établir le résultat pour les matrices ou pour les endomorphismes.

- Si $A \in \mathcal{M}_n(\mathbb{IK})$ est trigonalisable, alors son polynôme caractéristique est égal à celui d'une matrice triangulaire supérieure; il est donc scindé sur $\mathbb{IK}$, d'après la proposition 16 de la page 103.

- Montrons la réciproque par récurrence. Posons, pour $n \in \mathbb{N}^*$ :

$H_{n}$ : « Tout endomorphisme d'un IK-espace vectoriel de dimension n dont le polynôme caractéristique est scindé est trigonalisable. »

$H_{n}^{\prime}$ : « Toute matrice de $\mathcal{M}_{n}(\mathbb{I}\mathbb{K})$ dont le polynôme caractéristique est scindé est trigonalisable. »

Il est clair que les deux énoncés $H_n$ et $H_n'$ sont équivalents. Ainsi, dans l'hérédité, on démontrera l'implication $H_n' \Rightarrow H_{n+1}$.

Initialisation : $H_{1}$ est immédiat.

Hérédité : Soit $n \geqslant 1$ ; supposons $H_{n}^{\prime}$. Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n+1$ et $u \in \mathcal{L}(E)$ tel que $\chi_{u}$ soit scindé. Utilisons le point méthode de la page précédente. Comme $\chi_{u}$ est scindé de degré $n+1 \geqslant 1$, il possède une racine. Par conséquent, il existe $\lambda \in \mathrm{Sp}(u)$. Prenons un vecteur propre associé et complétons-le en une base $\mathcal{B}$ de $E$ de sorte que :

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \qquad \text { avec } \qquad L \in \mathcal {M}_{1, n} (\mathbb {K}) \quad \text { et } \quad A \in \mathcal {M}_{n} (\mathbb {K}).
$$

Le calcul du polynôme caractéristique de cette matrice triangulaire par blocs donne $\chi_{u} = (X - \lambda)\chi_{A}$. Comme $\chi_{u}$ est scindé sur IK, on en déduit que $\chi_{A}$ l'est également.

D'après $H_n'$, il existe donc $P \in \mathcal{GL}_n(\mathbb{K})$ tel que $P^{-1}AP$ soit triangulaire supérieure. Notons $Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right)$. Il s'agit d'une matrice inversible de $\mathcal{M}_{n+1}(\mathbb{K})$ dont l'inverse est $Q^{-1} = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right)$ (il suffit de vérifier que le produit vaut $I_{n+1}$ ).

Un produit par blocs donne alors :

$$
\begin{array}{c} Q^{-1} \mathrm{Mat}_{\mathcal {B}} (u) Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right) \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) \\ = \left( \begin{array}{cc} \lambda & L \\ 0 & P^{-1} A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) = \left( \begin{array}{cc} \lambda & L P \\ 0 & P^{-1} A P \end{array} \right). \end{array}
$$

Ainsi $Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q$, qui est la matrice de u dans une certaine base de E, est triangulaire supérieure, ce qui permet de conclure que u est trigonalisable. Cela prouve $H_{n+1}$. ☐

<!-- p. 28 -->

Ex. 40. Comme une matrice et sa transposée ont même polynôme caractéristique, on en déduit qu'une matrice A est trigonalisable si, et seulement si, $A^{T}$ est trigonalisable.

Ex. 41. Si u est trigonalisable et si F est un sous-espace vectoriel de E stable par u, alors l'endomorphisme induit $u_{F}$ est aussi trigonalisable.

En effet, le polynôme caractéristique de $u_{F}$ divise celui de u qui est scindé. Ainsi, le polynôme caractéristique de $u_{F}$ est scindé donc $u_{F}$ est trigonalisable.

Çorollaire 36

Si $E$ est un $\mathbb{C}$ -espace vectoriel de dimension finie, alors tout endomorphisme de $E$ est trigonalisable.

Toute matrice carrée à coefficients dans $\mathbb{C}$ est trigonalisable sur $\mathbb{C}$.

Démonstration. Le théorème de d'Alembert-Gauss nous dit que le polynôme caractéristique est scindé, ce qui permet de conclure d'après le théorème 35 de la page précédente.

Ex. 42. Soit $A = \left( \begin{array}{ccc}0 & 3 & 3\\ -1 & 8 & 6\\ 2 & -14 & -10 \end{array} \right).$

On peut remarquer que l'on a $C_{3}-C_{2}=2C_{1}$, donc que $A$ n'est pas inversible.

- Calculons $\chi_A$. Soit $\lambda \in \mathbb{K}$. L'opération $C_2 \leftarrow C_2 + 2C_1 - C_3$ donne :

$$
\chi_{A} (\lambda) = \left| \begin{array}{ccc} \lambda & 2 \lambda & -3 \\ 1 & \lambda & -6 \\ -2 & -\lambda & \lambda + 10 \end{array} \right| = \lambda \left| \begin{array}{ccc} \lambda & 2 & -3 \\ 1 & 1 & -6 \\ -2 & -1 & \lambda + 10 \end{array} \right|.
$$

Les opérations élémentaires $L_1 \leftarrow L_1 - 2L_2$ et $L_3 \leftarrow L_3 + L_2$, puis un développement par rapport à la deuxième colonne, donnent :

$$
\chi_{A} (\lambda) = \lambda \left| \begin{array}{ccc} \lambda - 2 & 0 & 9 \\ 1 & 1 & -6 \\ -1 & 0 & \lambda + 4 \end{array} \right| = \lambda \left| \begin{array}{cc} \lambda - 2 & 9 \\ -1 & \lambda + 4 \end{array} \right| = \lambda \left(\lambda + 1\right)^{2}.
$$

Une liste de valeurs propres de A est donc $(0, -1, -1)$. Comme la matrice :

$$
A + I_{3} = \left( \begin{array}{ccc} 1 & 3 & 3 \\ -1 & 9 & 6 \\ 2 & -14 & -9 \end{array} \right)
$$

n'est pas de rang 1, la dimension de $E_{-1}(A)$ n'est pas égale à 2, ordre de multiplicité de la valeur propre -1. D'après le théorème 29 de la page 113, la matrice $A$ n'est pas diagonalisable.

- Comme $\chi_{A}$ est scindé, la matrice $A$ est trigonalisable, d'après le théorème 35 de la page précédente.

En étudiant les systèmes AX = 0 et AX = -X, on obtient facilement que :

$$
E_{0} (A) = \operatorname{Vect} (u) \quad \mathsf {a v e c} \quad u = \left( \begin{array}{c} 2 \\ 1 \\ -1 \end{array} \right) \qquad \text { et } \qquad E_{-1} (A) = \operatorname{Vect} (v) \quad \mathsf {a v e c} \quad v = \left( \begin{array}{c} 3 \\ 3 \\ -4 \end{array} \right).
$$

<!-- p. 29 -->
On peut compléter $(u,v)$ en une base de $\mathbb{K}^3$ à l'aide de $w = \left( \begin{array}{lll}1\\ 0\\ 0 \end{array} \right)$

En notant $P = \begin{pmatrix} 2 & 3 & 1 \\ 1 & 3 & 0 \\ -1 & -4 & 0 \end{pmatrix}$, la matrice de passage de la base canonique de $K^{3}$ à la base $(u, v, w)$, il existe $(\alpha, \beta, \gamma) \in \mathbb{K}^{3}$ tel que :

$$
P^{-1} A P = \left( \begin{array}{ccc} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{array} \right) \qquad \text { avec } \qquad \gamma = -1 \quad \text { puisque tr } A = -2.
$$

On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à A, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

Théorème 37 (Théorème de Cayley-Hamilton)

Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_{u}(u)=0$.

## L25 p. 7, lignes 154-195
Corollaire 4.35.— L'endomorphisme u est diagonalisable si, et seulement si, son polynôme minimal est scindé à racines simples.

Corollaire 4.36.— L'endomorphisme u est diagonalisable si, et seulement si, il annule $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$.

Remarque : Le polynôme minimal d'un endomorphisme diagonalisable est $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$.

Corollaire 4.37.— Si u est un endomorphisme diagonalisable, pour tout sous-espace vectoriel F de E stable par u, l'endomorphisme $\hat{u}$ de F induit par u sur F est aussi diagonalisable.

### Endomorphismes trigonalisables

Dans ce paragraphe, E désigne un K-espace vectoriel de dimension finie.

<!-- p. 8 -->
Proposition 4.38.— Endomorphismes nilpotents —. Soit E un K-espace vectoriel de dimension n non nulle. Soit  $u \in \mathcal{L}(E)$. Les conditions suivantes sont équivalentes:

1) il existe  $k \in N^{*}$  tel que  $u^{k} = 0$ ;

2) le polynôme minimal de u est  $\Pi_{u}(X) = X^{p}$, où  $1 \leqslant p \leqslant n$ ;

3) le polynôme caractéristique de u est  $\chi_{u}(X) = X^{n}$ ;

4)  $u^{n} = 0$ ;

5) il existe une base e de E telle que la matrice de u en base e est triangulaire supérieure avec des coefficients diagonaux tous nuls.

On dit que u est nilpotent lorsque ces conditions sont remplies. Le plus petit entier p tel que  $u^{p} = 0$, c'est-à-dire le degré de  $\Pi_{u}$, est alors appelé l'indice de nilpotence de u.

Définition : L'endomorphisme u est trigonalisable lorsqu'il existe une base de E dans laquelle la matrice de u est triangulaire supérieure.

Théorème 4.39.— L'endomorphisme $u$ est trigonalisable si et seulement s'il annule un polynôme scindé.

Théorème 4.40.— L'endomorphisme $u$ est trigonalisable si, et seulement si, son polynôme minimal (resp. caractéristique) est scindé.

Corollaire 4.41.— Si le corps de base est C, tout endomorphisme d'un espace vectoriel complexe de dimension finie est trigonalisable.

```txt
Définition : Soit u un endomorphisme de E.
Si λ est une valeur propre de u, et mλ son ordre de multiplicité, le sous-espace caractéristique associé à λ est :
```

$$
N_{\lambda} (u) = \operatorname{Ker} \left((u - \lambda \mathrm{id}_{E})^{m_{\lambda}}\right).

## L25 p. 8, lignes 209-225
Théorème 4.43.— Soit F un sous-espace vectoriel de E stable par  $u \in \mathcal{L}(E)$. Soit  $\hat{u}$  l'endomorphisme induit par u sur F.

Le polynôme minimal (resp. caractéristique) de  $\hat{u}$  divise le polynôme minimal (resp. caractéristique) de u.

Toute valeur propre de  $\hat{u}$  est une valeur propre de u et l'espace propre associé est l'intersection de celui de u avec  $F : \text{Ker}(\hat{u} - \lambda \text{id}_F) = F \cap \text{Ker}(u - \lambda \text{id}_E)$.

<!-- p. 9 -->
Théorème 4.44.— Si u est diagonalisable (resp. trigonalisable), alors  $\hat{u}$  est diagonalisable (resp. trigonalisable).

Proposition 4.45.— Soit E un espace vectoriel de dimension finie et une famille  $(E_{1}, E_{2}, \ldots, E_{p})$  de sous-espaces vectoriels dont E est somme directe. On suppose que l'endomorphisme u stabilise chacun des sous-espaces  $E_{j}$. On note, pour  $j \in [1, p]$,  $\hat{u}_{j}$  l'endomorphisme induit par u sur  $E_{j}$. Alors :

1) Le polynôme minimal de u est le PPCM des polynômes minimaux respectifs des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

2) Le polynôme caractéristique de u est le produit des polynômes caractéristiques des endomorphismes  $\hat{u}_{1}, \ldots, \hat{u}_{p}$.

### Matrices semblables

## L25 p. 10, lignes 279-307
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

Proposition 4.51. — Pour qu'une matrice carrée soit trigonalisable, il faut et il suffit qu'elle annule un polynôme scindé.

Proposition 4.52. — Une matrice carrée est trigonalisable si, et seulement si, son polynôme caractéristique (resp. minimal) est scindé.

Corollaire 4.53. — Toute matrice carrée à coefficients complexes est trigonalisable.

Proposition 4.54.— Toute matrice carrée dont le polynôme caractéristique (resp. minimal) est scindé est semblable à une matrice diagonale par blocs, chaque bloc diagonal étant triangulaire supérieur et à termes diagonaux égaux.

<!-- p. 11 -->
## Méthodes

- Comment montrer qu'un sous-espace vectoriel est stable par un endomorphisme

## L25 p. 12, lignes 372-390
Exemple : Quel est le polynôme minimal de $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ ?

<!-- p. 13 -->
Par un calcul facile : $A^{2}=\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix}$. On a donc : $A^{2}=3A$.

Donc le polynôme minimal de $A$ divise $X^{2}-3X=X(X-3)$. Comme $A\neq0$ et $A\neq3I_{3}$, on en déduit que le polynôme minimal est $X^{2}-3X$.

Exemple : Déterminer le polynôme minimal de $A = \begin{pmatrix} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne $\chi_A = (X - 1)^3$. Le polynôme minimal de $A$ est donc de la forme $(X - 1)^k$ avec $1 \leqslant k \leqslant 3$. On élimine tout de suite $X - 1$ (car sinon $A$ serait la matrice identité). Considérons alors $A - I_3 = \begin{pmatrix} 1 & -3 & -1 \\ 1 & -3 & -1 \\ -2 & 6 & 2 \end{pmatrix}$. Le calcul de $(A - I_3)^2$ donne la matrice nulle : donc le polynôme minimal de $A$ est $(X - 1)^2$.

nulle ; donc le polynôme minimal de A est $(X - 1)^{2}$.

(Si on avait trouvé $(A - I_{3})^{2} \neq 0$, on aurait pu conclure que le polynôme minimal est $(X - 1)^{3}$ ).

Exemple : Déterminer le polynôme minimal de $A = \begin{pmatrix} 7 & 3 & -4 \\ -6 & -2 & 5 \\ 4 & 2 & -1 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne : $\chi_A = (X - 1)^2(X - 2)$. Le polynôme minimal $\Pi_A$ de $A$ est donc soit $(X - 1)(X - 2)$, soit $(X - 1)^2(X - 2)$. Or $\Pi_A = (X - 1)(X - 2)$ si, et seulement si, $\Pi_A$ est scindé à racines simples, ce qui équivaut à ce que la dimension de chaque sous-espace propre soit égale à la multiplicité de la valeur propre associée.

## L25 p. 13, lignes 401-424
### Comment utiliser un polynôme annulateur

Il est très utile de connaître un polynôme annulateur non nul d'une matrice A. Cela permet de justifier l'utilisation d'un résultat du cours (par exemple, s'il est scindé, A est trigonalisable), mais aussi de faciliter certaines tâches calculatoires.

Par exemple, les deux méthodes suivantes illustrent deux utilisations possibles d'un polynôme annulateur non nul d'une matrice $M \in \mathrm{GL}_n(\mathbb{K})$ : calcul des puissances successives, calcul de l'inverse.

<!-- p. 19 -->
$f(u_{3}) = -2u_{1} + u_{2} + u_{3}$ ( $f$ étant l'endomorphisme associé à $A$ dans la base canonique de $\mathbb{R}^{3}$ ).

$$
\begin{array}{l l} f (u_{3}) = -2 u_{1} + u_{2} + u_{3} & \Leftrightarrow \left( \begin{array}{ccc} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} 1 \\ 1 \\ -2 \end{array} \right) + \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \\ & \Leftrightarrow x - 3 y - z = 1. \end{array}
$$

On peut choisir $u_3 = (2,0,1)$. $u_3 \notin P$, donc $\mathcal{B} = (u_1, u_2, u_3)$ est bien une base de $\mathbb{R}^3$. Par construction, la matrice représentant $f$ dans $\mathcal{B}$ est $T$.
Ainsi $A$ et $T$ sont semblables.

### Comment utiliser la réduction d'une matrice pour en calculer les puissances

☐ Méthode 4.10.— On trouve une matrice $P \in \mathrm{GL}_{n}(\mathbb{K})$ telle que $P^{-1}MP = D$, où D est diagonale, à défaut triangulaire. Alors (par une récurrence facile): $\forall k \in N, M^{k} = PD^{k}P^{-1}.$

Mise en œuvre : de l'exercice 4.28 à l'exercice 4.30.

Example : Calculer $A^{n}$ pour $A = \left( \begin{array}{ccc} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{array} \right)$ et $n \in N^{*}$.

## L25 p. 18, lignes 649-678
- On recherche les éléments propres de la matrice $A$ (on a vu ci-dessus que ceci ne passe pas forcément par le calcul du polynôme caractéristique).

- Si $A$ est diagonalisable:

▷ en réunissant des bases de chaque sous-espace propre, on obtient une base de $K^{n}$ formée de vecteurs propres de A et la matrice de passage P de la base canonique à cette base;

$\triangleright D = P^{-1}AP$ est, sans qu'on ait besoin de réaliser effectivement le calcul, une matrice diagonale dont les éléments diagonaux sont les valeurs propres de $A$ rangées dans le même ordre que le sont les vecteurs propres associés dans les colonnes de la matrice $P$.

- Si elle est seulement trigonalisable, l'énoncé donne, en général, une matrice triangulaire $B$ à laquelle $A$ doit être semblable. La base de $\mathbb{K}^{n}$ dans laquelle $B$ représente $u$ comporte surtout des vecteurs propres que l'on complète par des vecteurs satisfaisants. Là encore, la diagonale de $B$ est formée avec valeurs propres de $A$.

Mise en œuvre : de l'exercice 4.9 à l'exercice 4.12, exercice 4.20.

Exemple : Réduire la matrice $A = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 4 & 0 \\ -4 & 8 & 3 \end{pmatrix}$.

On calcule le polynôme caractéristique en développant le déterminant caractéristique par rapport à la troisième colonne. On obtient : $\chi_A = X(X - 3)(X - 5)$. Les valeurs propres sont donc 0, 3 et 5. Les sous-espaces propres sont dirigés respectivement par $u_0 = (6, -3, 16)$, $u_3 = (0, 0, 1)$ et $u_5 = (1, 2, 6)$. Les sous-espaces propres étant en somme directe, $\mathcal{B} = (u_0, u_3, u_5)$ est une base de $\mathbb{R}^3$. Si $P = \begin{pmatrix} 6 & 0 & 1 \\ -3 & 0 & 2 \\ 16 & 1 & 6 \end{pmatrix}$, on a : $P^{-1}AP = D = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{pmatrix}$.

Example : Montrer que la matrice $A = \begin{pmatrix} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{pmatrix}$ est semblable à $T = \begin{pmatrix} 1 & 0 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.

Le calcul du polynôme caractéristique donne $\chi_A = (X - 1)^3$. Le sous-espace propre associé est le plan $P$ d'équation $x - 3y - z = 0$. Choisissons $u_1 = (1,0,1)$ et $u_2 = (3,1,0)$ dans ce plan. Il est clair qu'ils sont linéairement indépendants.

Il reste à trouver un vecteur $u_{3}=(x,y,z)$ tel que $\mathcal{B}=(u_{1},u_{2},u_{3})$ soit une base de $\mathbb{R}^{3}$ et vérifiant :

<!-- p. 19 -->
$f(u_{3}) = -2u_{1} + u_{2} + u_{3}$ ( $f$ étant l'endomorphisme associé à $A$ dans la base canonique de $\mathbb{R}^{3}$ ).

$$
\begin{array}{l l} f (u_{3}) = -2 u_{1} + u_{2} + u_{3} & \Leftrightarrow \left( \begin{array}{ccc} 2 & -3 & -1 \\ 1 & -2 & -1 \\ -2 & 6 & 3 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} 1 \\ 1 \\ -2 \end{array} \right) + \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \\ & \Leftrightarrow x - 3 y - z = 1. \end{array}
$$

On peut choisir $u_3 = (2,0,1)$. $u_3 \notin P$, donc $\mathcal{B} = (u_1, u_2, u_3)$ est bien une base de $\mathbb{R}^3$. Par construction, la matrice représentant $f$ dans $\mathcal{B}$ est $T$.

## L26 p. 5, lignes 204-224
- Si $f$ est un endomorphisme symétrique d'un espace euclidien $E$, $f$ est diagonalisable dans une base orthonormale.

- Si $A \in \mathcal{M}_n(\mathbf{R})$ est une matrice symétrique, alors elle est diagonalisable dans une base orthonormale, c'est-à-dire :

il existe $P \in \mathcal{O}_n(\mathbf{R})$ telle que $D = P^{-1}AP$ est une matrice diagonale.

Puisque P est une matrice orthogonale, sa matrice inverse $P^{-1}$ est égale sa matrice transposée $P^{T}$ (notée aussi ${}^{t}P$ ) et la relation liant A et D peut s'écrire sous la forme $P^{T}AP = D$.

### [S3.11] Endomorphisme trigonalisable

- Un endomorphisme $f$ d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie $n \in \mathbf{N}^*$ est trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $f$ est triangulaire supérieure.

- Une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$ est trigonalisable si $A$ est semblable à une matrice triangulaire supérieure.

√ Un endomorphisme d'un espace vectoriel E de dimension finie est trigonalisable si, et seulement si, sa matrice dans une base quelconque de E est trigonalisable.

- Un endomorphisme $f$ d'un $\mathbf{K}$ -espace vectoriel $E$ de dimension finie est trigonalisable si, et seulement si, son polynôme caractéristique est scindé sur $\mathbf{K}$, ceci veut dire que l'on peut écrire $\chi_f(x) = \prod_{i=1}^{p} (x - \alpha_i)^{m_i}$ avec $\alpha_i \in \mathbf{K}$ et $m_i \in \mathbf{N}$.

√ Ce résultat reste valable pour une matrice $A \in \mathcal{M}_{n}(\mathbf{K})$.

- Si $\mathbf{K} = \mathbf{C}$, tout endomorphisme de $E$ est trigonalisable. De même, toute matrice $A \in \mathcal{M}_n(\mathbf{C})$ est trigonalisable.

## L27 p. 8, lignes 437-453
### Exemple

Soit $A\in \mathbf{M}_3(\mathbb{C})$ telle que:

### Méthode

Montrer : $A^{3}(A - \mathrm{I}_{3})^{3} = 0.$

Pour résoudre une question faisant intervenir la trigonalisabilité

La matrice $A$ est déjà diagonale.

Pour étudier une équation matricielle dans un contexte de polynômes de matrices carrées

Soit $M \in \mathbf{M}_{3}(\mathbb{R})$. Décomposons M en blocs: $M = \begin{pmatrix} X & Y \\ Z & T \end{pmatrix}$, où $X \in \mathbf{M}_{2}(\mathbb{R})$, $Y \in \mathbf{M}_{2,1}(\mathbb{R})$, $Z \in \mathbf{M}_{1,2}(\mathbb{R})$, $T \in \mathbf{M}_{1}(\mathbb{R})$.

$$

## L27 p. 8, lignes 467-538
$$

$$
A M = M A \iff \left( \begin{array}{cc} \mathrm{I}_{2} & 0 \\ 0 & 2 \end{array} \right) \left( \begin{array}{cc} X & Y \\ Z & T \end{array} \right) = \left( \begin{array}{cc} X & Y \\ Z & T \end{array} \right) \left( \begin{array}{cc} \mathrm{I}_{2} & 0 \\ 0 & 2 \end{array} \right)
$$

On conclut que le commutant de $A$ dans $\mathbf{M}_3(\mathbb{R})$ est :

Essayer de faire intervenir une diagonalisation ou une trigonalisation.

→ Exercices 4.11 à 4.13, 4.19, 4.24, 4.25

En notant $B = A(A - \mathrm{I}_3)$, on a, puisque $A$ et $A - \mathrm{I}_3$ commutent :

$$
B^{4} = \big (A (A - \mathrm{I}_{3}) \big)^{4} = A^{4} (A - \mathrm{I}_{3})^{4} = A^{2} \big (\underbrace {A^{2} (A - \mathrm{I}_{3})^{4}}_{= 0} \big) = 0,
$$

donc B est nilpotente.

Puisque $B$ est carrée d'ordre 3 et nilpotente, on a, d'après le cours, $B^3 = 0$, et on conclut : $A^3 (A - I_3)^3 = 0$.

Essayer d'utiliser la CNS de trigonalisabilité : A est trigonalisable dans $\mathbf{M}_{n}(K)$ si et seulement si $\chi_{A}$ est scindé sur K.

→ Exercices 4.14, 4.15

<!-- p. 9 -->
### Exemple

Soit $n\in \mathbb{N}^*$ $N\in \mathbf{M}_n(\mathbb{C})$ nilpotente.

Montrer :

$$
\det \left(\mathrm{I}_{n} + N\right) = 1.
$$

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
\det \left(\mathrm{I}_{n} + N\right) = \det \left(\mathrm{I}_{n} + P T P^{-1}\right)
$$

$$
= \det \left(P (\mathrm{I}_{n} + N) P^{-1}\right) = \det \left(\mathrm{I}_{n} + T\right) = 1,
$$

puisque la matrice $I_{n} + T$ est triangulaire (supérieure) à termes diagonaux tous égaux à 1.

Penser à faire intervenir la notion de polynôme annulateur.

→ Exercices 4.10 à 4.13, 4.19, 4.24, 4.25, 4.27

Le polynôme $P = \mathrm{X}^3 - 1$ est annulateur de $A$ et on a

$$

## L28 p. 2, lignes 78-98
Rappelons que, si $p$ est le projecteur d'image $F$ et de noyau $G$, on a $s = 2p - \mathrm{Id}_E$. Ainsi la relation $s(x) = \lambda x$ équivaut à $p(x) = \frac{\lambda + 1}{2} x$.

On déduit de ce qui a été prouvé sur les projections que, si $s \neq \pm Id_{E}$, alors s admet pour valeurs propres 1 et -1 et que les sous-espaces propres associés sont respectivement F et G.

<!-- p. 3 -->
### Chapitre 3. Réduction des endomorphismes

Endomorphismes nilpotents. Un endomorphisme nilpotent $u$ n'admet que 0 pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N} \quad u^k(x) = \lambda^k x$.

En prenant k tel que $u^{k}=0$, cela donne $\lambda^{k}=0$ puisque $x\neq0$, donc $\lambda=0$.

Réciproquement, si $E \neq \{0\}$, 0 est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

Ex. 2. Soit $E = \mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.

Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_{\lambda}: t \mapsto \exp(\lambda t)$.

En conclusion, tout $\lambda\in\mathbb{K}$ est valeur propre de $D$ et $E_{\lambda}(D)=\mathrm{Vect}\left(e_{\lambda}\right)$.

Ex. 3. Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :

## L28 p. 20, lignes 969-985
- Sinon, on sait que $\operatorname{Sp}(p) = \{0,1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

Ex. 27. Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda \operatorname{Id}_E$.

De même, lorsque $A \in \mathcal{M}_{n}(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda I_{Id_{K^{n}}}$, c'est-à-dire si, et seulement si, $A = \lambda I_{n}$.

Ex. 28. En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

Ex. 29. De même, si $A \in \mathcal{M}_n(\mathbb{IK})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

Remarque Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de E.

Point méthode Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension n, ou une matrice de taille n, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à n.

## L28 p. 24, lignes 1157-1355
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
\forall i \in [ [ 0, n ] ] \quad \dim F_{i} = i \qquad \text { et } \qquad \forall i \in [ [ 1, n ] ] \quad F_{i - 1} \subset F_{i}.
$$

### Terminologie

- Trigonaliser un endomorphisme $u$ signifie trouver une base dans laquelle la ma-trice de $u$ est triangulaire supérieure.

- Trigonaliser une matrice signifie trigonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $T$ triangulaire supérieure et une matrice $P$ inversible telles que $A = PTP^{-1}$.

<!-- p. 25 -->
### Chapitre 3. Réduction des endomorphismes

Ex. 39. Supposons $\mathbb{K} = \mathbb{R}$ et $E$ euclidien. Soit $u$ un endomorphisme trigonalisable de $E$. Considérons une base $\mathcal{B} = (e_1, \ldots, e_n)$ de trigonalisation de $u$. Par le procédé d'orthonormalisation de Gram-Schmidt, on peut alors trouver une base orthonormée $\mathcal{C} = (f_1, \ldots, f_n)$ de $E$ telle que :

$$
\forall i \in [ [ 1, n ] ] \quad \mathrm{Vect} (e_{1}, \ldots , e_{i}) = \mathrm{Vect} (f_{1}, \ldots , f_{i}).
$$

D'après l'interprétation ci-dessus, la matrice de $u$ est alors également triangulaire supérieure dans la base $\mathcal{C}$. Autrement dit, un endomorphisme trigonalisable de $E$ peut être trigonalisé dans une base orthonormée.

### Proposition 33

Soit A une matrice représentant un endomorphisme u.

Alors A est trigonalisable si, et seulement si, u est trigonalisable.

Démonstration. Comme pour la proposition 23 de la page 109 en remplaçant « diagonalisable » et « diagonale » respectivement par « trigonalisable » et « triangulaire supérieure ».

### Çorollaire 34

La matrice A est trigonalisable si, et seulement si, son endomorphisme canoniquement associé est trigonalisable.

Remarque On aurait pu aussi choisir la forme triangulaire inférieure. En effet, si la matrice de $u \in \mathcal{L}(E)$ dans la base $(e_{1}, e_{2}, \ldots, e_{n})$ est triangulaire supérieure, alors la matrice de u dans la base $(e_{n}, e_{n-1}, \ldots, e_{1})$ est triangulaire inférieure (attention : ce n'est pas la transposée!).

### Point méthode

- Une base de trigonalisation commençant par un vecteur propre, pour trigonaliser un endomorphisme $u$, on commence souvent par compléter un vecteur propre de $u$ en une base de $E$, base dans laquelle la matrice de $u$ est donc de la forme :

$$
\left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \in \mathcal {M}_{n} (\mathbb {K}) \qquad \text {où} \qquad A \in \mathcal {M}_{n - 1} (\mathbb {K}) \quad \text {et} \quad L \in \mathcal {M}_{1, n - 1} (\mathbb {K}).
$$

- Il suffit alors de montrer que l'on peut prendre $A$ triangulaire supérieure pour conclure. Comme la matrice $A$ n'est pas a priori la matrice d'un endomorphisme induit par $u$, on raisonne le plus souvent matriciellement en trigonalisant la matrice $A$.

### Remarques

- La démonstration du théorème 35 de la page ci-contre est une illustration de cette méthode.

- Il peut être parfois plus intéressant d'utiliser la forme suivante :

$$
\left( \begin{array}{cc} \lambda I_{p} & B \\ 0 & A \end{array} \right) \qquad \text {où} \qquad A \in \mathcal {M}_{n - p} (\mathbb {K}) \quad \text {et} \quad B \in \mathcal {M}_{p, n - p} (\mathbb {K})
$$

en complétant une base du sous-espace propre $E_{\lambda}(u)$ en une base de E.

<!-- p. 26 -->
### 2 Utilisation du polynôme caractéristique

Théorème 35

Exo 3.28

Un endomorphisme $u \in \mathcal{L}(E)$ est trigonalisable si, et seulement si, son polynôme caractéristique est scindé sur K.

Remarque De plus on voit, en adaptant la démonstration ci-dessous, que quel que soit l'ordre dans lequel on écrit la liste $(\lambda_{1},\ldots,\lambda_{n})$ des valeurs propres de u, comptées avec ordre de multiplicité, on peut trouver une base de E dans laquelle la matrice de u est triangulaire supérieure avec $(\lambda_{1},\ldots,\lambda_{n})$ pour diagonale.

Démonstration. D'après la proposition 33 de la page précédente, il est équivalent d'établir le résultat pour les matrices ou pour les endomorphismes.

- Si $A \in \mathcal{M}_n(\mathbb{IK})$ est trigonalisable, alors son polynôme caractéristique est égal à celui d'une matrice triangulaire supérieure; il est donc scindé sur $\mathbb{IK}$, d'après la proposition 16 de la page 103.

- Montrons la réciproque par récurrence. Posons, pour $n \in \mathbb{N}^*$ :

$H_{n}$ : « Tout endomorphisme d'un IK-espace vectoriel de dimension n dont le polynôme caractéristique est scindé est trigonalisable. »

$H_{n}^{\prime}$ : « Toute matrice de $\mathcal{M}_{n}(\mathbb{I}\mathbb{K})$ dont le polynôme caractéristique est scindé est trigonalisable. »

Il est clair que les deux énoncés $H_n$ et $H_n'$ sont équivalents. Ainsi, dans l'hérédité, on démontrera l'implication $H_n' \Rightarrow H_{n+1}$.

Initialisation : $H_{1}$ est immédiat.

Hérédité : Soit $n \geqslant 1$ ; supposons $H_{n}^{\prime}$. Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n+1$ et $u \in \mathcal{L}(E)$ tel que $\chi_{u}$ soit scindé. Utilisons le point méthode de la page précédente. Comme $\chi_{u}$ est scindé de degré $n+1 \geqslant 1$, il possède une racine. Par conséquent, il existe $\lambda \in \mathrm{Sp}(u)$. Prenons un vecteur propre associé et complétons-le en une base $\mathcal{B}$ de $E$ de sorte que :

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \qquad \text { avec } \qquad L \in \mathcal {M}_{1, n} (\mathbb {K}) \quad \text { et } \quad A \in \mathcal {M}_{n} (\mathbb {K}).
$$

Le calcul du polynôme caractéristique de cette matrice triangulaire par blocs donne $\chi_{u} = (X - \lambda)\chi_{A}$. Comme $\chi_{u}$ est scindé sur IK, on en déduit que $\chi_{A}$ l'est également.

D'après $H_n'$, il existe donc $P \in \mathcal{GL}_n(\mathbb{K})$ tel que $P^{-1}AP$ soit triangulaire supérieure. Notons $Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right)$. Il s'agit d'une matrice inversible de $\mathcal{M}_{n+1}(\mathbb{K})$ dont l'inverse est $Q^{-1} = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right)$ (il suffit de vérifier que le produit vaut $I_{n+1}$ ).

Un produit par blocs donne alors :

$$
\begin{array}{c} Q^{-1} \mathrm{Mat}_{\mathcal {B}} (u) Q = \left( \begin{array}{cc} 1 & 0 \\ 0 & P^{-1} \end{array} \right) \left( \begin{array}{cc} \lambda & L \\ 0 & A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) \\ = \left( \begin{array}{cc} \lambda & L \\ 0 & P^{-1} A \end{array} \right) \left( \begin{array}{cc} 1 & 0 \\ 0 & P \end{array} \right) = \left( \begin{array}{cc} \lambda & L P \\ 0 & P^{-1} A P \end{array} \right). \end{array}
$$

Ainsi $Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q$, qui est la matrice de u dans une certaine base de E, est triangulaire supérieure, ce qui permet de conclure que u est trigonalisable. Cela prouve $H_{n+1}$. ☐

<!-- p. 27 -->

Ex. 40. Comme une matrice et sa transposée ont même polynôme caractéristique, on en déduit qu'une matrice A est trigonalisable si, et seulement si, $A^{T}$ est trigonalisable.

Ex. 41. Si u est trigonalisable et si F est un sous-espace vectoriel de E stable par u, alors l'endomorphisme induit $u_{F}$ est aussi trigonalisable.

En effet, le polynôme caractéristique de $u_{F}$ divise celui de u qui est scindé. Ainsi, le polynôme caractéristique de $u_{F}$ est scindé donc $u_{F}$ est trigonalisable.

Çorollaire 36

Si $E$ est un $\mathbb{C}$ -espace vectoriel de dimension finie, alors tout endomorphisme de $E$ est trigonalisable.

Toute matrice carrée à coefficients dans $\mathbb{C}$ est trigonalisable sur $\mathbb{C}$.

Démonstration. Le théorème de d'Alembert-Gauss nous dit que le polynôme caractéristique est scindé, ce qui permet de conclure d'après le théorème 35 de la page précédente.

Ex. 42. Soit $A = \left( \begin{array}{ccc}0 & 3 & 3\\ -1 & 8 & 6\\ 2 & -14 & -10 \end{array} \right).$

On peut remarquer que l'on a $C_{3}-C_{2}=2C_{1}$, donc que $A$ n'est pas inversible.

- Calculons $\chi_A$. Soit $\lambda \in \mathbb{K}$. L'opération $C_2 \leftarrow C_2 + 2C_1 - C_3$ donne :

$$
\chi_{A} (\lambda) = \left| \begin{array}{ccc} \lambda & 2 \lambda & -3 \\ 1 & \lambda & -6 \\ -2 & -\lambda & \lambda + 10 \end{array} \right| = \lambda \left| \begin{array}{ccc} \lambda & 2 & -3 \\ 1 & 1 & -6 \\ -2 & -1 & \lambda + 10 \end{array} \right|.
$$

Les opérations élémentaires $L_1 \leftarrow L_1 - 2L_2$ et $L_3 \leftarrow L_3 + L_2$, puis un développement par rapport à la deuxième colonne, donnent :

$$
\chi_{A} (\lambda) = \lambda \left| \begin{array}{ccc} \lambda - 2 & 0 & 9 \\ 1 & 1 & -6 \\ -1 & 0 & \lambda + 4 \end{array} \right| = \lambda \left| \begin{array}{cc} \lambda - 2 & 9 \\ -1 & \lambda + 4 \end{array} \right| = \lambda \left(\lambda + 1\right)^{2}.
$$

Une liste de valeurs propres de A est donc $(0, -1, -1)$. Comme la matrice :

$$
A + I_{3} = \left( \begin{array}{ccc} 1 & 3 & 3 \\ -1 & 9 & 6 \\ 2 & -14 & -9 \end{array} \right)
$$

n'est pas de rang 1, la dimension de $E_{-1}(A)$ n'est pas égale à 2, ordre de multiplicité de la valeur propre -1. D'après le théorème 29 de la page 113, la matrice $A$ n'est pas diagonalisable.

- Comme $\chi_{A}$ est scindé, la matrice $A$ est trigonalisable, d'après le théorème 35 de la page précédente.

En étudiant les systèmes AX = 0 et AX = -X, on obtient facilement que :

$$
E_{0} (A) = \operatorname{Vect} (u) \quad \mathsf {a v e c} \quad u = \left( \begin{array}{c} 2 \\ 1 \\ -1 \end{array} \right) \qquad \text { et } \qquad E_{-1} (A) = \operatorname{Vect} (v) \quad \mathsf {a v e c} \quad v = \left( \begin{array}{c} 3 \\ 3 \\ -4 \end{array} \right).
$$

<!-- p. 28 -->
On peut compléter $(u,v)$ en une base de $K^{3}$ à l'aide de $w=\left(\begin{array}{c}1\\0\\0\end{array}\right)$

En notant $P = \begin{pmatrix} 2 & 3 & 1 \\ 1 & 3 & 0 \\ -1 & -4 & 0 \end{pmatrix}$, la matrice de passage de la base canonique de $K^{3}$ à la base $(u, v, w)$, il existe $(\alpha, \beta, \gamma) \in \mathbb{K}^{3}$ tel que :

$$
P^{-1} A P = \left( \begin{array}{ccc} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{array} \right) \quad \text { avec } \quad \gamma = -1 \quad \text { puisque tr } A = -2.
$$

On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à A, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

Théorème 37 (Théorème de Cayley-Hamilton)

Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_{u}(u)=0$.
