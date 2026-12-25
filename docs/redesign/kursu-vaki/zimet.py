"""Kursu vāki: katram kursam sava vieta. Palaist: python docs/redesign/kursu-vaki/zimet.py"""
import math, random, pathlib
OUT = pathlib.Path(__file__).parent
n = lambda v: f"{v:.1f}".rstrip('0').rstrip('.')
def r(x,y,w,h,f,e=''): return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" fill="{f}" {e}/>'
def p(d,f,e=''): return f'<path d="{d}" fill="{f}" {e}/>'
def ln(d,c,w,e=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" {e}/>'
def c(x,y,q,f,e=''): return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(q)}" fill="{f}" {e}/>'
def el(x,y,a,b,f,e=''): return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(a)}" ry="{n(b)}" fill="{f}" {e}/>'
def poly(pts,f,e=''): return f'<polygon points="{" ".join(n(a)+","+n(b) for a,b in pts)}" fill="{f}" {e}/>'
def sun(x,y,q,f): return c(x,y,q*2.5,f,'opacity=".18"')+c(x,y,q*1.6,f,'opacity=".35"')+c(x,y,q,f)
def birds(x,y,f='#6B1D1D'): return f'<g fill="{f}" opacity=".75" transform="translate({x} {y})"><path d="M0 4c4-4 8-4 11-1 3-4 8-5 13-3-5 1-9 3-11 6-3-2-8-2-13-2z"/><path d="M26 18c3-3 6-3 8-1 2-3 6-3 10-2-4 1-7 3-8 5-2-2-6-2-10-2z"/></g>'
def ripples(l,f='#FFF',o=.6): return f'<g fill="{f}" opacity="{o}">'+''.join(f'<rect x="{x}" y="{y}" width="{w}" height="2" rx="1"/>' for x,y,w in l)+'</g>'
def arch(x,y,w,h,f): # x centrs, y apakša
    return p(f'M{n(x-w/2)} {n(y)}V{n(y-h+w/2)}A{n(w/2)} {n(w/2)} 0 0 1 {n(x+w/2)} {n(y-h+w/2)}V{n(y)}Z',f)
def cypress(x,y,h,f='#4F6B5D',g='#42594D'):
    w=h*.15
    return p(f'M{n(x)} {n(y-h)}C{n(x+w*1.3)} {n(y-h*.55)} {n(x+w*1.4)} {n(y-h*.1)} {n(x)} {n(y)}C{n(x-w*1.4)} {n(y-h*.1)} {n(x-w*1.3)} {n(y-h*.55)} {n(x)} {n(y-h)}Z',f)+p(f'M{n(x)} {n(y-h)}C{n(x+w*1.3)} {n(y-h*.55)} {n(x+w*1.4)} {n(y-h*.1)} {n(x)} {n(y)}Z',g)
def pine(x,y,h,f='#4F6B5D'):
    return ''.join(poly([(x,y-h+i*h*.24),(x+h*(.14+.06*i),y-h*.62+i*h*.26),(x-h*(.14+.06*i),y-h*.62+i*h*.26)],f) for i in range(3))+r(x-h*.03,y-h*.12,h*.06,h*.12,'#5C4A40')
def tree(x,y,q,f='#5F7C6D',g='#6F8D7C'):
    return r(x-1.5,y-q*.8,3,q*.9,'#5C4A40')+c(x,y-q*1.5,q,f)+c(x-q*.3,y-q*1.75,q*.55,g)

