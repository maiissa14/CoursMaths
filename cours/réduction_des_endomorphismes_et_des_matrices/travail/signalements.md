# Signalements : réduction_des_endomorphismes_et_des_matrices

## I

COMPLETE | R4 | corps/I.tex | L15 p.4 | définitions de sous-espace stable et d'endomorphisme induit non énoncées | définition de la stabilité et de u_F avant la propriété
COMPLETE | R10 | preuves/I.tex | L15 p.4 | aucune justification | u envoie chaque générateur sur un générateur, puis linéarité
COMPLETE | R16 | preuves/I.tex | L22 p.5 | preuve absente | différence de deux décompositions, puis décomposition du vecteur nul pour la réciproque
COMPLETE | R17 | preuves/I.tex | L22 p.6 et L19 p.7 | preuve absente | famille génératrice et libre, puis réciproque par les coordonnées
COMPLETE | R20 | preuves/I.tex | L25 p.9 | preuve absente | formule de changement de base dans les deux sens
COMPLETE | R21 | preuves/I.tex | L25 p.9 | trois vérifications absentes | matrices I_n, P inverse et PQ
COMPLETE | R23 | preuves/I.tex | L25 p.9 | preuve absente | linéarité, produit, unité, application réciproque
COMPLETE | R26 | preuves/I.tex | L15 p.8 | égalité des traces de deux matrices semblables seulement rappelée | calcul par tr(MN)=tr(NM)
COMPLETE | R27 | preuves/I.tex | L15 p.8 | preuve de tr(AB)=tr(BA) absente | somme double échangée, puis passage aux endomorphismes
ERREUR | R31 | corps/I.tex | L15 p.8 | première ligne des deux matrices par blocs laissée vide hors de la diagonale (donc nulle) | mettre des coefficients quelconques (croix) sur la première ligne à droite de λ1 dans la première matrice, et sur les deux premières lignes à droite du bloc diagonal dans la seconde | seule la stabilité de la droite est supposée, donc u(e_j) peut avoir une composante sur e_1

## II

