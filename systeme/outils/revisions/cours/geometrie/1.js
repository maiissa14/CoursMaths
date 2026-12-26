// Dessins communs au cours de géométrie (coordonnées mathématiques, repère orthonormé)
// ["s",A,B,c,tirets] segment · ["v",A,B,c] flèche · ["p",A,nom,c,dx,dy] point · ["t",A,texte,c] texte
// ["c",O,r,c] cercle · ["g",[points],c] polygone teinté · ["a",O,r,a0,a1,c] arc · ["l",[points],c,tirets] ligne
// couleur : i encre, m gris, r rouge, b bleu, o orange, x violet ; « ! » = apparaît. Texte « ^u » = vecteur u.
const GEO=([x0,x1,y0,y1],els,{w=560,max=440,nom="Figure"}={})=>{const k=w/(x1-x0),H0=k*(y1-y0),X=p=>((p[0]-x0)*k).toFixed(1),Y=p=>((y1-p[1])*k).toFixed(1),
C=c=>({i:"var(--ink)",m:"var(--mut)",r:"var(--red)",b:BL,o:VE,x:VI})[(c||"i")[0]],N=c=>c&&c.includes("!")?' class="new"':"",
T=(x,y,s,c,a="middle")=>{const v=s[0]=="^";if(v)s=s.slice(1);return`<text style="font-size:20px;stroke:none;fill:${C(c)}"${N(c)} x="${x}" y="${y}" text-anchor="${a}">${s}</text>`+(v?`<path${N(c)} d="M${+x-7} ${y-18}h13l-4 -3m4 3l-4 3" stroke="${C(c)}" stroke-width="1.6" fill="none"/>`:"")},
L=(d,c,t,e=2)=>`<path${N(c)} d="${d}" fill="none" stroke="${C(c)}" stroke-width="${e}"${t?' stroke-dasharray="6 6"':""}/>`,
P=a=>a.map((p,i)=>(i?"L":"M")+X(p)+" "+Y(p)).join("");
return`<svg class="gr" style="max-width:${max}px" viewBox="0 0 ${w} ${H0.toFixed(0)}" role="img" aria-label="${nom}">${els.map(([t,a,b,c,d,e])=>{
if(t=="s")return L(P([a,b]),c,d);
if(t=="l")return L(P(a),b,c);
if(t=="v"){const p=+X(a),q=+Y(a),r=+X(b),s=+Y(b),g=Math.atan2(s-q,r-p),h=z=>`L${(r-13*Math.cos(g+z)).toFixed(1)} ${(s-13*Math.sin(g+z)).toFixed(1)}`;return L(`M${p} ${q}L${r} ${s}`,c,d,3)+`<path${N(c)} d="M${r} ${s}${h(.42)}${h(-.42)}Z" fill="${C(c)}"/>`}
if(t=="p")return`<circle${N(c)} cx="${X(a)}" cy="${Y(a)}" r="5" fill="${C(c)}"/>`+(b?T(+X(a)+(d??10),+Y(a)+(e??-10),b,c):"");
if(t=="t")return T(X(a),+Y(a)+7,b,c);
if(t=="c")return`<circle${N(c)} cx="${X(a)}" cy="${Y(a)}" r="${b*k}" fill="none" stroke="${C(c)}" stroke-width="2"/>`;
if(t=="g")return`<path${N(b)} d="${P(a)}Z" fill="${C(b)}" fill-opacity=".14" stroke="${C(b)}" stroke-width="1.5"/>`;
if(t=="a"){const z=Array.from({length:31},(_,i)=>{const u=c+(d-c)*i/30;return[a[0]+b*Math.cos(u),a[1]+b*Math.sin(u)]});return L(P(z),e)}
return""}).join("")}</svg>`};
// Espace : x vers l'avant, y vers la droite, z vers le haut
const P3=(x,y,z)=>[y-.5*x,z-.35*x];
// Figures redessinées d'après l'image : mêmes coordonnées en pixels (y vers le bas)
const PX=(W,H,els,max)=>{const F=p=>[p[0],H-p[1]];return GEO([0,W,0,H],els.map(([t,a,b,...r])=>t=="s"||t=="v"?[t,F(a),F(b),...r]:t=="l"||t=="g"?[t,a.map(F),b,...r]:[t,F(a),b,...r]),{w:W,max:max||Math.min(440,W)})};
const SB=(a,i)=>`${a}<tspan baseline-shift="sub" font-size="14">${i}</tspan>`;

// ---- Partie I ----
FG["geometrie-du-plan-et-de-l-espace-3-p9-4"]=()=>GEO([-3,7,-.8,10.2],[
["l",[[0,0],[-1.65,3.1],[3.25,9.55],[4.9,6.45],[0,0]],"m"],
["v",[0,0],[-1,1.85]],["v",[0,0],[2.4,3.15]],["v",[0,0],[3.25,9.55]],
["t",[-1.1,.8],"^i"],["t",[1.7,1.3],"^j"],["t",[1.2,5],"^u"]],{max:260});

