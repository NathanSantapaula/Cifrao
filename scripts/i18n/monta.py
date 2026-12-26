# monta.py <fr|de|it>: junta os lotes do Codex + textos feitos à mão e grava assets/i18n/<cod>.json alinhado ao pt.json
import json,re,sys,glob,os
cod=sys.argv[1]; col={'fr':1,'de':2,'it':3}[cod]
D='E:/Cifrao/.claude/worktrees/traducoes-680b76/assets/i18n/'
P=json.load(open(D+'pt.json',encoding='utf-8')); N=json.load(open(D+'en.json',encoding='utf-8'))
T={}
for f in sorted(glob.glob(f'cdx/s2/{cod}-*.txt'))+sorted(glob.glob(f'cdx/fix-{cod}*.tsv')):
    for l in open(f,encoding='utf-8').read().replace('<TAB>','\t').split('\n'):
        p=l.split('\t')
        if len(p)>=2 and p[0].strip().isdigit(): T[int(p[0])]=p[-1].strip('\r')
MAO={}
for f in ('cdx/priv.tsv','cdx/priv2.tsv'):
    for l in open(f,encoding='utf-8').read().replace('<TAB>','\t').split('\n'):
        p=l.split('\t')
        if len(p)==4: MAO[p[0]]=p[col]
AR=dict(l.split('\t',1) for l in open(f'cdx/ar-{cod}.tsv',encoding='utf-8').read().split('\n') if '\t' in l) if os.path.exists(f'cdx/ar-{cod}.tsv') else {}
RX={'fr':[(r'\b([Tt])a prochaine contribution',r'\1on prochain versement'),(r'\b([Ll])a prochaine contribution',r'\1e prochain versement'),(r'\b([Uu])ne (?:nouvelle|autre) contribution',r'\1n nouveau versement'),(r'\b([Tt])a (premi|derni)ère contribution',r'\1on \2er versement'),(r'\b([Ll])a (premi|derni)ère contribution',r'\1e \2er versement'),(r'\b([Pp])rochaine contribution',r'\1rochain versement'),(r'\b([Dd])ernière contribution',r'\1ernier versement'),(r"\b([Pp])remière contribution",r"\1remier versement"),(r"\b([Pp])rochaines contributions",r"\1rochains versements"),(r"\b([Nn])ouvelle contribution",r"\1ouveau versement"),(r"\b([Aa])ucune contribution",r"\1ucun versement"),
 (r"\bcette contribution","ce versement"),(r"\bCette contribution","Ce versement"),(r"\bla contribution","le versement"),(r"\bLa contribution","Le versement"),(r"\bune contribution","un versement"),(r"\bUne contribution","Un versement"),(r"\bta contribution","ton versement"),(r"\bTa contribution","Ton versement"),(r"\bde le versement","du versement"),(r"\bà le versement","au versement"),
 (r"contribution","versement"),(r"([Vv]ersements? (?:chaque mois |plus |est |a été |même )?)(manuel|mensuel)le(s?)\b",r"\1\2\3"),(r"([Vv]ersements? (?:pas encore |encore |n’est |n’a été )?)(enregistr|réalis|prév|ajout)ée(s?)\b",r"\1\2é\3"),(r"(versement n’est encore enregistr)ée",r"\1é"),(r"Enregistre-la pour suivre","Enregistre-le pour suivre"),(r"Ton objectif est de contribuer","Ton objectif est d’investir"),(r"([Vv]ersement plus élev)ée",r"\1é"),(r"([Vv]ersement, même petit)e",r"\1"),(r"\bassesseur","conseiller"),(r"[ÉE]pargne de précaution prête","Fonds d’urgence prêt"),(r"ton épargne de précaution est prête","ton fonds d’urgence est prêt"),(r"Ton épargne de précaution est prête","Ton fonds d’urgence est prêt"),(r"épargne de précaution, prête","fonds d’urgence, prêt"),(r"\bde l’épargne de précaution","du fonds d’urgence"),(r"\bà l’épargne de précaution","au fonds d’urgence"),(r"\bl’épargne de précaution","le fonds d’urgence"),(r"\bL’épargne de précaution","Le fonds d’urgence"),(r"\b([Uu])ne épargne de précaution",r"\1n fonds d’urgence"),(r"\bd’épargne de précaution","de fonds d’urgence"),(r"épargne de précaution","fonds d’urgence"),(r"Épargne de précaution","Fonds d’urgence"),(r"\bAssesseur","Conseiller"),(r"Contribution","Versement"),(r"\ble reste à vivre","l’excédent"),(r"\bLe reste à vivre","L’excédent"),(r"\bde reste à vivre","d’excédent"),(r"reste à vivre","excédent"),(r"Reste à vivre","Excédent")],'de':[(r'^Noch \{0\} bis zum Abschluss von','{0} bis zum Abschluss von'),(r'bis zum Abschluss von \{(\d)\}',r'bis Ende {\1}'),(r'\bInvestitionen\b','Anlagen'),(r'\bInvestition\b','Anlage')],'it':[]}[cod]
marca=lambda s:s.replace('Acme','Cifrao').replace('ACME','CIFRAO')
O=[];falta=[];ruim=[]
for i,k in enumerate(P):
    if k in MAO: O.append(MAO[k]); continue
    t=T.get(i) or AR.get(k)
    if t is None or not t.strip():
        O.append(N[i] if N[i]!=k else k)
        if N[i]!=k: falta.append(i)
        continue
    for a,b in RX: t=re.sub(a,b,t)
    t=marca(t)
    for w,v in {'fr':(('Investidor','Investisseur'),('Organizador','Organisateur'),('Assessoria','Conseil financier')),'de':(('Investidor','Investor'),('Organizador','Organizer'),('Assessoria','Anlageberatung')),'it':(('Investidor','Investitore'),('Organizador','Organizzatore'),('Assessoria','Consulenza'))}[cod]: t=re.sub(r'\b'+w+r'\b',v,t) # nome dos planos igual ao da tela
    if sorted(re.findall(r'\{\d+\}',t))!=sorted(re.findall(r'\{\d+\}',k)) or t.count('|')!=k.count('|') or t.count('*')!=N[i].count('*'): ruim.append(i);
    if sorted(re.findall(r"\{\d+\}",t)) not in (sorted(re.findall(r"\{\d+\}",k)),sorted(re.findall(r"\{\d+\}",N[i]))): t=N[i]
    # espaços das pontas iguais aos do original
    O.append(re.match(r'\s*',k).group(0)+t.strip()+re.search(r'\s*$',k).group(0) if k.strip() else k)
open(D+cod+'.json','w',encoding='utf-8',newline='').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in O)+'\n]\n')
print(cod,len(O),'faltam',len(falta),'ruins',len(ruim))
for i in falta[:60]: print('F',i,P[i][:140].replace('\n','\\n'),'|',N[i][:140].replace('\n','\\n'))
for i in ruim[:40]: print('R',i,P[i][:100],'|',N[i][:60],'|',T.get(i,'')[:100])