COMPLETE | R38 | preuves/II.tex | L23 p.2 | preuve absente (décision : à compléter) | λx=μx donne (λ-μ)x=0 avec x non nul
COMPLETE | R56 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | récurrence sur k pour u^k(x)=λ^k x
COMPLETE | R59 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | théorème du rang
COMPLETE | R65 | exemples/II.tex | L20 p.1 | exercice sans corrigé (décision : à compléter) | corrigé des deux questions
COMPLETE | R68 | preuves/II.tex | L18 p.19 | existence d'un vecteur non nul (décision : E non nul) | hypothèse E non nul ajoutée à l'énoncé et utilisée
COMPLETE | R69 | preuves/II.tex | L24 p.3 | preuve absente (décision : à compléter) | comparaison des coefficients de x, y et x+y, cas lié et libre
COMPLETE | R73 | preuves/II.tex | L18 p.20 | calcul arrêté à x=λ²x | conclusion λ=1 ou λ=-1
COMPLETE | R73 | preuves/II.tex | L18 p.20 | cas s=id et s=-id non traités (décision) | spectre réduit à {1} puis à {-1}
COMPLETE | R76 | exemples/II.tex | L22 p.2 | hypothèse oubliée : pour n=1 la valeur propre 1 n'existe pas | hypothèse n≥2
COMPLETE | R79 | exemples/II.tex | L20 p.2 | exercice sans corrigé (décision : à compléter) | Sp=N, E_k(u)=Vect(X^k)
COMPLETE | R89 | preuves/II.tex | L24 p.5 | preuve absente (décision : à compléter) | E_λ(u_F)=E_λ(u)∩F puis caractérisation des valeurs propres
COMPLETE | R96 | preuves/II.tex | L26 p.1 | preuve absente (décision : à compléter) | regroupement par valeur propre et somme directe
EVITEE | R39 | - | L18 p.5 | « tout vecteur de Vect(x) est vecteur propre » est faux (C1) : seulement cité dans l'encadré Erreur à éviter
EVITEE | R45 | - | L18 p.6 | « or u = id_E ∈ L(E) » remplacé par u-λid_E endomorphisme (L19 p.2)
EVITEE | R46 | - | L18 p.6 | « = x·(αx+βx') » remplacé par λ(αx+βx') (décision)
EVITEE | R51 | - | L18 p.7 | « E_λ(u) = (0_E) » lu ≠ (décision)
EVITEE | R61 | - | L18 p.12 | « λid_E - u(x) = 0_E » écrit (λid_E-u)(x)=0_E
EVITEE | R70 | - | L18 p.19 | « λx = λx × λx » mal lu : écrit λx = λ×λx, comme le confirme la ligne suivante (λ-λ²)x=0
EVITEE | R70 | - | L18 p.19 | « E_0(p) = 0 » : écrit E_0(p)=G, donné juste avant dans la source
EVITEE | R73 | - | L18 p.20 | « E_1(s) = G » remplacé par E_-1(s)=G (L18 p.7)
EVITEE | R75 | - | L22 p.8 | « symétrie, f²=-f » : écrit « opposé d'un projecteur » (C2) ; ±X^a(X+1)^b devient X^a(X+1)^b (D1)
EVITEE | R77 | - | L18 p.20 | « E_λ(d) = 1 » écrit dim E_λ(d)=1
EVITEE | R77 | - | L19 p.3 | « Ker(φ-λid) » pour ψ non reproduit
EVITEE | R78 | - | L18 p.20 | « D(P) = P » écrit D(P)=P'
EVITEE | R78 | - | L18 p.21 | système « na_n=0, 2a_n=0 » mal lu : réécrit d'après la ligne précédente de la source (a_1=…=na_n=0)
EVITEE | R79 | - | L18 p.7 | formule φ(P)=XP ignorée (décision)
EVITEE | R85 | - | L18 p.8 | « A de taille (n-k)×k, bloc O_{n-k} » : écrit A de taille k×(n-k), bloc nul (n-k)×k en bas à gauche (décision)
EVITEE | R92 | - | L22 p.5 | « famille de n-1 vecteurs » (au lieu de r-1) non reproduit
ERREUR | R351 | exemples/II.tex | L25 p.15 | exp(x/x) | exp(x/λ) | solution de f = λf'

## III

COMPLETE | R106 | preuves/III.tex | L26 l.73 | propriété sans démonstration (décision du tableau) | preuve par récurrence de A^kX = λ^kX avec X non nul
COMPLETE | R112 | preuves/III.tex | L24 p.8 | preuve en une phrase (même endomorphisme) | égalité des spectres et des dimensions par R109
COMPLETE | R118 | exemples/III.tex | L21 p.3 | absence d'autres valeurs propres annoncée pour plus tard | A - λI inversible si λ n'est aucun des λ_i
COMPLETE | R121 | preuves/III.tex | L19 p.4 | exercice sans corrigé (décision du tableau) | preuve par la transposée
COMPLETE | R123 | preuves/III.tex | L24 p.7 | matrice extraite indiquée sur la figure seulement | suppression de la première colonne et de la dernière ligne
COMPLETE | R124 | exemples/III.tex | L21 p.2 | calcul de AX_2 laissé au lecteur | calcul écrit
COMPLETE | R124 | exemples/III.tex | L21 p.2 | résolution du système non écrite | résolution écrite
COMPLETE | R124 | exemples/III.tex | L21 p.6 | déterminant remplacé par des pointillés | développement du déterminant
COMPLETE | R129 | preuves/III.tex | L24 p.9 | cas général du sous-corps non démontré | même argument de déterminant sur K' et K
COMPLETE | R134 | preuves/III.tex | L24 p.9 | preuve remplacée par « en adaptant la démonstration » | conjugaison de AX = λX
ERREUR | R123 | preuves/III.tex | L24 p.7 | A = (matrice de la forme de A - λI_n) | A - λI_n = (matrice) | la phrase annonce la forme de A - λI_n
ERREUR | R124 | exemples/III.tex | L21 p.2 | ensemble des solutions formé des colonnes (t, t) à deux lignes | colonnes (t, t, t) | le système a trois inconnues et X_3 = (1, 1, 1)
ERREUR | R353 | exemples/III.tex | L25 p.16 | u(e_i)=a e_i+b e_(2p-i) | u(e_i)=a e_i+b e_(2p+1-i) | la dernière colonne est la colonne 2p
COMPLETE | R353 | exemples/III.tex | L25 p.16 | cas b=0 non traité | A=aI, seule valeur propre a
COMPLETE | R353 | exemples/III.tex | L25 p.16 | valeur a-b obtenue par la seule trace | calcul direct de u(e_i-e_(2p+1-i))
COMPLETE | R353 | exemples/III.tex | L25 p.16 | absence d'autre valeur propre | base de 2p vecteurs propres et dimensions p

