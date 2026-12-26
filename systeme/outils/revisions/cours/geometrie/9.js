// ---- Partie IX ----
{
const E=(el,box=[-4,4,-3,3],max=380)=>GEO(box,el,{max});
const ell=(cx,cy,a,b,c,dashed)=>[["l",Array.from({length:21},(_,i)=>{const t=Math.PI*i/20;return[cx+a*Math.cos(t),cy+b*Math.sin(t)]}),c,dashed?1:0],["l",Array.from({length:21},(_,i)=>{const t=Math.PI*(1+i/20);return[cx+a*Math.cos(t),cy+b*Math.sin(t)]}),c]];
const SPH=(x=[])=>E([["c",[0,0],2.3,"b"],...ell(0,0,2.3,.6,"m",1),["p",[0,0],"Ω"],...x]);
const RAY=[["s",[0,0],[1.6,1.65],"r!"],["p",[1.6,1.65],"M","r"],["t",[.5,1],"R","r"]];
// coupe : sphère vue de profil + droite/plan vertical à la distance d
const CP=(d,R=2,x=[])=>E([["c",[0,0],R,"b"],["p",[0,0],"Ω",undefined,-18,16],["s",[d,-2.8],[d,2.8],"i"],["s",[0,0],[d,0],"r!",1],["p",[d,0],"H","r"],["t",[d+.45,2.6],"𝒫"],...x]);
const DEUX=(d,r1=1.8,r2=1.3)=>E([["c",[-d/2,0],r1,"b"],["c",[d/2,0],r2,"r!"],["p",[-d/2,0],"Ω₁"],["p",[d/2,0],"Ω₂"],["s",[-d/2,0],[d/2,0],"m",1]],[-4.2,4.2,-2.4,2.4],420);
const O=[0,0],PL=["g",[P3(-1.6,-1.6,0),P3(2.6,-1.6,0),P3(2.6,3,0),P3(-1.6,3,0)],"m"];
const U=P3(.8,1.8,2),P=P3(.8,1.8,0);
const ROT=(n=0)=>{const a=1.1,Q=[.8*Math.cos(a)-1.8*Math.sin(a),.8*Math.sin(a)+1.8*Math.cos(a)];return E([PL,["s",P3(0,0,-1.5),P3(0,0,3.4),"m",1],["v",O,P3(0,0,1),"i"],["t",P3(0,.4,1),"^K"],["v",O,U,"b"],["t",P3(.8,2,2.2),"^u","b"],...(n>0?[["s",U,P,"m",1],["v",O,P,"x!"],["t",P3(1,2.2,-.2),"p(u)","x"]]:[]),...(n>1?[["v",O,P3(Q[0],Q[1],0),"o!"],["t",P3(Q[0]+.4,Q[1],-.3),"tourné","o"]]:[]),...(n>2?[["s",P3(Q[0],Q[1],0),P3(Q[0],Q[1],2),"m",1],["v",O,P3(Q[0],Q[1],2),"r!"],["t",P3(Q[0],Q[1],2.3),"r(u)","r"]]:[])],[-3.6,4.2,-2,3.6])};
const REF=(n=0)=>E([PL,["v",O,P3(0,0,1.6),"i"],["t",P3(0,-.4,1.6),"^K"],["v",O,U,"b"],["t",P3(.8,2,2.2),"^u","b"],...(n>0?[["s",U,P3(.8,1.8,-2),"m",1],["v",O,P,"x!"],["t",P3(1,2.3,0),"p(u)","x"]]:[]),...(n>1?[["v",O,P3(.8,1.8,-2),"r!"],["t",P3(.8,2.4,-2),"s(u)","r"]]:[])],[-3.6,4.2,-3.2,3.4]);

{
const F=(n,f)=>FG["geometrie-"+n]=f,E1="de-l-espace-",E3="du-plan-et-de-l-espace-3-";
const E2=(cx,cy,a,b)=>ell(cx,cy,a,b,"m",1).map((e,i)=>i?[e[0],e[1].map(([x,y])=>[x,y]),"i"]:e);
// en pixels, l'arrière de l'ellipse est la moitié haute
const EP=(cx,cy,a,b)=>[["l",Array.from({length:21},(_,i)=>{const t=Math.PI*(1+i/20);return[cx+a*Math.cos(t),cy+b*Math.sin(t)]}),"i",1],["l",Array.from({length:21},(_,i)=>{const t=Math.PI*i/20;return[cx+a*Math.cos(t),cy+b*Math.sin(t)]}),"i"]];
F(E3+"p19-2",()=>PX(200,210,[["c",[99,121],85],...EP(99,121,85,22),["s",[99,121],[45,136]],["p",[99,121],"Ω",0,6,-10],["p",[45,136],"M",0,-10,30],["t",[68,116],"R"]],260));
F(E1+"1-p18-1",()=>PX(360,380,[["c",[160,210],146],["s",[248,36],[248,384]],["s",[160,210],[248,93]],["s",[160,210],[248,210]],["l",[[229,210],[229,191],[248,191]],"m"],["p",[248,93],"M",0,14,-12],["t",[285,218],"H"],["t",[132,238],"Ω"],["t",[178,128],"R"],["t",[30,345],"𝒮"],["t",[283,377],"𝒫"]],360));
F(E3+"p24-4",()=>PX(400,330,[["c",[238,226],124],...EP(238,226,124,32),["l",[[0,222],[210,40],[382,40],[174,222],[0,222]]],["s",[238,226],[198,148]],["l",[[220,136],[231,157],[209,168]],"m"],["p",[238,226],"Ω",0,8,-10],["p",[198,148],"A",0,4,-12]],380));
F(E1+"4-p13-1",()=>PX(480,370,[["g",[[8,306],[128,188],[442,188],[324,306]],"m"],["s",[168,8],[168,368],"m",1],["v",[168,240],[168,166]],["v",[168,240],[106,102]],["v",[168,240],[255,84]],["v",[168,240],[106,280]],["v",[168,240],[255,262]],["s",[106,102],[106,280],"m",1],["s",[255,84],[255,262],"m",1],["s",[106,102],[168,62],"m",1],["s",[168,62],[255,84],"m",1],["a",[168,240],44,-2.55,-.25,"m"],["a",[175,62],48,-2.55,-.25,"m"],["t",[190,180],"^K"],["t",[88,98],"^u"],["t",[292,88],"r(u)"],["t",[220,42],"u − p(u)"],["t",[190,130],"θ"],["t",[188,315],"θ"],["t",[70,286],"p(u)"],["t",[310,282],"r_θ(p(u))"],["t",[408,206],"𝒫"],["t",[188,362],"𝒟"]]));
F(E1+"4-p14-1",()=>PX(430,370,[["g",[[10,236],[142,126],[428,126],[296,236]],"m"],["v",[163,172],[163,52]],["v",[163,172],[248,20]],["v",[163,172],[248,194]],["v",[163,172],[248,370]],["s",[248,20],[248,370],"m",1],["l",[[163,157],[178,160],[178,176]],"m"],["l",[[225,188],[225,156],[248,162]],"m"],["t",[142,82],"^K"],["t",[274,34],"^u"],["t",[292,200],"p(u)"],["t",[292,362],"s(u)"],["t",[388,148],"𝒫"]]));
}

COURS({
R359:{h:R`$\Omega M=R$.`,t:R`La sphère, c'est la peau d'une balle : tous les points à la distance $R$ du centre.`,v:[[SPH(),R`Un centre $\Omega$.`],[SPH(RAY),R`Tous les points tels que $\Omega M=R$.`]]},
R359e:{t:R`Une sphère = un centre et un rayon. Avec $R=0$, il ne reste que le centre.`},
R360:{h:R`$\Omega M\le R$.`,t:R`La boule est la sphère remplie : la peau et tout l'intérieur.`,v:[[SPH(RAY),R`La sphère : $\Omega M=R$.`],[E([["g",Array.from({length:40},(_,i)=>[2.3*Math.cos(i*Math.PI/20),2.3*Math.sin(i*Math.PI/20)]),"b!"],["c",[0,0],2.3,"b"],["p",[0,0],"Ω"]]),R`La boule : $\Omega M\le R$.`],[R`(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2\le R^2`,R`En coordonnées.`]]},
R361:{h:R`Élève $\Omega M=R$ au carré.`,t:R`L'équation réduite dit que la distance au carré vaut $R^2$.`,
v:[[SPH(RAY),R`$\Omega M=R$.`],[R`(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2`,R`L'équation réduite.`],[[R`\Omega(1,0,2),\ R=3`,R`(x-1)^2+y^2+(z-2)^2=9`],R`Exemple.`]]},
R363:{h:R`Développe les carrés.`,t:R`En développant l'équation réduite, on obtient la forme $x^2+y^2+z^2+ax+by+cz+d=0$.`,
v:[[R`(x-1)^2+y^2+(z-2)^2=9`,R`Forme réduite.`],[R`x^2-2x+1+y^2+z^2-4z+4-9=0`,R`On développe.`],[R`x^2+y^2+z^2-2x-4z-4=0`,R`Forme développée.`]]},
R364:{h:R`Mets sous forme canonique.`,p:R`Regroupe les carrés.`,t:R`Une équation développée donne une sphère, un point ou rien, selon le signe de ce qui reste.`,
v:[[R`(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=x_\Omega^2+y_\Omega^2+z_\Omega^2-d`,R`On reforme les carrés ; à droite, un nombre $k$.`],[[R`k<0:\ \varnothing`,R`k=0:\ \{\Omega\}`],R`Une somme de carrés ne peut pas être négative.`],[SPH(RAY),R`$k>0$ : sphère de rayon $\sqrt k$.`]],
g:[[R`x^2+y^2+z^2-2x_\Omega x-2y_\Omega y-2z_\Omega z+d=0`,R`L'équation.`],[R`(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2+d-x_\Omega^2-y_\Omega^2-z_\Omega^2=0`,R`Forme canonique.`],[R`\text{solutions}\iff x_\Omega^2+y_\Omega^2+z_\Omega^2-d\ge0`,R`La somme des carrés est positive.`],[R`d=x_\Omega^2+y_\Omega^2+z_\Omega^2:\ \{\Omega\}`,R`Les trois carrés sont nuls.`],[R`d<x_\Omega^2+y_\Omega^2+z_\Omega^2:\ R=\z{\sqrt{x_\Omega^2+y_\Omega^2+z_\Omega^2-d}}`,R`C'est une sphère.`]]},
R367:{h:R`Angle droit en $M$.`,t:R`$M$ est sur la sphère de diamètre $[AB]$ quand il voit $[AB]$ sous un angle droit.`,
v:[[E([["c",[0,0],2.3,"b"],["p",[-2.3,0],"A"],["p",[2.3,0],"B"],["s",[-2.3,0],[2.3,0],"m"]]),R`La sphère de diamètre $[AB]$.`],[E([["c",[0,0],2.3,"b"],["s",[-2.3,0],[2.3,0],"m"],["p",[-2.3,0],"A"],["p",[2.3,0],"B"],["s",[-2.3,0],[.8,2.16],"r!"],["s",[2.3,0],[.8,2.16],"r!"],["p",[.8,2.16],"M"]]),R`$\overrightarrow{MA}\perp\overrightarrow{MB}$.`],[R`M\in\mathcal S\iff\overrightarrow{MA}\cdot\overrightarrow{MB}=0`,R`La règle.`]]},
R369:{h:R`Compare $d(\Omega,\mathcal P)$ à $R$.`,p:R`Pythagore en $H$.`,t:R`Selon la distance du centre au plan, la sphère est manquée, touchée en un point, ou coupée suivant un cercle.`,
v:[[CP(3,2),R`$d>R$ : aucun point commun.`],[CP(2,2),R`$d=R$ : un seul point, $H$.`],[CP(1.2,2,[["s",[0,0],[1.2,1.6],"o!"],["p",[1.2,1.6],"M"],["t",[.2,1.1],"R","o"],["t",[1.6,.9],"ρ","r"]]),R`$d<R$ : un cercle de centre $H$, de rayon $\rho$.`],[R`\rho=\sqrt{R^2-d^2}`,R`Pythagore.`]],
g:[[R`\Omega M^2=\Omega H^2+HM^2`,R`Pour $M$ dans le plan, théorème~\ref{e:R217}.`],[R`M\in\mathcal S\iff HM^2=R^2-d^2(\Omega,\mathcal P)`,R`On écrit $\Omega M=R$.`],[R`d>R:\ \varnothing`,R`Un carré ne peut pas être négatif.`],[R`d=R:\ \{H\}`,R`$HM=0$.`],[R`d<R:\ HM=\sqrt{R^2-d^2}`,R`Cercle de centre $H$ dans le plan.`]]},
R370:{h:R`Normal à $(\Omega A)$.`,t:R`Le plan tangent touche la sphère en un seul point, perpendiculairement au rayon.`,v:[[CP(2,2),R`Le plan frôle la sphère en $H=A$.`],[[R`\text{point : }A`,R`\text{normale : }\overrightarrow{A\Omega}`],R`Le plan tangent en $A$.`]]},
R371:{h:R`Point et normale.`,t:R`Le plan tangent en $A$ : $\overrightarrow{AM}$ perpendiculaire au rayon $\overrightarrow{A\Omega}$.`,v:[[CP(2,2,[["p",[2,1.7],"M"],["s",[2,0],[2,1.7],"o!"]]),R`$\overrightarrow{AM}$ reste dans le plan, à angle droit du rayon.`],[R`M\in\mathcal P\iff\overrightarrow{AM}\cdot\overrightarrow{A\Omega}=0`,R`La règle.`]]},
R372:{h:R`Compare $d(\Omega,\mathcal D)$ à $R$.`,t:R`Une droite coupe la sphère en zéro, un ou deux points, selon sa distance au centre.`,
v:[[E([["c",[0,0],2,"b"],["p",[0,0],"Ω"],["s",[-3.4,2.6],[3.4,2.6],"r!"]]),R`$d>R$ : rien.`],[E([["c",[0,0],2,"b"],["p",[0,0],"Ω"],["s",[-3.4,2],[3.4,2],"r!"],["p",[0,2],"M"]]),R`$d=R$ : un point, droite **tangente**.`],[E([["c",[0,0],2,"b"],["p",[0,0],"Ω"],["s",[-3.4,1],[3.4,1],"r!"],["p",[-1.73,1],""],["p",[1.73,1],""]]),R`$d<R$ : deux points.`]]},
R373e:{t:R`En cas de tangence, le point de contact est le projeté du centre.`},
R376:{h:R`Compare $\Omega_1\Omega_2$ à la somme et à la différence des rayons.`,p:R`Ramène-toi à une sphère et un plan.`,t:R`Deux sphères se coupent en un cercle quand la distance des centres est entre la différence et la somme des rayons.`,
v:[[DEUX(4),R`Trop loin : rien.`],[DEUX(3.1),R`$\Omega_1\Omega_2=R_1+R_2$ : un point.`],[DEUX(2.2),R`Entre les deux : un cercle.`],[DEUX(.5),R`$\Omega_1\Omega_2=\lvert R_1-R_2\rvert$ : un point ; en dessous, rien.`]],
g:[[R`\Omega_1=\Omega_2:\ \text{confondues si }R_1=R_2,\ \text{sinon }\varnothing`,R`Cas concentrique.`],[R`\Omega_1(0,0,0),\ \Omega_2(d,0,0),\ d>0`,R`Repère adapté.`],[R`\begin{cases}x^2+y^2+z^2=R_1^2\\2dx=d^2+R_1^2-R_2^2\end{cases}`,R`On soustrait les deux équations.`],[R`x=x_0=\frac{d^2+R_1^2-R_2^2}{2d}`,R`Un plan, à distance $\lvert x_0\rvert$ de $\Omega_1$ : théorème~\ref{e:R369}.`],[R`R_1^2-x_0^2\ \text{a le signe de}\ (R_1+R_2-d)(d-\lvert R_1-R_2\rvert)`,R`On factorise ; l'autre facteur est positif.`],[R`d=R_1+R_2\ \text{ou}\ \lvert R_1-R_2\rvert:\ \text{un point}`,R`$\lvert x_0\rvert=R_1$.`],[R`\lvert R_1-R_2\rvert<d<R_1+R_2:\ \text{un cercle}`,R`$\lvert x_0\rvert<R_1$. Sinon, rien.`]]},
R376e:{t:R`Mêmes trois situations que pour deux cercles du plan : rien, un point, ou ici un cercle.`},
R377:{h:R`Projeter, tourner, remonter.`,t:R`Pour tourner autour d'un axe, on tourne l'ombre du vecteur et on garde sa hauteur.`,
v:[[ROT(0),R`Un vecteur $\vec u$ et l'axe dirigé par $\vec K$.`],[ROT(1),R`On le projette sur le plan orthogonal à l'axe.`],[ROT(2),R`On tourne la projection de $\theta$.`],[ROT(3),R`On remet la même hauteur : $r(\vec u)$.`],[R`r(\vec u)=r_\theta\big(p(\vec u)\big)+\vec u-p(\vec u)`,R`La formule.`]]},
R378:{h:R`$x,y$ tournent, $z$ reste.`,t:R`Dans une base adaptée à l'axe, une rotation fait tourner $x$ et $y$ et ne change pas $z$.`,
v:[[R`R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}`,R`La matrice de la rotation.`],[[R`\theta=\tfrac\pi2`,R`(x,y,z)\mapsto(-y,x,z)`],R`Un quart de tour autour de $\vec K$.`]]},
R379:{h:R`Comme dans le plan.`,t:R`Tourner ne déforme rien.`,v:[[ROT(3),R`$\vec u$ et $r(\vec u)$ ont la même longueur.`],[R`\lVert r(\vec u)\rVert=\lVert\vec u\rVert`,R`Longueurs et angles sont conservés.`]]},
R380:{h:R`Les angles s'ajoutent.`,t:R`Deux rotations de suite ajoutent leurs angles ; l'inverse tourne dans l'autre sens.`,v:[[R`R_\theta R_{\theta'}=R_{\theta+\theta'}`,R`On ajoute les angles.`],[R`R_\theta R_{-\theta}=R_0=I_3`,R`Aller puis retour.`],[R`R_\theta^{-1}=R_{-\theta}`,R`L'inverse.`]]},
R381:{h:R`Miroir.`,t:R`La réflexion est le reflet dans le miroir qu'est le plan.`,
v:[[REF(0),R`Un vecteur et un plan $\mathcal P$.`],[REF(1),R`Sa projection $p(\vec u)$.`],[REF(2),R`On continue d'autant de l'autre côté.`],[R`s(\vec u)=2p(\vec u)-\vec u`,R`La formule.`]]},
R382:{h:R`$z\mapsto-z$.`,t:R`Une réflexion change seulement le signe de la coordonnée suivant la normale.`,v:[[REF(2),R`$x$ et $y$ gardés, hauteur inversée.`],[R`S=\begin{pmatrix}1&0&0\\0&1&0\\0&0&-1\end{pmatrix}`,R`La matrice.`],[[R`(2,1,3)`,R`(2,1,-3)`],R`Exemple.`]]},
R383:{h:R`Un miroir ne déforme pas.`,t:R`Une réflexion conserve les longueurs et les angles géométriques.`,v:[[REF(2),R`Le reflet a la même longueur.`],[R`\lVert s(\vec u)\rVert=\lVert\vec u\rVert`,R`Conservation.`]]},
R384:{h:R`Deux fois le miroir.`,t:R`Refléter deux fois ramène au départ : $S$ est sa propre inverse.`,v:[[R`S^2=I_3`,R`$(-1)^2=1$.`],[R`S^{-1}=S`,R`La matrice est son inverse.`]]},
R385e:{t:R`Un demi-tour autour d'une droite, c'est la symétrie par rapport à cette droite.`}
});
EXEMPLES({
R362:{q:R`Que représente $x^2+y^2+z^2=1$ ?`,h:R`Compare à l'équation réduite.`,g:[[R`\Omega=O,\quad R^2=1`,R`Centre et rayon se lisent.`],[R`\text{sphère de centre }O,\ \text{rayon }1`,R`La sphère unité.`]]},
R366:{q:R`Centre et rayon de $x^2+y^2+z^2+2x-4y+6z=0$ ?`,h:R`Forme canonique.`,g:[[R`(x+1)^2-1+(y-2)^2-4+(z+3)^2-9=0`,R`On reforme les trois carrés.`],[R`(x+1)^2+(y-2)^2+(z+3)^2=14`,R`On regroupe les nombres.`],[R`\Omega(-1,2,-3),\quad R=\sqrt{14}`,R`On lit.`]]},
R374:{q:R`Sphère $x^2+y^2+z^2+4x-2y+2z+2=0$. Positions des plans $x+y+z=a$ et des droites $A(0,0,b)+\mathrm{Vect}(2,1,1)$ ?`,h:R`Calcule les distances au centre.`,g:[[R`\Omega(-2,1,-1),\quad R=2`,R`Forme canonique.`],[R`d_a=\frac{\lvert2+a\rvert}{\sqrt3}`,R`Distance au plan.`],[R`d_a<2\iff-2-2\sqrt3<a<-2+2\sqrt3`,R`Cercle ; aux bornes tangent ; dehors rien.`],[R`d_b=\frac{\sqrt{5b^2+4b+20}}{\sqrt6}`,R`Distance à la droite : $\lVert\overrightarrow{A\Omega}\wedge\vec u\rVert/\lVert\vec u\rVert$.`],[R`d_b<2\iff5b^2+4b-4<0`,R`On élève au carré.`],[R`\frac{-2-2\sqrt6}5<b<\frac{-2+2\sqrt6}5`,R`Deux points ; aux bornes tangente ; dehors rien.`]]},
R375:{q:R`Comment trouver la sphère tangente à $\mathcal D$ en $A$ et à $\mathcal D'$ en $A'$ (droites non coplanaires) ?`,h:R`Le centre est sur trois plans.`,g:[[R`\mathcal P\perp\mathcal D\ \text{en }A`,R`Le rayon est perpendiculaire à la tangente.`],[R`\mathcal P'\perp\mathcal D'\ \text{en }A'`,R`Même chose.`],[R`\text{plan médiateur de }[AA']`,R`Car $\Omega A=\Omega A'$ (voir~\ref{e:R303}).`],[R`\Omega=\text{intersection},\quad R=\Omega A`,R`On résout le système.`]]}
});
METHODES({
R365:{ex:["R366"],h:R`Forme canonique.`,t:R`Regroupe par variable, reforme les carrés, puis regarde le signe du nombre à droite.`},
R368:{h:R`Centre-rayon ou diamètre.`,t:R`Centre et rayon : l'équation réduite. Diamètre $[AB]$ : $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.`}
});
}