{
const RHO=(M,el=[])=>GEO([-1,7,-.8,4.6],el,{max:420});
const PARA=c=>RHO(0,[["p",[0,0],"A",0,-10,18],["p",[3,1],"B",0,12,18],["p",[1,3],"C",0,-10,-10],["p",[4,4],"D"],["v",[0,0],[3,1],"b"],["v",[1,3],[4,4],c>0?"b!":"b"],...(c>1?[["s",[0,0],[1,3],"m"],["s",[3,1],[4,4],"m"]]:[]),...(c>2?[["s",[0,0],[4,4],"r!",1],["s",[3,1],[1,3],"r!",1],["p",[2,2],"I","r!",18,6]]:[])]);
const POL=(t,extra=[])=>GEO([-2.6,2.6,-2.4,2.4],[["s",[-2.5,0],[2.5,0],"m"],["s",[0,-2.3],[0,2.3],"m"],["c",[0,0],1,"m"],["v",[0,0],[1,0],"b"],["t",[1.15,-.28],"^i","b"],["v",[0,0],[0,1],"b"],["t",[-.25,1.15],"^j","b"],...extra],{max:320});

COURS({
R1:{h:R`Deux flèches « identiques » dessinent une figure connue.`,t:R`Deux bipoints donnent le **même vecteur** exactement quand ils forment un parallélogramme (éventuellement aplati).`,
v:[[PARA(0),R`Tu as la flèche $\overrightarrow{AB}$ et deux autres points $C$ et $D$.`],
[PARA(1),R`$\overrightarrow{CD}=\overrightarrow{AB}$ : même direction, même sens, même longueur.`],
[PARA(2),R`On obtient un parallélogramme $ABDC$. Attention à l'ordre : c'est $ABDC$, pas $ABCD$.`],
[PARA(3),R`Ses diagonales $[AD]$ et $[BC]$ ont le même milieu $I$ : c'est le test le plus pratique.`]]},
R2:{h:R`Ajouter un vecteur à un point, c'est se déplacer.`,t:R`$A+\vec u$ est le point où l'on arrive en partant de $A$ et en suivant $\vec u$.`,
v:[[RHO(0,[["p",[1,1],"A",0,-10,18],["v",[3.5,.3],[5.5,1.8],"b"],["t",[4.8,.8],"^u","b"]]),R`On a un point $A$ et un déplacement $\vec u$.`],
[RHO(0,[["p",[1,1],"A",0,-10,18],["v",[1,1],[3,2.5],"b!"],["p",[3,2.5],"B = A + u","r!",40,-8]]),R`On reporte $\vec u$ à partir de $A$ : on arrive en un seul point $B$.`],
[R`B=A+\vec u\iff\overrightarrow{AB}=\vec u`,R`Les deux écritures disent la même chose.`],
[R`\text{point}+\text{vecteur}=\text{point}`,R`Attention : on n'additionne **jamais** deux points.`]]},
R3:{h:R`Une longueur.`,t:R`La **norme** d'un vecteur est sa longueur ; la distance $AB$ est la longueur de $\overrightarrow{AB}$.`,
v:[[RHO(0,[["p",[1,1],"A",0,-10,18],["p",[5,3],"B"],["v",[1,1],[5,3],"b"]]),R`La flèche $\overrightarrow{AB}$ a une longueur.`],
[RHO(0,[["p",[1,1],"A",0,-10,18],["p",[5,3],"B"],["v",[1,1],[5,3],"b"],["t",[3,2.6],"AB = ‖AB‖","r!"]]),R`Cette longueur est la distance entre $A$ et $B$ : $AB=\lVert\overrightarrow{AB}\rVert$.`],
[RHO(0,[["c",[3,2],1.8,"m"],["v",[3,2],[4.8,2],"r!"],["v",[3,2],[3,3.8],"r!"],["v",[3,2],[1.73,.73],"r!"]]),R`Un vecteur **unitaire** a pour norme $1$. Il y en a dans toutes les directions.`],
[R`\lVert\vec 0\rVert=0`,R`Seul le vecteur nul a une norme égale à $0$ : il n'est donc pas unitaire.`]]},
R4:{h:R`Un angle avec un sens, à un tour près.`,t:R`$(\vec u,\vec v)$ est l'angle dont on tourne pour aller de $\vec u$ vers $\vec v$, connu à $2\pi$ près.`,
v:[[POL(0,[["v",[0,0],[2,.5],"r!"],["t",[2.2,.5],"^u","r"],["v",[0,0],[.7,1.9],"x!"],["t",[.9,2.1],"^v","x"],["a",[0,0],.7,.245,1.217,"r!"]]),R`De $\vec u$ vers $\vec v$ on tourne dans le sens inverse des aiguilles d'une montre : l'angle est positif.`],
[R`(\vec v,\vec u)=-(\vec u,\vec v)`,R`Dans l'autre sens, l'angle change de signe.`],
[R`(\vec u,\vec w)=(\vec u,\vec v)+(\vec v,\vec w)`,R`**Chasles** : deux rotations à la suite s'ajoutent.`],
[[R`\dfrac{\pi}{2}`,R`\dfrac{\pi}{2}+2\pi`,R`-\dfrac{3\pi}{2}`],R`Ces trois nombres mesurent le même angle : on travaille modulo $2\pi$. Les vecteurs doivent être non nuls.`]]},
R5:{h:R`Même direction.`,t:R`Deux vecteurs sont **colinéaires** quand l'un est un multiple de l'autre.`,
v:[[RHO(0,[["v",[0,1],[2,2],"b"],["t",[1,2.1],"^u","b"],["v",[2,0],[6,2],"r!"],["t",[4.4,.6],"^v","r"]]),R`$\vec v=2\vec u$ : même direction, deux fois plus long.`],
[RHO(0,[["v",[0,1],[2,2],"b"],["t",[1,2.1],"^u","b"],["v",[6,3],[4,2],"r!"],["t",[5,3.2],"^v","r"]]),R`$\vec v=-\vec u$ : colinéaires aussi, en sens contraire.`],
[R`\vec u=\lambda\vec v\quad\text{ou}\quad\vec v=\lambda\vec u`,R`Le « ou » est là pour le cas du vecteur nul.`],
[RHO(0,[["v",[0,1],[2,2],"b"],["t",[1,2.1],"^u","b"],["v",[3,1],[4,3.5],"r!"],["t",[4,2],"^v","r"]]),R`Ici aucun multiple de $\vec u$ ne donne $\vec v$ : ils ne sont pas colinéaires.`]]},
R6e:{t:R`Pour deux vecteurs **non nuls**, la relation se retourne : si $\vec v=\lambda\vec u$, alors $\lambda\neq0$ (sinon $\vec v$ serait nul) et $\vec u=\frac1\lambda\vec v$.`},
R7e:{t:R`Le vecteur nul est colinéaire à tout vecteur ($\vec0=0\cdot\vec u$) et aussi orthogonal à tout vecteur.`},
R8e:{t:R`Le piège : écrire seulement « il existe $\lambda$ tel que $\vec v=\lambda\vec u$ ». Si $\vec u=\vec0$ et $\vec v\neq\vec0$, ils sont colinéaires mais aucun $\lambda$ ne marche. Vérifie d'abord que $\vec u\neq\vec0$, ou garde les deux possibilités.`},
R9:{h:R`Que devient la longueur quand on multiplie par $k$ ?`,t:R`Multiplier par $k$ multiplie la longueur par $\lvert k\rvert$ ; le **signe** de $k$ donne le sens.`,
v:[[RHO(0,[["v",[1,.5],[3,1.5],"b"],["t",[2,1.6],"^v","b"]]),R`Un vecteur $\vec v$ de départ.`],
[RHO(0,[["v",[1,.5],[3,1.5],"b"],["t",[2,1.6],"^v","b"],["v",[1,2],[5,4],"r!"],["t",[3,3.7],"2v","r"]]),R`$\vec u=2\vec v$ : longueur doublée, $k>0$ donc même sens.`],
[RHO(0,[["v",[1,.5],[3,1.5],"b"],["t",[2,1.6],"^v","b"],["v",[6,3],[2,1],"r!"],["t",[4,2.6],"−2v","r"]]),R`$\vec u=-2\vec v$ : longueur doublée aussi, mais $k<0$ donc sens contraires.`],
[R`\lVert k\vec v\rVert=\lvert k\rvert\,\lVert\vec v\rVert`,R`Le piège : oublier la valeur absolue. Une longueur n'est jamais négative.`]]},
R10:{h:R`Divise par la longueur.`,t:R`En divisant un vecteur non nul par sa norme, on obtient le vecteur de longueur $1$ qui pointe du même côté.`,
v:[[RHO(0,[["v",[0,0],[6,3],"b"],["t",[4,2.6],"^u","b"]]),R`Un vecteur $\vec u\neq\vec 0$, de longueur $\lVert\vec u\rVert$.`],
[RHO(0,[["v",[0,0],[6,3],"b"],["v",[0,0],[.9,.45],"r!"],["t",[.6,1],"longueur 1","r"]]),R`On le « rapetisse » à la longueur $1$ sans changer sa direction ni son sens.`],
[R`\dfrac{1}{\lVert\vec u\rVert}\,\vec u`,R`C'est lui : sa norme vaut $\frac{1}{\lVert\vec u\rVert}\times\lVert\vec u\rVert=1$.`],
[R`-\dfrac{1}{\lVert\vec u\rVert}\,\vec u`,R`Celui-ci est unitaire aussi, mais de sens contraire : d'où « unique **et de même sens** ».`]]},
R11:{h:R`Avec deux directions différentes, on atteint tout point du plan.`,p:R`Construis un parallélogramme dont $\vec u$ est la diagonale.`,t:R`Deux vecteurs non colinéaires suffisent à fabriquer **tous** les vecteurs du plan, d'une seule façon.`,
v:[[RHO(0,[["v",[0,0],[2,0],"b"],["t",[1,-.45],"^u","b"],["v",[0,0],[.7,1.4],"b"],["t",[0,1],"^v","b"],["v",[0,0],[5.4,2.8],"r!"],["t",[4,2.6],"^w","r"]]),R`$\vec u$ et $\vec v$ ne sont pas colinéaires. On veut fabriquer $\vec w$.`],
[RHO(0,[["v",[0,0],[4,0],"b!"],["t",[2,-.45],"2u","b"],["v",[4,0],[5.4,2.8],"b!"],["t",[5.6,1.4],"2v","b"],["v",[0,0],[5.4,2.8],"r"],["t",[2.6,2],"^w","r"]]),R`On avance de $2\vec u$ puis de $2\vec v$ : on arrive au bout de $\vec w$.`],
[R`\vec w=x\,\vec u+y\,\vec v`,R`$(x,y)$ sont les **coordonnées** de $\vec w$ dans la base ; ici $(2,2)$. Un seul couple convient.`],
[RHO(0,[["v",[0,0],[2,1],"b"],["v",[0,0],[4,2],"b"],["v",[0,0],[2,3.5],"r!"],["t",[1.4,3.3],"^w","r"]]),R`Le piège : si $\vec u$ et $\vec v$ sont colinéaires, on reste sur une seule droite et $\vec w$ est hors d'atteinte.`]],
g:[[R`(\vec\imath,\vec\jmath)\ \text{non colinéaires},\ \vec u\ \text{quelconque}`,R`Attention aux noms : la preuve appelle $\vec\imath,\vec\jmath$ les deux vecteurs de la base et $\vec u$ le vecteur à décomposer.`],
[R`\text{parallélogramme de diagonale }\vec u`,R`Par le bout de $\vec u$, on trace les parallèles à $\vec\imath$ et à $\vec\jmath$. Elles coupent les deux droites de départ car $\vec\imath$ et $\vec\jmath$ n'ont pas la même direction.`],
[R`\vec u=\vec a+\vec b`,R`La diagonale d'un parallélogramme est la somme de ses deux côtés $\vec a$ (porté par $\vec\imath$) et $\vec b$ (porté par $\vec\jmath$).`],
[R`\vec a=\z{x\vec\imath},\quad\vec b=\z{y\vec\jmath}`,R`Un vecteur colinéaire à $\vec\imath\neq\vec0$ est un multiple de $\vec\imath$ ; pareil pour $\vec\jmath$.`],
[R`\vec u=x\vec\imath+y\vec\jmath`,R`Tout vecteur du plan est donc combinaison linéaire de $\vec\imath$ et $\vec\jmath$.`]]},
R12:{h:R`Les coordonnées suivent les opérations.`,t:R`Pour combiner des vecteurs, on combine leurs coordonnées, une par une.`,
v:[[[[R`vecteur`,R`$x$`,R`$y$`],[R`$\vec w$`,"$1$","$2$"],[R`$\vec w'$`,"$3$","$-1$"]],R`Deux vecteurs donnés par leurs coordonnées dans la même base.`],
[[[R`vecteur`,R`$x$`,R`$y$`],[R`$2\vec w$`,["$2$","on new"],["$4$","on new"]],[R`$\vec w'$`,"$3$","$-1$"]],R`Multiplier par $2$ double chaque coordonnée.`],
[[[R`vecteur`,R`$x$`,R`$y$`],[R`$2\vec w$`,"$2$","$4$"],[R`$\vec w'$`,"$3$","$-1$"],[R`$2\vec w+\vec w'$`,["$5$","on new"],["$3$","on new"]]],R`Puis on ajoute colonne par colonne.`],
[R`\alpha\vec w+\beta\vec w'\ :\ (\alpha x+\beta x',\ \alpha y+\beta y')`,R`La règle générale. Il faut que les deux vecteurs soient lus dans la **même** base.`]]},
R13:{h:R`Angle droit, puis longueur $1$, puis sens.`,t:R`Une base peut avoir trois qualités de plus en plus fortes.`,
v:[[POL(0,[["v",[0,0],[2,0],"r!"],["v",[0,0],[0,1.5],"r!"]]),R`**Orthogonale** : les deux vecteurs font un angle droit.`],
[POL(0,[["v",[0,0],[1,0],"r!"],["v",[0,0],[0,-1],"r!"]]),R`**Orthonormée** : angle droit et longueurs $1$. Ici on tourne dans le sens des aiguilles : elle est indirecte.`],
[POL(0,[["v",[0,0],[1,0],"r!"],["v",[0,0],[0,1],"r!"],["a",[0,0],.4,0,Math.PI/2,"r!"]]),R`**Orthonormée directe** : en plus, $(\vec\imath,\vec\jmath)=+\frac\pi2$.`]]},
R14:{h:R`Le sens dans lequel on compte les angles.`,t:R`On compte les angles positivement dans le sens **inverse** des aiguilles d'une montre.`,
v:[[POL(0,[["a",[0,0],1,0,.8,"r!"]]),R`Depuis $\vec\imath$, on commence à monter.`],
[POL(0,[["a",[0,0],1,0,Math.PI/2,"r!"],["t",[1,1],"+π/2","r"]]),R`Un quart de tour dans ce sens mène à $\vec\jmath$.`],
[POL(0,[["a",[0,0],1,0,-Math.PI/2,"x!"],["t",[1,-1],"−π/2","x"]]),R`Dans l'autre sens, l'angle est négatif.`]]},
R15:{h:R`Une base, plus un point de départ.`,l:[[R`O`,R`L'**origine** : le point d'où l'on mesure tout.`],[R`(\vec\imath,\vec\jmath)`,R`Une base du plan : les deux directions et les unités.`],[R`(O,\vec\imath,\vec\jmath)`,R`Le **repère**. Il est orthonormé (ou orthonormé direct) quand sa base l'est.`]]},
R16:{h:R`Regarde le vecteur qui part de l'origine.`,t:R`Les coordonnées du point $M$ sont celles du vecteur $\overrightarrow{OM}$.`,
v:[[RHO(0,[["p",[0,0],"O",0,-12,18],["v",[0,0],[1.5,0],"b"],["v",[0,0],[0,1],"b"],["p",[4.5,3],"M","r!"]]),R`Un repère et un point $M$.`],
[RHO(0,[["p",[0,0],"O",0,-12,18],["p",[4.5,3],"M","r"],["v",[0,0],[4.5,3],"r!"]]),R`On trace $\overrightarrow{OM}$.`],
[RHO(0,[["p",[0,0],"O",0,-12,18],["p",[4.5,3],"M","r"],["v",[0,0],[4.5,3],"r"],["v",[0,0],[4.5,0],"b!"],["v",[4.5,0],[4.5,3],"b!"],["t",[2.2,-.45],"3 i","b"],["t",[5,1.5],"3 j","b"]]),R`On le décompose : $\overrightarrow{OM}=3\vec\imath+3\vec\jmath$, donc $M(3,3)$.`],
[R`\overrightarrow{OM}=x\vec\imath+y\vec\jmath\iff M(x,y)`,R`La définition générale.`]]},
R17e:{t:R`Une **base** sert à repérer des vecteurs ; un **repère** (base + origine) sert à repérer des points.`},
R18:{h:R`Passe par l'origine.`,t:R`Les coordonnées de $\overrightarrow{AB}$ sont « arrivée moins départ ».`,
v:[[RHO(0,[["p",[1,1],"A(1,1)",0,0,24],["p",[5,3],"B(5,3)"],["v",[1,1],[5,3],"r!"]]),R`On connaît les coordonnées de $A$ et de $B$.`],
[RHO(0,[["p",[1,1],"A",0,-10,18],["p",[5,3],"B"],["v",[1,1],[5,3],"r"],["v",[1,1],[5,1],"b!"],["t",[3,.55],"5 − 1 = 4","b"]]),R`Horizontalement, on avance de $x_B-x_A$.`],
[RHO(0,[["p",[1,1],"A",0,-10,18],["p",[5,3],"B"],["v",[1,1],[5,3],"r"],["v",[1,1],[5,1],"b"],["v",[5,1],[5,3],"b!"],["t",[5.9,2],"3 − 1 = 2","b"]]),R`Verticalement, de $y_B-y_A$.`],
[R`\overrightarrow{AB}\,(x_B-x_A,\ y_B-y_A)`,R`Le piège : faire « départ moins arrivée » donne $\overrightarrow{BA}$.`]]},
R19:{h:R`Vu du nouveau départ $O'$.`,t:R`Changer d'origine revient à soustraire les coordonnées de la nouvelle origine.`,
v:[[RHO(0,[["p",[0,0],"O",0,-12,18],["p",[2,1],"O'(2,1)","b!",0,24],["p",[5,3],"M(5,3)","r"]]),R`On connaît $M$ et $O'$ dans le premier repère.`],
[RHO(0,[["p",[0,0],"O",0,-12,18],["p",[2,1],"O'","b",0,24],["p",[5,3],"M","r"],["v",[2,1],[5,3],"r!"]]),R`Les nouvelles coordonnées de $M$ sont celles de $\overrightarrow{O'M}$.`],
[[R`\overrightarrow{O'M}`,R`(5-2,\ 3-1)`,R`(3,\ 2)`],R`« Arrivée moins départ ».`],
[R`M\,(x-x_{O'},\ y-y_{O'})\ \text{dans}\ (O',\vec\imath,\vec\jmath)`,R`Les vecteurs $\vec\imath,\vec\jmath$ ne changent pas : seul le point de départ change.`]]},
R20:{h:R`Pythagore.`,t:R`En base **orthonormée**, la longueur se calcule avec Pythagore.`,
v:[[RHO(0,[["v",[0,0],[4,3],"r"],["t",[1.8,2.1],"^u","r"]]),R`$\vec u$ a pour coordonnées $(4,3)$.`],
[RHO(0,[["v",[0,0],[4,3],"r"],["s",[0,0],[4,0],"b!"],["s",[4,0],[4,3],"b!"],["t",[2,-.45],"4","b"],["t",[4.4,1.5],"3","b"]]),R`Ses deux coordonnées forment les côtés d'un triangle rectangle.`],
[[R`\lVert\vec u\rVert=\sqrt{4^2+3^2}`,R`5`],R`Pythagore : $\sqrt{16+9}=5$.`],
[R`AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}`,R`Pour deux points, on applique la formule à $\overrightarrow{AB}$.`],
[R`\text{base non orthonormée}\ \Rightarrow\ \text{formule fausse}`,R`Sans angle droit ou sans unités égales à $1$, Pythagore ne s'applique pas.`]]},
R21:{h:R`La formule de la longueur, pour un couple.`,t:R`On donne à un couple de réels la même « longueur » qu'au vecteur qui a ces coordonnées en base orthonormée.`,
v:[[R`\lVert(x,y)\rVert=\sqrt{x^2+y^2}`,R`La définition.`],[[R`\lVert(-3,4)\rVert`,R`\sqrt{9+16}`,R`5`],R`Les signes disparaissent avec les carrés.`],[R`\lVert(x,y)\rVert=0\iff(x,y)=(0,0)`,R`Une somme de carrés n'est nulle que si chaque carré est nul.`]]},
R22e:{t:R`C'est aussi le module du complexe $x+iy$ : $\lvert x+iy\rvert=\sqrt{x^2+y^2}$.`},
R23:{h:R`Fais tourner la base d'un angle $\theta$.`,t:R`$\vec u_\theta$ est $\vec\imath$ tourné de $\theta$, et $\vec v_\theta$ est le suivant, un quart de tour plus loin.`,
v:[[POL(0),R`On part de la base $(\vec\imath,\vec\jmath)$ et du cercle de rayon $1$.`],
[POL(0,[["v",[0,0],[.82,.57],"r!"],["t",[1.15,.75],"u(θ)","r"],["a",[0,0],.4,0,.61,"r!"],["t",[.62,.18],"θ","r"]]),R`$\vec u_\theta=\cos\theta\,\vec\imath+\sin\theta\,\vec\jmath$ : la direction d'angle $\theta$.`],
[POL(0,[["v",[0,0],[.82,.57],"r"],["t",[1.15,.75],"u(θ)","r"],["v",[0,0],[-.57,.82],"x!"],["t",[-.9,1.1],"v(θ)","x"]]),R`$\vec v_\theta$ est tourné de $\frac\pi2$ de plus : $(O,\vec u_\theta,\vec v_\theta)$ est le **repère polaire**.`],
[R`\lVert\vec u_\theta\rVert=\sqrt{\cos^2\theta+\sin^2\theta}=1`,R`Ce repère reste orthonormé direct pour tout $\theta$.`]]},
R24:{h:R`Une distance et une direction.`,t:R`Les coordonnées polaires disent **à quelle distance** et **dans quelle direction** se trouve le point.`,
v:[[POL(0,[["p",[1.6,1.2],"M","r!"]]),R`Un point $M$ différent de $O$.`],
[POL(0,[["p",[1.6,1.2],"M","r"],["s",[0,0],[1.6,1.2],"r!"],["t",[.7,.85],"r","r"]]),R`$r=OM$ : la distance à l'origine.`],
[POL(0,[["p",[1.6,1.2],"M","r"],["s",[0,0],[1.6,1.2],"r"],["t",[.7,.85],"r","r"],["a",[0,0],.55,0,.6435,"x!"],["t",[.8,.25],"θ","x"]]),R`$\theta$ : l'angle $(\vec\imath,\overrightarrow{OM})$.`],
[R`\overrightarrow{OM}=r\,\vec u_\theta`,R`On note $[r,\theta]$. Pour $O$ : $r=0$ et $\theta$ n'importe quel réel.`]]},
R25e:{t:R`Un point a **plusieurs** coordonnées polaires : on peut ajouter $2k\pi$ à $\theta$, ou changer $r$ en $-r$ en ajoutant $\pi$ (on part à l'opposé en regardant à l'opposé). Si on impose $r>0$ (et $M\neq O$), $r$ est unique et $\theta$ est unique modulo $2\pi$.`},
R26:{h:R`Module et argument.`,t:R`Pour un point $M\neq O$ d'affixe $z$, les coordonnées polaires avec $r>0$ sont le **module** et un **argument** de $z$.`,
v:[[POL(0,[["p",[1,1],"M : z = 1 + i","r!",70,-6]]),R`Le point d'affixe $z=1+i$.`],
[POL(0,[["p",[1,1],"M","r"],["s",[0,0],[1,1],"r!"],["a",[0,0],.55,0,Math.PI/4,"x!"]]),R`Sa distance à $O$ est $\lvert z\rvert=\sqrt2$, son angle est $\arg z=\frac\pi4$.`],
[R`z=re^{i\theta}\iff M[r,\theta]\qquad(r>0)`,R`C'est la forme exponentielle du complexe. La condition $r>0$ compte : un module est positif.`]]}
});

EXEMPLES({
R28:{q:R`Donne des coordonnées polaires du point $A(1,2)$.`,h:R`Calcule d'abord $r$, puis $\cos\theta$ et $\sin\theta$.`,
g:[[R`r=\sqrt{1^2+2^2}=\sqrt5`,R`La distance à l'origine.`],[R`\cos\theta=\dfrac{1}{\sqrt5},\quad\sin\theta=\dfrac{2}{\sqrt5}`,R`On divise chaque coordonnée par $r$.`],[R`\theta\in\left[0,\dfrac\pi2\right]`,R`Cosinus et sinus positifs : on est dans le premier quart.`],[R`\theta=\operatorname{Arccos}\dfrac{1}{\sqrt5}=\operatorname{Arcsin}\dfrac{2}{\sqrt5}`,R`Sur cet intervalle, les deux fonctions réciproques donnent le même angle.`]]},
R29:{q:R`Donne des coordonnées polaires du point $B(1,-2)$.`,h:R`Regarde le signe du sinus pour placer $\theta$.`,
g:[[R`r=\sqrt{1^2+(-2)^2}=\sqrt5`,R`Même distance que pour $A(1,2)$.`],[R`\cos\theta=\dfrac{1}{\sqrt5},\quad\sin\theta=-\dfrac{2}{\sqrt5}`,R`On divise par $r$.`],[R`\theta\in\left[-\dfrac\pi2,0\right]`,R`Cosinus positif, sinus négatif : quart en bas à droite.`],[R`\theta=\operatorname{Arcsin}\dfrac{-2}{\sqrt5}=\z{-}\operatorname{Arcsin}\dfrac{2}{\sqrt5}`,R`Arcsin donne justement un angle de $\left[-\frac\pi2,\frac\pi2\right]$, et elle est impaire.`]]},
R30:{q:R`Donne **toutes** les coordonnées polaires du point $M(\sqrt3,-2)$.`,h:R`Arccos donne l'angle au signe près : le sinus tranche.`,
g:[[R`r=\sqrt{(\sqrt3)^2+(-2)^2}=\sqrt7`,R`On choisit d'abord $r>0$.`],[R`\cos\theta=\dfrac{\sqrt3}{\sqrt7}`,R`$x=r\cos\theta$.`],[R`\theta=\pm\operatorname{Arccos}\dfrac{\sqrt3}{\sqrt7}`,R`Deux angles opposés ont le même cosinus.`],[R`\sin\theta=\dfrac{-2}{\sqrt7}<0\ \Rightarrow\ \theta=\z{-}\operatorname{Arccos}\dfrac{\sqrt3}{\sqrt7}`,R`Arccos est dans $[0,\pi]$, où le sinus est positif : il faut le signe moins.`],[R`\theta=-\operatorname{Arccos}\dfrac{\sqrt3}{\sqrt7}+\z{2k\pi}`,R`On peut ajouter des tours entiers, $k\in\Z$.`],[R`r=-\sqrt7,\quad\theta=-\operatorname{Arccos}\dfrac{\sqrt3}{\sqrt7}+(2k+1)\pi`,R`L'autre famille : $r$ négatif, avec un demi-tour de plus. Si $y$ avait été positif, on aurait pris $+\operatorname{Arccos}$.`]]},
R31:{q:R`Donne les coordonnées cartésiennes du point de coordonnées polaires $r=1$, $\theta=\dfrac{2\pi}{3}$.`,h:R`$x=r\cos\theta$.`,
g:[[R`x=r\cos\theta=\cos\dfrac{2\pi}{3}=-\dfrac12`,R`Ce sens est direct.`],[R`y=r\sin\theta=\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}`,R`Point en haut à gauche, comme prévu pour $\theta$ entre $\frac\pi2$ et $\pi$.`]]}
});
METHODES({R27:{ex:["R28","R29","R30","R31"],h:R`$x=r\cos\theta$, $y=r\sin\theta$.`,t:R`Des polaires vers les cartésiennes : on remplace dans $x=r\cos\theta$, $y=r\sin\theta$. Dans l'autre sens : $r=\sqrt{x^2+y^2}$, puis **les deux** valeurs $\cos\theta=\frac xr$ et $\sin\theta=\frac yr$. Le piège : n'utiliser que le cosinus, qui ne donne $\theta$ qu'au signe près.`}});
}