## IV

COMPLETE | R143 | preuves/IV.tex | L18 p.10 | récurrence sans initialisation | cas n = 1 et hypothèse de récurrence précisée (unitaire, coefficient de X^{n-2})
COMPLETE | R144 | preuves/IV.tex | L18 p.10 | coefficient de X^{n-1} non établi (décision du tableau) | récurrence sur le premier terme du développement
COMPLETE | R149 | exemples/IV.tex | L20 p.3 | mise en garde sans contre-exemple (décision du tableau) | I_2 et la matrice triangulaire (1,1),(0,1)
COMPLETE | R156 | corps/IV.tex | L22 p.9 | hypothèse E non nul (décision du tableau) | dimension finie non nulle, n au moins 1
COMPLETE | R158 | preuves/IV.tex | L24 p.14 | TVI cité sans les limites | limites en moins et plus l'infini
COMPLETE | R162 | preuves/IV.tex | L21 p.7 | récurrence seulement annoncée ; cas triangulaire inférieur non traité | récurrence écrite ; transposition
COMPLETE | R164 | corps/IV.tex | L20 p.5 | hypothèse F et G non nuls oubliée pour les spectres | hypothèse ajoutée
COMPLETE | R174 | exemples/IV.tex | L19 p.4 | calcul de χ et des sous-espaces propres non écrit ; matrice dans la base propre demandée sans réponse | factorisation, systèmes, diag(1,2,-4)
COMPLETE | R176 | exemples/IV.tex | L24 p.18 | cas θ multiple de π (décision du tableau) | A = cos θ I_2
ERREUR | R144 | preuves/IV.tex | L18 p.10 | +Σ (-1)^{i+n} a_{i,n} Δ_{i,n} | -Σ (-1)^{i+n} a_{i,n} Δ_{i,n} | les coefficients de la dernière colonne sont -a_{i,n}
ERREUR | R165 | preuves/IV.tex | L24 p.12 | α = a_0 + a_1λ + … + a_2 λ^{n-2} + a_{n-1}λ^{n-1} - λ^n | a_{n-2} λ^{n-2} | indice du terme de degré n-2
EVITEE | R136 | - | L19 p.4 | dernière ligne écrite avec m_{n,n-1} sans signe moins : écrit -m_{n,n-1} comme dans les autres sources
COQUILLE | R143 | preuves/IV.tex | L19 p.4 | χ_u = det(XI_n - M) | χ_A = det(XI_n - A)

## V

