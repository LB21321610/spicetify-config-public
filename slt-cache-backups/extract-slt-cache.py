import sys,os,struct,glob,json
def varint(b,i):
    r=s=0
    while True:
        c=b[i];i+=1;r|=(c&0x7f)<<s;s+=7
        if c<0x80:return r,i
def snappy(b):
    n,i=varint(b,0);o=bytearray()
    while i<len(b):
        t=b[i];i+=1;k=t&3
        if k==0:
            l=t>>2
            if l>=60:
                nb=l-59;l=int.from_bytes(b[i:i+nb],'little');i+=nb
            l+=1;o+=b[i:i+l];i+=l;continue
        if k==1:l=((t>>2)&7)+4;off=((t>>5)<<8)|b[i];i+=1
        elif k==2:l=(t>>2)+1;off=int.from_bytes(b[i:i+2],'little');i+=2
        else:l=(t>>2)+1;off=int.from_bytes(b[i:i+4],'little');i+=4
        for _ in range(l):o.append(o[-off])
    assert len(o)==n;return bytes(o)
def block(f,off,size):
    raw=f[off:off+size];t=f[off+size]
    return snappy(raw) if t==1 else raw
def entries(b):
    nr=struct.unpack('<I',b[-4:])[0];end=len(b)-4-4*nr;i=0;key=b''
    while i<end:
        sh,i=varint(b,i);ns,i=varint(b,i);vl,i=varint(b,i)
        key=key[:sh]+b[i:i+ns];i+=ns;v=b[i:i+vl];i+=vl;yield key,v
out={}
def put(ukey,seq,typ,val):
    if ukey not in out or out[ukey][0]<seq: out[ukey]=(seq,typ,val)
d=sys.argv[1]
for p in glob.glob(d+'/*.ldb'):
    f=open(p,'rb').read();ft=f[-48:]
    _,i=varint(ft,0);_,i=varint(ft,i);io,i=varint(ft,i);isz,i=varint(ft,i)
    for _,h in entries(block(f,io,isz)):
        bo,j=varint(h,0);bs,j=varint(h,j)
        for k,v in entries(block(f,bo,bs)):
            tag=int.from_bytes(k[-8:],'little');put(k[:-8],tag>>8,tag&0xff,v)
for p in glob.glob(d+'/*.log'):
    f=open(p,'rb').read();recs=b'';pos=0;buf=b''
    while pos+7<=len(f):
        bl=32768-(pos%32768)
        if bl<7:pos+=bl;continue
        ln=struct.unpack('<H',f[pos+4:pos+6])[0];ty=f[pos+6];data=f[pos+7:pos+7+ln];pos+=7+ln
        if ty==0 and ln==0:pos+=bl-7;continue
        if ty in(1,):buf=data
        elif ty==2:buf=data
        elif ty==3:buf+=data
        elif ty==4:buf+=data
        if ty in(1,4):
            seq=int.from_bytes(buf[:8],'little');cnt=struct.unpack('<I',buf[8:12])[0];i=12
            for n in range(cnt):
                t=buf[i];i+=1;kl,i=varint(buf,i);k=buf[i:i+kl];i+=kl;v=b''
                if t==1:vl,i=varint(buf,i);v=buf[i:i+vl];i+=vl
                put(k,seq+n,t,v)
res={}
for k,(seq,t,v) in out.items():
    if t!=1 or not k.startswith(b'_https://xpui.app.spotify.com\x00\x01'):continue
    name=k.split(b'\x00\x01',1)[1].decode('latin1')
    if not (name.startswith('slt-track-cache') or name.startswith('spicy-lyric-translator:translation-cache') or name.startswith('spicy-lyric-translator:word')):continue
    val=v[1:].decode('utf-16-le') if v[0]==0 else v[1:].decode('latin1')
    res[name]=val
json.dump(res,open(sys.argv[2],'w'),ensure_ascii=False)
print(len(res),sum(1 for k in res if k.startswith('slt-track-cache:')),sorted(k for k in res if not k.startswith('slt-track-cache:')))