// ---- Figures du texte, partie I ----
{
const F=(n,f)=>FG["geometrie-du-plan-"+n]=f;
F("1-p1-3",()=>PX(520,320,[["v",[55,240],[145,60],"i"],["v",[415,285],[505,105]],["l",[[145,60],[505,105]]],["l",[[55,240],[415,285]]],["s",[55,240],[505,105],"m",1],["s",[145,60],[415,285],"m",1],["t",[25,255],"A"],["t",[120,40],"B"],["t",[443,305],"C"],["t",[72,150],"^u"],["t",[488,195],"^u"]]));
F("1-p1-4",()=>PX(420,270,[["v",[30,245],[235,170]],["v",[30,245],[86,92]],["a",[30,245],73,.35,1.22,"m"],["t",[125,172],"(u, v)"],["t",[145,240],"^u"],["t",[30,160],"^v"],["a",[30,245],292,.17,.87,"m"],["l",[[222,30],[218,22],[228,24]],"m"],["t",[320,82],"+"]]));
F("1-p2-1",()=>PX(330,220,[["v",[45,100],[185,30]],["t",[112,38],"^u"],["v",[18,206],[232,100]],["t",[136,184],"v = 3/2 u"]]));
F("1-p2-2",()=>PX(330,310,[["v",[35,262],[122,230]],["v",[35,262],[60,195]],["v",[35,262],[285,14]],["v",[122,230],[218,197]],["v",[60,195],[103,80]],["v",[103,80],[285,14]],["v",[218,197],[285,14]],["t",[92,276],"^u"],["t",[18,215],"^v"],["t",[145,125],"^w"],["t",[178,20],"x^u"],["t",[285,125],"y^v"]].map(e=>e[2]=="x^u"?["t",e[1],"x u"]:e[2]=="y^v"?["t",e[1],"y v"]:e)));
F("4-p2-1",()=>PX(400,220,[["s",[0,172],[392,172],"m"],["s",[28,210],[176,4],"m"],["v",[55,172],[200,172]],["v",[55,172],[110,95]],["v",[55,172],[385,44]],["s",[147,44],[385,44],"m",1],["s",[385,44],[292,172],"m",1],["p",[147,44],"y",0,-20,0],["p",[292,172],"x",0,-6,24],["t",[22,188],"O"],["t",[140,197],"^i"],["t",[68,122],"^j"]]));
F("1-p3-1",()=>PX(240,210,[["v",[58,170],[205,170]],["v",[58,170],[58,24]],["a",[58,170],73,0,1.5708,"m"],["l",[[58,150],[78,150],[78,170]],"m"],["t",[150,88],"+π/2"],["t",[28,95],"^j"],["t",[130,200],"^i"],["t",[28,196],"O"]],260));
const REP=(el,w=410,h=240)=>PX(w,h,[["v",[5,185],[370,185],"m"],["v",[95,230],[95,8],"m"],["p",[95,185],""],["v",[95,185],[140,185]],["v",[95,185],[95,140]],["t",[68,215],"O"],["t",[120,214],"^i"],["t",[74,160],"^j"],...el]);
F("2-p1-1",()=>REP([["s",[95,96],[272,96],"m",1],["s",[272,96],[272,185],"m",1],["p",[272,96],"M(x, y)",0,16,4],["t",[74,96],"y"],["t",[272,207],"x"]]));
F("2-p1-2",()=>REP([["s",[95,185],[272,96],"m",1],["p",[272,96],"M(ρ, θ)",0,16,4],["a",[95,185],90,0,.47,"m"],["t",[188,115],"ρ"],["t",[210,160],"θ"]]));
F("4-p2-3",()=>PX(350,275,[["v",[0,230],[336,230],"m"],["v",[44,272],[44,8],"m"],["v",[44,230],[130,230]],["v",[44,230],[44,144]],["v",[44,230],[220,54]],["s",[44,54],[220,54],"m",1],["s",[220,54],[220,230],"m",1],["p",[44,54],"y",0,-24,4],["p",[220,230],"x",0,-6,24],["p",[220,54],""],["t",[248,54],"M"],["p",[44,230],"O",0,10,24],["t",[132,258],"^i"],["t",[20,140],"^j"]]));
const POL=(M,extra=[])=>PX(300,330,[["v",[68,285],[210,285],"m"],["v",[68,285],[68,140],"m"],["v",[68,285],[140,162]],["s",[140,162],M],["p",M,"M",0,22,8],["a",[68,285],50,0,1.04,"m"],["t",[38,310],"O"],["t",[140,312],"^i"],["t",[38,208],"^j"],["t",[140,222],"θ"],["t",[172,185],SB("u","θ")],...extra],300);
F("1-p3-3",()=>POL([214,36],[["t",[150,80],"r"]]));
F("4-p3-2",()=>PX(380,320,[["v",[10,272],[365,272],"m"],["v",[90,315],[90,10],"m"],["s",[56,316],[283,15],"m"],["v",[90,272],[210,272]],["v",[90,272],[90,150]],["v",[90,272],[165,172]],["p",[250,59],"M",0,-32,-8],["a",[90,272],66,0,.92,"i"],["t",[283,70],"r"],["t",[180,230],"θ"],["t",[120,180],SB("u","θ")],["t",[68,250],"O"],["t",[195,300],"^i"],["t",[68,205],"^j"]]));
}