COMPLETE | R179 | corps/V.tex | L19 p.5 | contre-exemple à la condition sans Q(α) non nul (décision C4) | P=(X-α)^2 avec p=1
EVITEE | R179 | - | L19 p.5 | conditions données comme équivalentes à la multiplicité exactement p : placées en Erreur à éviter (décision C4)
COMPLETE | R183 | exemples/V.tex | L18 p.11 | question sans réponse sur quatre polynômes | seul X^2+4X+4 est scindé sur R
COMPLETE | R192 | preuves/V.tex | L19 p.6 | preuve absente, demandée par la décision | conjugaison de la factorisation de χ
COMPLETE | R193 | preuves/V.tex | L18 p.15 | précision « comptées avec multiplicité » et preuve, demandées par la décision | dernière racine réelle par la trace
COMPLETE | R199 | exemples/V.tex | L18 p.22 | opérations sur le déterminant non écrites | C1←C1−C2 puis L2←L2+L1
ERREUR | R199 | exemples/V.tex | L18 p.22 | (3x+2y-2z ; -x+2 ; x+y) | -x+z (écrit dans le cours) | le système résolu ensuite donne -x+z=y
ERREUR | R199 | exemples/V.tex | L18 p.22 | troisième déterminant commençant par x-2 et 2 | première ligne (X-1, -2, 2) (écrit dans le cours) | la ligne suivante factorise X-1
ERREUR | R199 | exemples/V.tex | L18 p.22 | x+y-2=0 | x+y-z=0 (écrit dans le cours) | x+y=z dans le même système
ILLISIBLE | R199 | exemples/V.tex | L18 p.22 | les deux vecteurs engendrant E_1
COMPLETE | R199 | exemples/V.tex | L18 p.22 | base de E_1 illisible | (1,0,1) et (0,1,1)
ERREUR | R199 | exemples/V.tex | L18 p.22 | dim(Re(I_3-A)) | dim Ker(I_3-A) (écrit dans le cours) | théorème du rang appliqué juste après
EVITEE | R200 | - | L18 p.23 | m(-1)=2 et m(1)=1 remplacé par m(1)=2 et m(-1)=1
COMPLETE | R200 | exemples/V.tex | L18 p.23 | sous-espaces propres non calculés | E_1=Vect(1,0,1), E_-1=Vect(1,1,2)
ERREUR | R196 | preuves/V.tex | L18 p.11 | bloc X-λ sans identité | (X-λ)I_p (écrit dans le cours) | taille p du bloc, comme dans L22
ERREUR | R204 | exemples/V.tex | L18 p.24 | vecteur propre (1/7) | (1,1,1) (écrit dans le cours) | somme des colonnes égale à (4,4,4)
ERREUR | R204 | exemples/V.tex | L18 p.24 | troisième ligne de u : -x+4y+2 | -x+4y+z (écrit dans le cours) | matrice A
ERREUR | R204 | exemples/V.tex | L18 p.24 | ligne 2 de -I_3-A : (-1, -5, -1) | (1, -5, -1) (écrit dans le cours) | système et relation 3C1+C2=2C3
ERREUR | R204 | exemples/V.tex | L18 p.24 | 2x+2z=-2 | 2x+2z=-z (écrit dans le cours) | système suivant 2x+3z=0
ERREUR | R204 | exemples/V.tex | L18 p.24 | ou (1I_3-A)X=0 | (-1I_3-A)X=0 (écrit dans le cours) | valeur propre -1
ERREUR | R204 | exemples/V.tex | L18 p.24 | E_y(A) | E_-1(A) (écrit dans le cours) | valeur propre -1
ERREUR | R204 | exemples/V.tex | L18 p.24 | dim E_-1(A) = -1 | 1 (écrit dans le cours) | rang 2 en dimension 3
EVITEE | R204 | - | L18 p.24 | « -1 n'est pas valeur propre » non recopié
COMPLETE | R204 | exemples/V.tex | L18 p.24 | justification de la multiplicité de 4 et de l'existence de la troisième valeur propre | dim E_4 ≥ 2 puis R196 et R193
COMPLETE | R205 | exemples/V.tex | L18 p.16 | exercice sans corrigé, demandé par la décision | 5, 4 et -1
COMPLETE | R200 | exemples/V.tex | L18 p.23 | opération sur les lignes non écrite | L3←L3−L1
COMPLETE | R354 | methodes/V.tex | L25 p.15 | rang 2 : la trace ne suffit pas | relation supplémentaire par la trace de A²
COMPLETE | R355 | exemples/V.tex | L25 p.15 | hypothèse n au moins 2 oubliée | n au moins 2

## VI