def cover(fname,valoda,lim,sub,sky,art,vieta):
    a,b,d=sky
    defs=f'<defs><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset=".5" stop-color="{b}"/><stop offset=".85" stop-color="{d}"/></linearGradient></defs>'
    t=f'''<g font-family="'Source Sans 3', 'Segoe UI', Arial, sans-serif" font-weight="700" font-size="15" letter-spacing="2.4" fill="#3A332D"><text x="36" y="106">{valoda.upper()}</text></g><rect x="36" y="117" width="36" height="3" rx="1.5" fill="#6B1D1D"/>
<text x="32" y="194" font-family="Lora, Georgia, 'Times New Roman', serif" font-weight="600" font-size="84" fill="#6B1D1D">{lim}</text><text x="36" y="226" font-family="Lora, Georgia, 'Times New Roman', serif" font-style="italic" font-size="21" fill="#3A332D">{sub}</text>'''
    (OUT/fname).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" role="img" aria-label="{valoda} {lim}">\n<!-- Libertas kursa vāks: {vieta}. Augšā (y līdz 85) vieta kursa veida birkai; telefonā redzams y 35–285 -->\n{defs}<rect width="600" height="320" fill="url(#d)"/>\n{art}\n{t}\n</svg>\n',encoding='utf-8')

# ---------- ES A1: Lamančas vējdzirnavas un safrāna lauks
def mill(x,b,s,rot):
    g=p('M-20 0L-15 -72H15L20 0Z','#F8F3EA')+p('M4 0V-72H15L20 0Z','#E3D9CF')+p('M-20 0L-19 -13H19L20 0Z','#5E83A0')
    g+=p('M-18 -71L0 -96L18 -71Z','#6B3A30')+p('M4 -90L18 -71H4Z','#55302A')+arch(0,0,10,20,'#5C4A40')+r(-9,-48,5,6,'#5C4A40')+r(5,-34,5,6,'#5C4A40')
    bl=''
    for k in range(4):
        bars=''.join(f'M3 {-y}H13' for y in range(14,52,6))
        bl+=f'<g transform="rotate({rot+90*k})"><path d="M3 -12H13V-52H3Z" fill="#FFF9EE" opacity=".92"/><path d="M0 0V-54M13 -12V-52M8 -12V-52{bars}" stroke="#5C4A40" stroke-width="1.5" fill="none"/></g>'
    return f'<g transform="translate({x} {b}) scale({s})">{g}<g transform="translate(0 -78)">{bl}<circle r="4" fill="#5C4A40"/></g></g>'
random.seed(4)
a=sun(418,170,27,'#F2A67C')+birds(300,112)
a+=p('M0 238C90 226 170 236 250 224C340 210 420 220 600 200V320H0Z','#D2C6D2')
a+=p('M150 262C270 252 330 228 400 218C470 208 540 214 600 204V320H150Z','#B4B79B')+p('M380 262C450 232 540 226 600 224V320H380Z','#A3AB8C')
a+=mill(352,234,.52,20)+mill(428,224,.74,38)+mill(530,232,1.02,28)
for x,y in ((390,236),(468,238),(486,234),(580,236)): a+=el(x,y,8,5,'#6F8D7C')
a+='<defs><g id="k"><path d="M0 4C-5 1-5-4-4-6L-1.5-3L0-7L1.5-3L4-6C5-4 5 1 0 4Z" fill="#C9B1DC"/><path d="M0 0V-5" stroke="#D9622B" stroke-width="1.3"/></g></defs><clipPath id="l"><path d="M0 256C150 244 360 262 600 244V320H0Z"/></clipPath><g clip-path="url(#l)">'+r(0,240,600,80,'#7F9477')
for i in range(-12,17):
    bx=300+i*78; vx=300+i*15
    a+=poly([(vx-2,240),(vx+3,240),(bx+20,322),(bx-20,322)],'#8E6FA8' if i%2 else '#9C7DB5')
    for t in (.42,.55,.7,.86,1):
        X=vx+(bx-vx)*t;Y=240+80*t;q=5.5*t
        for dx in (-12*t,4*t):
            if -10<X<610: a+=f'<use href="#k" transform="translate({n(X+dx)} {n(Y-3)}) scale({n(q/5)})"/>'
a+='</g>'
cover('spanu-a1.svg','Spāņu valoda','A1','pamati no nulles',('#ECE9E4','#F4DFD0','#F3C6A8'),a,'Lamančas vējdzirnavas un safrāna lauks rītausmā')

# ---------- ES A2: Andalūzijas baltais ciems
def house(x,b,w,h,wall='#FBF7EF',sh='#E6DDD2',win=2,door=None,col='#4F7F9E'):
    g=r(x,b-h,w,h,wall)+r(x+w*.8,b-h,w*.2,h,sh)
    g+=p(f'M{n(x-3)} {n(b-h+1)}L{n(x+4)} {n(b-h-9)}H{n(x+w-4)}L{n(x+w+3)} {n(b-h+1)}Z','#C4694A')+r(x-3,b-h,w+6,2.5,'#A34F37')
    for i in range(win):
        X=x+w*(i+.5)/win*.84+1
        g+=r(X-3.5,b-h+10,7,10,'#4A5560')+r(X-6.5,b-h+9,3,12,col)+r(X+3.5,b-h+9,3,12,col)
    if door: g+=arch(x+w*door,b,11,20,col)
    return g
a=sun(330,128,17,'#F8D98A')
a+=p('M240 236L318 178L352 194L410 142L452 168L500 130L556 164L600 146V240H240Z','#B3C3CC')+p('M410 142L452 168L500 130L556 164L600 146V240H470Z','#A3B6C2')
a+=r(0,236,600,84,'#7FB0BC')+r(0,236,600,5,'#A5CBD2')+ripples([(30,252,50),(190,250,34),(110,262,40),(246,264,30)])
a+=p('M232 262h34l-6 8h-22z','#6B1D1D')+p('M248 260V232L230 257Z','#FFF9EE')+p('M251 260V238L264 257Z','#F0E2CF')
a+=p('M300 320C320 262 370 214 440 190C500 170 560 176 600 172V320Z','#8FA88A')
# baznīca
a+=r(478,112,26,86,'#FBF7EF')+r(496,112,8,86,'#E6DDD2')+arch(491,140,11,18,'#5C4A40')+c(491,131,3.5,'#D9A441')+r(474,110,34,4,'#C4694A')+p('M477 110L491 92L505 110Z','#4F7F9E')+ln('M491 92V84M487.500 87H494.500','#5C4A40',1.6)
a+=house(436,204,42,34)+house(506,200,44,34)+house(552,206,52,40,win=2)
a+=cypress(428,214,44)
a+=house(388,238,44,34)+house(432,240,50,38,'#FCEFD9','#EAD5B8',win=2)+house(484,242,46,42)+house(532,240,34,34,win=1)+house(566,244,44,42)
a+=house(346,276,46,38)+house(394,280,52,42,win=2,door=.7)+house(450,284,60,48,win=3)+house(512,284,40,42,'#FCEFD9','#EAD5B8',win=1,door=.5)+house(554,288,56,50,win=2)
random.seed(8)
def boug(x,y,w,h,k):
    g=''
    for i in range(k):
        g+=c(x+random.uniform(-w,w),y+random.uniform(-h,h),random.uniform(3,5.5),random.choice(['#B83A66','#CF5480','#A52F58','#5F7C6D','#DE7FA0']))
    return g
a+=boug(452,262,8,20,34)+boug(470,246,20,5,20)+boug(572,262,6,18,24)
a+=p('M0 284C110 262 220 272 330 278C430 284 520 278 600 284V320H0Z','#5F7C6D')
for x,y,q in ((262,284,13),(300,290,15),(338,296,14),(218,290,12)):
    a+=tree(x,y,q)
    for dx,dy in ((-6,-18),(4,-24),(6,-15),(-2,-12)): a+=c(x+dx*q/13,y+dy*q/13,2.3,'#E8963A')
a+=p('M330 320C380 300 440 294 520 290L540 292C480 300 430 308 410 320Z','#EAD9C4')
for x in (470,490,558,580): a+=p(f'M{x-6} 288h12l-2 11h-8z','#4F7F9E')+boug(x,284,6,4,9)
cover('spanu-a2.svg','Spāņu valoda','A2','ikdienas sarunas',('#D3E5EA','#E3EDEA','#F3EFE0'),a,'Andalūzijas baltais ciems pie jūras')

# ---------- ES B1.1: Alhambra un Sjerranevada
def tower(x,b,w,t,f='#CB7B52',s='#AE6241',win=()):
    g=r(x,t,w,b-t,f)+r(x+w*.68,t,w*.32,b-t,s)
    k=max(3,int(w//9)); st=w/(k*2-1)
    for i in range(k): g+=r(x+i*2*st,t-6,st,6.5,f if i<k*.66 else s)
    for X,Y,W,H in win: g+=arch(x+X,t+Y,W,H,'#6B3428')
    return g
a=sun(312,168,24,'#F4A548')+birds(262,120)
a+=p('M180 250L262 200L300 212L352 158L384 176L428 122L462 148L506 112L548 146L576 130L600 142V260H180Z','#CDA3A0')
a+=p('M428 122L462 148L506 112L548 146L576 130L600 142V156L580 148L566 166L548 158L530 172L508 142L490 164L470 160L452 172L436 146L414 156L404 148Z M352 158L384 176L372 182L356 174L342 184L334 176Z','#FFF4E6')
a+=p('M0 250C120 232 220 244 330 226L600 214V320H0Z','#D9AE84')
a+=p('M190 290C270 262 330 238 400 232H600V320H190Z','#8B8D5E')
B=246
a+=r(330,210,270,36,'#D88D62')+r(330,210,270,3,'#E9A87C')+''.join(r(332+i*10,205,5,6,'#D88D62') for i in range(27))
a+=tower(338,B,38,176,win=((12,24,7,13),))+tower(392,B,30,192,win=((10,20,6,11),))
a+=r(478,188,74,58,'#E2A077')+p('M472 189L486 176H546L558 189Z','#9C4B35')+''.join(arch(488+i*11,212,7,14,'#6B3428') for i in range(6))+''.join(r(484+i*11,215,1.6,20,'#B8714E') for i in range(7))
a+=tower(424,B,58,136,win=((11,38,8,16),(24,38,8,16),(37,38,8,16),(17,66,6,10),(31,66,6,10)))
a+=tower(550,B,42,164,win=((11,26,7,13),(23,26,7,13)))
random.seed(12)
for i in range(46):
    x=300+i*6.7; a+=c(x,250+random.uniform(-6,7)+max(0,(350-x)*.2),random.uniform(8,13),random.choice(['#6E7D50','#7F8B58','#5F7050','#8D9560']))
for x,h in ((322,44),(384,46),(410,38),(490,50),(504,40),(544,46),(594,56)): a+=cypress(x,262,h,'#566748','#46573D')
a+=p('M0 276C100 258 200 266 300 278C400 288 500 272 600 262V320H0Z','#6A7450')
a+=p('M0 300C140 286 260 292 380 304C460 310 540 300 600 294V320H0Z','#566748')
for i in range(12):
    x=20+i*50; y=288+6*math.sin(i*1.1); a+=el(x,y,11,8,'#8D9A72')+el(x-3,y-3,6,4,'#A3AE86')+r(x-1.5,y+6,3,6,'#5C4A40')
cover('spanu-b1-1.svg','Spāņu valoda','B1.1','brīvāka saziņa',('#F4E8D4','#F6DDAE','#F1BC78'),a,'Alhambra un Sjerranevada zelta stundā')

# ---------- ES B1.2: Barselona, Sagrada Família no Gueļa parka
def spire(x,b,h,w,f='#93585A',s='#7A444C',pin='#E8B04A'):
    t=b-h; g=p(f'M{n(x-w/2)} {b}C{n(x-w/2)} {n(b-h*.62)} {n(x-w*.16)} {n(t+h*.08)} {n(x)} {n(t)}C{n(x+w*.16)} {n(t+h*.08)} {n(x+w/2)} {n(b-h*.62)} {n(x+w/2)} {b}Z',f)
    g+=p(f'M{n(x)} {n(t)}C{n(x+w*.16)} {n(t+h*.08)} {n(x+w/2)} {n(b-h*.62)} {n(x+w/2)} {b}H{n(x)}Z',s)
    y=t+h*.2
    while y<b-34:
        q=(y-t)/h; ww=w*.2*min(1,q*1.6)
        g+=r(x-ww-1,y,2,5,'#F6C79B')+r(x+ww-1,y,2,5,'#F6C79B'); y+=9
    return g+c(x,t-2,3.2,pin)+c(x,t-6.5,1.8,'#FFF4E6')
a=sun(330,200,28,'#F0764C')+birds(276,122)
a+=p('M0 236C100 226 200 232 300 222C420 212 500 220 600 204V320H0Z','#C08C98')
a+=r(0,240,400,40,'#B98A9C')+ripples([(200,246,60),(240,253,40),(60,250,40),(290,248,24)],'#FFD9B8',.7)
B=262
a+=spire(480,B,158,38,'#A5686A','#8B5058')+ln('M480 98V88M476 92H484','#FFF4E6',2)
a+=spire(452,B,126,24,'#A5686A','#8B5058')+spire(508,B,126,24,'#A5686A','#8B5058')
for x,h in ((400,118),(424,138),(536,138),(560,118)): a+=spire(x,B,h,23)
a+=p('M386 262V226L412 196L438 226L480 184L522 226L548 196L574 226V262Z','#84505A')
for x,w,h in ((412,16,34),(480,24,52),(548,16,34)): a+=arch(x,262,w,h,'#5E3642')+arch(x,262,w*.5,h*.7,'#F6C79B')
a+=c(480,202,5,'#F6C79B')
random.seed(21)
x=300
while x<600:
    w=random.choice([18,22,26]);h=random.uniform(14,30) if (x<384 or x>570) else random.uniform(8,16)
    a+=r(x,272-h,w,h+12,random.choice(['#9A6470','#8B5866','#A87280']))
    for k in range(int(w//7)):
        for j in range(int(h//9)):
            if random.random()<.6: a+=r(x+3+k*7,272-h+4+j*9,3,4,'#FFD9A0')
    x+=w
for x in range(296,610,22): a+=c(x,276,11,'#5D6B58')
bench='M0 268C50 254 100 254 150 268S250 284 300 270S400 256 450 270S550 284 600 268V320H0Z'
a+=f'<clipPath id="m"><path d="{bench}"/></clipPath><g clip-path="url(#m)">'+r(0,250,600,70,'#FBF1E2')
pal=['#2F6F8F','#4F9AA8','#E8B04A','#D9622B','#B23A2A','#F3D9A4','#6FA287','#8FC1C6','#FFFFFF','#C9577A','#2F6F8F','#4F9AA8']
S=15;gx,gy=42,7
P={(i,j):((i-.5)*S+random.uniform(-4,4),246+j*S+random.uniform(-4,4)) for i in range(gx+1) for j in range(gy+1)}
for i in range(gx):
    for j in range(gy):
        q=[P[i,j],P[i+1,j],P[i+1,j+1],P[i,j+1]]
        for T in ((q[0],q[1],q[2]),(q[0],q[2],q[3])) if random.random()<.5 else (q,):
            mx=sum(k[0] for k in T)/len(T);my=sum(k[1] for k in T)/len(T)
            a+=poly([(mx+(X-mx)*.86,my+(Y-my)*.86) for X,Y in T],random.choice(pal))
a+=r(0,250,600,70,'#F3E3D0','opacity=".14"')+'</g>'+ln('M0 268C50 254 100 254 150 268S250 284 300 270S400 256 450 270S550 284 600 268','#FFF6E8',7)+ln('M0 272C50 258 100 258 150 272S250 288 300 274S400 260 450 274S550 288 600 272','#C9A98C',1.5)
cover('spanu-b1-2.svg','Spāņu valoda','B1.2','pārliecinoša valoda',('#F1DDD2','#F3C5AC','#EC9A78'),a,'Barselona: Sagrada Família no Gueļa parka saulrietā')

# ---------- EN A1: Londona
a=sun(400,176,26,'#F2A67C')+birds(300,112)
a+=p('M212 252V236H222V224H232V216H238V224H248V236H290V226H330V212H352V230H600V252Z','#CFC5D2')
a+=r(0,250,600,70,'#BFD0D3')+r(0,250,600,4,'#DCE4E3')
W,Wd='#D9B27C','#BD925E'
a+=r(436,204,164,48,W)+r(436,204,164,3,'#EBCB9C')
for i in range(14):
    x=438+i*12; a+=r(x,196,3,56,Wd)+p(f'M{x-1} 197l2.500-9 2.500 9z',Wd)
    a+=arch(x+7.5,224,5,13,'#6E5A4C')+arch(x+7.5,244,5,13,'#6E5A4C')
# Elizabetes tornis
a+=r(486,142,38,110,'#E3BE8A')+r(511,142,13,110,'#C99F69')
for i in range(5): a+=r(489.5+i*7.4,186,2,64,Wd)
for y in (200,218,236): a+=r(486,y,38,2,Wd)
a+=r(482,136,46,46,'#EBCB9C')+r(512,136,16,46,'#D1A871')+r(480,180,50,4,Wd)+r(480,133,50,4,Wd)
a+=c(505,159,17.5,'#B8893F')+c(505,159,15,'#FFFBF2')+''.join(ln(f'M505 146.500V149',"#3A332D",1.4,f'transform="rotate({k*30} 505 159)"') for k in range(12))+ln('M505 159V149M505 159L512 163','#3A332D',2.2)+c(505,159,2,'#3A332D')
a+=p('M483 133L490 119H520L527 133Z','#5E6B70')+r(490,110,30,9,'#EBCB9C')+''.join(arch(494+i*5.5,119,3.5,8,'#6E5A4C') for i in range(5))+p('M488 110L505 86L522 110Z','#5E6B70')+p('M505 86L522 110H505Z','#4C585D')+c(505,85,2,'#D9A441')
# tilts
br='M-10 246H452V288H436'
xs=[(-46,40),(52,138),(150,236),(248,334),(346,432)]
d='M-50 246H446V292H432'
for l,q in reversed(xs): d+=f'C{q} 252 {l} 252 {l} 292H{l-12}'
a+=p(d+'V246Z','#6F917F')+r(-10,242,458,6,'#4F6B5D')+''.join(r(x,236,2,7,'#4F6B5D') for x in range(0,448,8))+r(0,234,448,2.5,'#4F6B5D')
for l,q in xs[1:]: a+=r(l-12,250,12,44,'#5B7C6B')+r(l-14,288,16,6,'#4F6B5D')
for x in (242,340): a+=ln(f'M{x} 236V214M{x-5} 217H{x+5}','#3A4A43',2)+c(x-5,213,2.8,'#FFF1C9')+c(x+5,213,2.8,'#FFF1C9')+c(x,209,3,'#FFF1C9')
# autobuss
a+='<g transform="translate(256 196)">'+r(0,0,70,42,'#B8281F','rx="5"')+r(0,19,70,3.5,'#F6E3C5')+''.join(r(5+i*12.5,5,10,10,'#FFF1DC','rx="1.5"') for i in range(5))+''.join(r(5+i*12.5,25,10,9,'#FFF1DC','rx="1.5"') for i in range(4))+r(56,24,9,16,'#7A1712','rx="1"')+c(15,42,6,'#3A332D')+c(15,42,2.5,'#CFC5B8')+c(52,42,6,'#3A332D')+c(52,42,2.5,'#CFC5B8')+'</g>'
a+=ripples([(70,300,44),(170,306,54),(280,300,36),(380,304,30),(200,276,20),(300,278,18)])
# krastmala un telefona kabīne
a+=p('M430 320V254H600V320Z','#A7A294')+r(426,250,180,6,'#C9C2B2')+p('M400 320C440 292 520 284 600 284V320Z','#5F7C6D')
for x in (452,474): a+=tree(x,280,13)
a+='<g transform="translate(546 222)">'+r(0,4,34,78,'#B8281F','rx="2"')+p('M-2 5C6 -4 28 -4 36 5Z','#9A1F18')+r(3,8,28,7,'#FFF6E8')+r(6,10.5,22,2,'#3A332D')+r(4,19,26,50,'#7A1712')+''.join(r(5.5+i*8,20.5+j*8,7,6.6,'#F3E9DC') for i in range(3) for j in range(6))+r(-3,81,40,5,'#7A1712')+'</g>'
cover('anglu-a1.svg','Angļu valoda','A1','pamati no nulles',('#ECE9E4','#F2DFD2','#F3CDB4'),a,'Londona: Elizabetes tornis, Vestminsteras tilts un divstāvu autobuss')

# ---------- EN A2: Ņujorka, Bruklinas tilts
a=sun(300,122,17,'#F8D98A')
random.seed(5)
def block(x,w,t,f,win='#E6EEF0',b=262):
    g=r(x,t,w,b-t,f)
    for i in range(int((w-4)//7)):
        for j in range(int((b-t-8)//10)):
            if random.random()<.62: g+=r(x+4+i*7,t+6+j*10,3,5,win)
    return g
x=214
while x<600:
    w=random.choice([20,26,30]); a+=block(x,w,random.uniform(178,214) if x>300 else random.uniform(214,234),'#C2D0D8','#DCE6EA'); x+=w
a+=block(336,30,150,'#A9BCC8')+r(341,136,20,16,'#A9BCC8')+r(346,122,10,16,'#A9BCC8')+p('M348 122L351 98L354 122Z','#A9BCC8')
a+=block(296,26,190,'#B3C4CE')+block(376,28,174,'#B3C4CE')+block(404,24,156,'#9FB4C1')+p('M404 156L428 142V156Z','#9FB4C1')
a+=block(540,28,168,'#A9BCC8')+block(570,32,148,'#B3C4CE')+block(322,16,206,'#9FB4C1')
a+=r(0,262,600,58,'#7FAEBB')+r(0,262,600,4,'#A9CDD4')
D=lambda x:236+((x-480)/300)**2*10
Cb=lambda x:(118+114*(1-((x-190)/275)**2)) if x<=466 else (118+(x-494)*.62+(x-494)**2*.0012)
st=''
for x in range(230,466,13): st+=f'M{x} {n(Cb(x))}V{n(D(x))}'
for x in range(506,600,13): st+=f'M{x} {n(Cb(x))}V{n(D(x))}'
a+=ln(st,'#6B5A52',.9,'opacity=".7"')
a+=ln(''.join(f'M466 122L{x} {n(D(x))}' for x in range(330,460,18))+''.join(f'M494 122L{x} {n(D(x))}' for x in range(506,632,18)),'#6B5A52',.9,'opacity=".6"')
a+=ln('M216 '+n(Cb(216))+''.join(f'L{x} {n(Cb(x))}' for x in range(222,467,6)),'#5C4A40',3)+ln('M494 118'+''.join(f'L{x} {n(Cb(x))}' for x in range(500,603,6)),'#5C4A40',3)
# tornis ar smailarkām
T,Td='#C08A6A','#A26F53'
def goth(x,b,w,t): return f'M{x} {b}V{t+20}Q{x} {t+8} {n(x+w/2)} {t}Q{x+w} {t+8} {x+w} {t+20}V{b}Z'
a+=f'<path fill-rule="evenodd" fill="{T}" d="M446 296L450 116H510L514 296Z {goth(459,234,16,146)} {goth(485,234,16,146)}"/>'
a+=p('M501 116H510L514 296H501Z',Td)+r(446,110,68,7,'#D3A382')+r(449,104,62,7,T)+r(448,132,64,3,Td)
for y in range(256,292,9): a+=r(449,y,62,1.2,Td)
for y in range(146,232,10): a+=r(450,y,8,1.1,Td)+r(476,y,8,1.1,Td)
a+=r(440,288,80,10,'#8D7F73','rx="2"')
a+=ln('M206 247'+''.join(f'L{x} {n(D(x)+2)}' for x in range(216,606,10)),'#6B1D1D',7)+ln('M206 242'+''.join(f'L{x} {n(D(x)-3)}' for x in range(216,606,10)),'#A9503C',2)
a+=r(204,232,24,50,T)+r(220,232,8,50,Td)+r(201,229,30,5,'#D3A382')
# taksometrs
a+='<g transform="translate(346 218)">'+p('M0 14Q0 8 6 8L12 1H27L34 8Q40 8 40 14V16H0Z','#F0B429')+p('M9 8L13.500 3H18.500V8ZM20.500 3H26L31 8H20.500Z','#FFF6E0')+r(16,-2.5,8,3,'#3A332D')+r(2,11,36,2,'#3A332D','opacity=".55"')+c(9,16,4,'#3A332D')+c(31,16,4,'#3A332D')+'</g>'
# prāmis
a+='<g transform="translate(318 270)">'+p('M-6 14H84L74 28H6Z','#D9622B')+r(4,4,64,11,'#FFF6E0')+''.join(r(8+i*10,7,6,5,'#4F7F9E') for i in range(6))+r(20,-4,30,8,'#F3DDB8')+r(40,-14,8,11,'#6B1D1D')+'</g>'
a+=ripples([(300,302,110),(420,308,40),(540,284,40),(552,300,30),(230,280,40),(250,296,24)])
a+=p('M0 262C70 246 150 244 204 256C246 268 276 296 300 320H0Z','#5F7C6D')+p('M0 296C80 284 160 292 220 320H0Z','#4F6B5D')
for x,y,q in ((26,280,13),(60,276,10),(172,284,12),(206,294,14),(140,274,9)): a+=tree(x,y,q,'#4F6B5D','#6F8D7C')
cover('anglu-a2.svg','Angļu valoda','A2','ikdienas sarunas',('#D3E5EA','#E3EDEA','#F3EFE0'),a,'Ņujorka: Bruklinas tilts un Manhetena')

# ---------- NO A1: Bergena, Bryggen
a=sun(306,164,24,'#F2A67C')+birds(262,112)
a+=p('M190 250L262 186L292 204L356 128L392 158L436 104L484 150L520 122L566 160L600 138V252H190Z','#B7B1C8')
a+=p('M356 128L392 158L380 160L368 152L356 164L344 152L334 154Z M436 104L484 150L468 148L454 138L440 154L426 134L408 138Z M520 122L566 160L548 156L534 146L522 156L510 142L500 140Z','#FAF6F0')
a+=p('M150 252C240 236 290 196 350 200C430 206 500 176 600 186V256H150Z','#8E9FA2')
for i in range(16): a+=pine(300+i*20,222-6*math.sin(i)-(i*.8),20+5*(i%3),'#6F8682')
a+=r(0,250,600,70,'#BCD0D4')+r(0,250,600,4,'#DCE5E4')
cols=['#B23A2A','#E3A23C','#F4EBDD','#8E2F25','#D9782F','#F4EBDD','#B23A2A']
def bryg(x,f,w=40,h=48,g=27,b=254):
    dk='#3A332D' ; tr='#FFF9EE' if f!='#F4EBDD' else '#8E2F25'
    s=r(x,b-h,w,h,f)+poly([(x,b-h+.5),(x+w/2,b-h-g),(x+w,b-h+.5)],f)
    s+=''.join(r(x+k,b-h,.8,h,'#000','opacity=".1"') for k in range(5,w,5))
    s+=ln(f'M{x-1} {b-h+1}L{x+w/2} {b-h-g}L{x+w+1} {b-h+1}','#5B4A44',3.5,'stroke-linejoin="round"')
    s+=r(x+w/2-4,b-h-11,8,9,tr)+r(x+w/2-2.7,b-h-9.7,5.4,6.4,'#4A5560')
    for j in range(2):
        for i in range(3):
            X=x+5+i*11.5;Y=b-h+6+j*17
            if j==1 and i==1: continue
            s+=r(X,Y,8,11,tr)+r(X+1.3,Y+1.3,5.4,8.4,'#FFD98E' if (i+j+int(x))%3==0 else '#4A5560')
    return s+r(x+15.5,b-19,9,19,dk)
row=''.join(bryg(326+i*41,f) for i,f in enumerate(cols))
a+=f'<g transform="matrix(1 0 0 -.62 0 420.500)" opacity=".32">{row}</g>'+row
a+=r(312,254,288,6,'#7A6355')+''.join(r(x,258,4,12,'#5C4A40') for x in range(318,600,24))
a+=ripples([(330,276,60),(420,284,80),(540,278,40),(360,296,50),(470,302,60),(130,262,50),(60,270,30)],o=.7)
a+='<g transform="translate(226 246)">'+p('M0 22C2 32 10 36 22 36H56C68 36 76 30 80 20C64 26 20 27 0 22Z','#6B1D1D')+p('M6 28C20 31 58 31 74 26','none','stroke="#F4EBDD" stroke-width="2"')+ln('M40 24V-26','#5C4A40',2.5)+p('M42 -24C62 -14 66 4 64 18H42Z','#FFF9EE')+p('M38 -20C24 -8 18 6 16 18H38Z','#F0DCC4')+p('M40 -26h12l-3 3 3 3h-12z','#B23A2A')+'</g>'
a+=p('M0 280C80 262 160 270 220 292C250 302 270 312 280 320H0Z','#5F7C6D')
for x,y,h in ((20,292,40),(48,296,48),(150,290,34),(176,298,44),(206,306,36)): a+=pine(x,y,h)
cover('norvegu-a1.svg','Norvēģu valoda','A1','pamati no nulles',('#E6E8EA','#EFDFD6','#F3CDB4'),a,'Bergena: Bryggen koka mājas pie fjorda')
