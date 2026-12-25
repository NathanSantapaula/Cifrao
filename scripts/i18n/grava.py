# grava.py <arquivo ...>: junta traduções ao dicionário (t/bN.txt "id|en|es" sobre falta.json; .tsv "pt<TAB>en<TAB>es")
import json,re,sys
D='E:/Cifrao/.claude/worktrees/traducoes-680b76/assets/i18n/'
R={l:open(D+l+'.json',encoding='utf-8',newline='').read() for l in('pt','en','es')}; J={l:json.loads(R[l]) for l in R}
pos={p:i for i,p in enumerate(J['pt'])}; F=json.load(open('falta.json',encoding='utf-8')); novo=mud=0
MES='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
MEN='January February March April May June July August September October November December'.split()
MESP='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
RE=re.compile(r'R\$\s?[\d.,]+(?:\s?(?:mil|mi))?|[+−-]?\d[\d.,]*%?|(?<![^\W\d_])(?:'+'|'.join(MES)+r')(?![^\W\d_])',re.I)
def chave(pt,en,es):
    # os números e meses do português viram {n}; os mesmos valores na tradução recebem o mesmo índice
    if not RE.search(re.sub(r'\{\d+\}','',pt)): return pt,en,es
    vals=[]; 
    def f(m):
        if m.group(0).startswith('{'): vals.append(m.group(0)); return '{%d}'%(len(vals)-1)
        vals.append(m.group(0)); return '{%d}'%(len(vals)-1)
    R2=re.compile(r'\{\d+\}|'+RE.pattern,re.I); k=R2.sub(f,pt); out=[]
    for t,MT in ((en,MEN),(es,MESP)):
        livre=list(range(len(vals)))
        def g(m):
            v=m.group(0)
            for i in livre:
                if vals[i].rstrip('.,')==v.rstrip('.,') or vals[i].lstrip('+−-')==v.lstrip('+−-'):
                    livre.remove(i); return '{%d}'%i+(v[len(v.rstrip('.,')):] if not vals[i].endswith(v[-1]) else '')
            return v
        o=R2.sub(g,t); out.append(o)
        for i in list(livre):
            v=vals[i].lower()
            if v in MES:
                w=MT[MES.index(v)]; o2=re.sub(r'\b'+w+r'\b','{%d}'%i,o,count=1,flags=re.I)
                if o2!=o: o=o2; livre.remove(i)
        out[-1]=o
        if livre: print('AVISO valor sem par',pt[:70],'|',t[:70],[vals[i] for i in livre])
    return k,out[0],out[1]
def ES(s):
    for a,b in (('Rescataste','Retiraste'),('Rescatado','Retirado'),('Rescates','Retiros'),('Rescate','Retiro'),('rescates','retiros'),('rescate','retiro')): s=s.replace(a,b)
    return s
def poe(pt,en,es):
    global novo,mud; es=ES(es); pt,en,es=chave(pt,en,es)
    for t in(en,es):
        if sorted(re.findall(r'\{\d+\}',pt))!=sorted(re.findall(r'\{\d+\}',t)): print('ERRO marcas',pt[:60],'|',t[:60])
    if pt=='{0}': return
    if pt in pos:
        i=pos[pt]
        if (J['en'][i],J['es'][i])!=(en,es): J['en'][i],J['es'][i]=en,es; mud+=1
    else: pos[pt]=len(J['pt']); J['pt'].append(pt); J['en'].append(en); J['es'].append(es); novo+=1
for a in sys.argv[1:]:
    for l in open(a,encoding='utf-8').read().split('\n'):
        if not l.strip(): continue
        if a.startswith('t/'):
            p=l.split('|')
            if len(p)!=3: print('ERRO linha',a,l[:80]); continue
            poe(F[int(p[0])],p[1],p[2])
        else:
            p=l.split('\t'); assert len(p)==3,l; poe(*p)
for l in R:
    s='[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in J[l])+'\n]'+('\n' if R[l].endswith('\n') else ''); open(D+l+'.json','w',encoding='utf-8',newline='').write(s)
print('novos',novo,'mudados',mud,'total',len(J['pt']))