COMPLETE | R212 | preuves/VI.tex | L22 p.11 | réciproque démontrée seulement pour K^n et l'endomorphisme canoniquement associé | passage à E quelconque muni de la base B
COMPLETE | R230 | preuves/VI.tex | L25 p.7 | écriture u = somme des λ p_λ sans preuve | décomposition de x sur les sous-espaces propres
COMPLETE | R231 | exemples/VI.tex | L25 p.12 | conclusion par le polynôme minimal (exclu) | u symétrie donc diagonalisable, valeurs propres 1 et -1
COMPLETE | R233 | exemples/VI.tex | L22 p.18 | exercice du bloc à 1 sur la diagonale et la surdiagonale sans corrigé | χ_A, unique valeur propre 1, dim E_1 = 1, non diagonalisable
COMPLETE | R234 | preuves/VI.tex | L20 p.6 | résultat sans preuve, cas de trace nulle absent (ajouté aussi à l'énoncé du corps) | preuve par χ et dim du noyau, trace nulle : non diagonalisable
COMPLETE | R235 | exemples/VI.tex | L20 p.6 | exercice sur J et K sans corrigé | valeurs propres, bases des sous-espaces propres, P et D pour J puis K = I + 5J
COMPLETE | R237 | preuves/VI.tex | L20 p.6 | puissances et inverse sans preuve | preuve avec PDP^{-1}
COMPLETE | R238 | exemples/VI.tex | L19 p.7 | non-stabilité affirmée sans contre-exemple | contre-exemples pour la somme et le produit
COMPLETE | R239 | preuves/VI.tex | L24 p.25 | preuve par polynôme annulateur (exclu) | F somme des F ∩ E_λ(u), composantes isolées par les u - λ id
COMPLETE | R243 | exemples/VI.tex | L23 p.5 | pas de contre-exemple | matrice de lignes (1,i) et (i,-1), de carré nul
COMPLETE | R246 | exemples/VI.tex | L22 p.15 | exercice : trouver une base de vecteurs propres | vecteurs formés des puissances des racines n-ièmes de l'unité
COMPLETE | R247 | preuves/VI.tex | L19 p.8 | exercice sans corrigé (condition ajoutée aussi à l'énoncé du corps) | diagonalisable si et seulement si P scindé à racines simples, via la transposée
COMPLETE | R252 | exemples/VI.tex | L21 p.13 | X_1 et X_3 donnés par « de même » | résolution de AX = X et AX = 2X
COMPLETE | R256 | exemples/VI.tex | L18 p.25 | diagonalisation demandée mais non faite | vecteurs propres (1,1,1), (1,1,-1), (1,-1,-1), P et D
COMPLETE | R267 | exemples/VI.tex | L19 p.8 | A non diagonalisée | vecteurs propres (0,1,1), (1,0,1), (1,1,0), P et D
ERREUR | R214 | - | L18 p.15 | les coefficients diagonaux (de A) sont les valeurs propres de A | les coefficients diagonaux de D sont les valeurs propres de A | version correcte de L20 p.5 déjà utilisée dans corps/VI.tex
ERREUR | R227 | preuves/VI.tex | L18 p.15 | \sum_{i=1}^{n}1=n | \sum_{i=1}^{p}1=n | p est le nombre de valeurs propres distinctes, recopié tel quel
ERREUR | R229 | preuves/VI.tex | L18 p.23 | B_G=(g_{m+1},…,g_m) | (g_{r+1},…,g_n) avec r = dim F | version correcte déjà écrite (dim G = n - r)
ERREUR | R252 | exemples/VI.tex | L21 p.12 | ensemble des solutions et X_2 à deux composantes : (0,t) | (0,t,t) | X_2=(0,1,1) donné par la même source, version correcte écrite
ERREUR | R255 | exemples/VI.tex | L27 p.3 | x+4y+z=0 | x-4y+z=0 | deuxième équation de AX=-X, recopiée telle quelle
ERREUR | R256 | exemples/VI.tex | L18 p.25 | dim E_2(A)=dim E_2(A)=dim E_4(A)=1 | dim E_{-2}(A)=dim E_2(A)=dim E_4(A)=1 | recopié tel quel
ERREUR | R257 | exemples/VI.tex | L22 p.16 | E_1 = {(x,-x+y)} et E_2 = {(0,0_z)} à deux composantes | (x,y,-x+y) et (0,0,z) | versions correctes écrites, d'après x-y+z=0 et X_3=(0,0,1) de la même source
COMPLETE | R357 | preuves/VI.tex | L25 p.17 | preuve par polynôme annulateur, hors de ce cours | décomposition X=(X-MX/t)+MX/t et cas t=0

## VII

COMPLETE | R278 | preuves/VII.tex | L24 p.26 | preuve remplacée par « comme pour la diagonalisation » | les deux sens par la matrice de passage
COMPLETE | R282 | preuves/VII.tex | L24 p.27 | « en adaptant la démonstration » | récurrence avec la première valeur propre de la liste
COMPLETE | R288 | preuves/VII.tex | L19 p.10 | seul indice : la trigonalisabilité | A^k = P T^k P^-1 et diagonale de T^k
COMPLETE | R292 | methodes/VII.tex | L19 p.10 | comment choisir e_2 pour obtenir 1 | remplacement de e_2 par e_2/a
COMPLETE | R298 | exemples/VII.tex | L24 p.28 | résolution des systèmes AX=0 et AX=-X non faite | résolution des deux systèmes
COMPLETE | R299 | exemples/VII.tex | L19 p.11 | exercice sans corrigé (décision : à compléter) | calcul de chi, sous-espaces propres et trigonalisation
COMPLETE | R300 | exemples/VII.tex | L25 p.19 | début de l'exemple perdu | base de E_1(A) et forme de T
COMPLETE | R301 | corps/VII.tex | L19 p.11 | exposant k au moins 1 | k dans N*
COMPLETE | R302 | exemples/VII.tex | L19 p.11 | indice non calculé | M^2 non nulle, M^3 nulle, indice 3
COMPLETE | R304 | corps/VII.tex | L19 p.12 | hypothèse n au moins 2 pour la non-diagonalisabilité | pour n au moins 2
COMPLETE | R305 | exemples/VII.tex | L15 p.4 | aucune preuve (décision : à compléter) | base (u(x),x)
COMPLETE | R306 | preuves/VII.tex | L20 p.8 | chi, trace et déterminant non traités | chi=X^n par les valeurs propres complexes, trace et déterminant nuls
COMPLETE | R307 | preuves/VII.tex | L19 p.12 | T^n=0 donné par simple indication | drapeau stable envoyé cran par cran
COMPLETE | R308 | preuves/VII.tex | L25 p.8 | aucune preuve (décision : à compléter) | cycle d'implications par R303, R306, R280, R307
ERREUR | R292 | methodes/VII.tex | L19 p.10 | u vaut alors lambda id_F | u vaut alors lambda id_E | l'espace est E
ERREUR | R296 | exemples/VII.tex | L18 p.25 | T = P^-1 A P = 1/4 (...) | facteur 1 au lieu de 1/4 | det P = 1
EVITEE | R293 | - | L19 p.11 | matrice de la valeur propre triple écrite avec lambda partout, selon la décision
EVITEE | R310 | - | L27 p.9 | écrit det(P(I+T)P^-1), selon la décision
EVITEE | R280 | - | L19 p.9 | P'^-1 M P' remplacé par P'^-1 M' P' (version juste dans L24)
EVITEE | R296 | - | L18 p.25 | A C_1 = -1 C_1 écrit 1 C_1, conforme à la valeur propre 1 de la décision
COQUILLE | R296 | exemples/VII.tex | L18 p.25 | det(x_2-A) et 1 = .a+0 | det(XI_2-A) et 1 = -a+0
COQUILLE | R297 | exemples/VII.tex | L23 p.15 | colonne (x,y) à deux composantes | colonne X = (x,y,z)

## VIII

COMPLETE | R315 | exemples/VIII.tex | L15 p.12 | justification fausse de la liberté de la famille | réunion de familles libres, renvoi à R96
EVITEE | R315 | - | L15 p.12 | la famille est dite libre comme vecteurs propres de valeurs propres distinctes alors que e1 et e2 ont la même ; remplacé par l'énoncé R96
COMPLETE | R316 | exemples/VIII.tex | L18 p.26 | vecteur de E_5, matrice P, inverse de P et produit final faux dans la source | E_5 dirigé par (1,2,1), P^{-1} de lignes ½(1,-1,1), ½(-2,0,2), ½(1,1,-1), A^n recalculé
EVITEE | R316 | - | L18 p.26 | E_5 dirigé par (1,2,1) et première ligne ½(1,-1,1), version de la décision
EVITEE | R316 | - | L18 p.26 | coefficients (1,1) 2×3+5^n et (3,1) -3+5^n et troisième ligne du produit PD^n faux, recalculés
COQUILLE | R316 | exemples/VIII.tex | L18 p.26 | c_1 - c_1 + c_3 et x-s | C_1 ← C_1 + C_3 et X-5
COMPLETE | R319 | exemples/VIII.tex | L18 p.26 | première méthode arrêtée à la conjecture | relations de récurrence sur a_n et b_n et leur résolution
COMPLETE | R319 | exemples/VIII.tex | L18 p.27 | dernière matrice fausse | coefficient (1,3) n(n+3)2^{n-3}, diagonale 2^n
EVITEE | R319 | - | L18 p.27 | la dernière matrice fausse de T^n n'est pas reprise
COMPLETE | R321 | preuves/VIII.tex | L17 p.11 | « par récurrence » sans preuve | récurrence sur p rédigée
COMPLETE | R322 | corps/VIII.tex | L17 p.11 | hypothèse trigonalisables oubliée | ajoutée
COMPLETE | R324 | preuves/VIII.tex | L17 p.12 | aucune preuve, demandée par la décision | stabilité par combinaison linéaire et composition
COMPLETE | R329 | preuves/VIII.tex | L17 p.12 | exemple donné seulement pour I_2, cas λ=0 en question | cas général λ non nul par blocs et cas λ=0 par matrices de carré nul
COMPLETE | R332 | exemples/VIII.tex | L27 p.10 | preuve par polynôme annulateur, écarté par la décision | λ²=-1 par AX=λX, multiplicités conjuguées, trigonalisation sur C
ERREUR | R330 | exemples/VIII.tex | L27 p.7 | y^2 = 2 | t^2 = 2 | la ligne suivante donne t = ±√2
COMPLETE | R334 | corps/VIII.tex | L19 p.13 | équation caractéristique non écrite, racine double nulle non exclue | r²=ar+b, racine double non nulle
COMPLETE | R333 | methodes/VIII.tex | L19 p.13 | racine double nulle non exclue | supposée non nulle
COMPLETE | R339 | preuves/VIII.tex | L19 p.14 | égalité de E_p et du sous-espace engendré non justifiée | inclusion et dimension
ERREUR | R339 | preuves/VIII.tex | L19 p.14 | λ_1,…,λ_n ∈ K | λ_1,…,λ_p ∈ K | la matrice est de taille p
COQUILLE | R337 | preuves/VIII.tex | L19 p.14 | ν_{n+p} | v_{n+p}
COMPLETE | R340 | exemples/VIII.tex | L20 p.4 | exercice sans corrigé | corrigé rédigé
EVITEE | R342 | - | L19 p.15 | C_i ∈ R remplacé par C_i ∈ K, comme dans le théorème de la même source
ERREUR | R346 | corps/VIII.tex | L19 p.16 | X = (y, y', …, y^{(n-1)}) | X = (x, x', …, x^{(n-1)}) | l'inconnue de l'équation est x

## lecteur

ECARTE | L15.8,L15.11,L15.33,L15.34,L15.39,L15.57,L15.59,L17.1,L17.2,L17.3,L17.4,L17.5,L17.7,L17.8,L17.22,L17.23,L19.80,L24.24,L24.55,L24.56,L24.141,L24.142,L24.143,L24.144,L24.145,L24.146,L24.148,L24.168,L24.169,L25.1,L25.2,L25.3,L25.4,L25.5,L25.6,L25.17,L25.18,L25.19,L25.31,L25.41,L25.42,L25.45,L25.47,L25.50,L25.51,L25.55,L25.62,L25.65,L25.70,L25.73,L25.80,L25.82,L25.83,L25.85,L27.10,L27.15,L27.18,L28.24,L28.55,L28.56,L28.141,L28.142,L28.143,L28.144,L28.145,L28.146,L28.148,L28.168,L28.169 | hors chapitre : polynômes d'endomorphismes (annulateurs, polynôme minimal, lemme des noyaux, Cayley-Hamilton, sous-espaces caractéristiques, Dunford), traités dans leur propre cours
ECARTE | L15.21,L18.1,L19.2,L19.68,L19.72,L21.11,L24.1,L28.1 | ornement ou portrait, voir figures.md
ECARTE | L17.13,L17.21,L19.56,L19.99,L19.111,L19.117,L20.30,L20.37,L20.43,L20.57,L21.10,L21.33,L21.41,L22.24,L22.40 | exercice sans corrigé
ECARTE | L18.2,L27.1 | texte de programme ou liste de thèmes, sans notion
ECARTE | L22.1 | rappel de la définition d'un endomorphisme, hors du chapitre
ECARTE | L27.21 | hors chapitre : polynômes annulateurs ; en plus la source se trompe de signe, avec A²+7A+10I=0 les valeurs propres sont -2 et -5
ERREUR | R200 | - | L18 p.23 | m(-1)=2 et m(1)=1 | m(1)=2 et m(-1)=1 | le polynôme trouvé juste avant est (X-1)²(X+1)
ERREUR | R316 | - | L18 p.26 | E_5 dirigé par (1,-2,1) et première ligne de P^-1 (2,-1,1)/2 | E_5 dirigé par (1,2,1) et première ligne (1,-1,1)/2 | A(1,2,1)=5(1,2,1), et la formule de A^n redonne A pour n=1
ERREUR | R319 | - | L18 p.27 | dernière matrice de T^n | coefficient (1,3) n(n+3)2^(n-3) et diagonale 2^n | la matrice juste avant est la bonne, vérifiée pour n=2 et n=3
ERREUR | R204 | - | L18 p.24 | -1 n'est pas valeur propre | -1 est valeur propre, E_-1 dirigé par (-3,-1,2) | A(-3,-1,2)=(3,1,-2)
ERREUR | R293 | - | L19 p.11 | valeur propre triple, diagonale λ1, λ2, λ2 | diagonale λ, λ, λ | la valeur propre est unique
ERREUR | R310 | - | L27 p.9 | det(P(I+N)P^-1) | det(P(I+T)P^-1) | N=PTP^-1 donc I+N=P(I+T)P^-1
CONTRADICTION | R39 | - | L18 p.5, L22 p.1 | tout vecteur de Vect(x) est propre, ou seulement les multiples non nuls | L22, le vecteur nul est dans Vect(x) et n'est pas propre
CONTRADICTION | R75 | - | L22 p.8, L23 p.5 | une symétrie vérifie f²=-f, ou s²=id | L23, l'exemple de L22 est gardé pour l'opposé d'un projecteur (id est une symétrie et id²=id)
CONTRADICTION | R104 | - | L18 p.12, L23 p.3 | E_λ(A) est l'ensemble des vecteurs propres, ou le noyau de A-λI | L23, le noyau contient aussi le vecteur nul
CONTRADICTION | R179 | - | L19 p.5, L20 p.3 | multiplicité p si P=(X-α)^p Q, avec ou sans Q(α) non nul | L20, avec Q(α) non nul et, pour les dérivées, P^(p)(α) non nul (X² s'écrit aussi (X-0)Q avec Q=X)
ILLISIBLE | L25 p.19 | début de l'exemple de trigonalisation (choix de u_1 et u_2, matrice T), reconstitué dans la décision
ERREUR | R353 | - | L25 p.16 | u(e_i)=a e_i+b e_(2p-i) | u(e_i)=a e_i+b e_(2p+1-i) | pour i=1 la dernière colonne est la colonne 2p, et e_(2p-i) redonnerait e_p pour i=p
