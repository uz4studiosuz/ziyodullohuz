"""O'zbekcha ovoz qo'shish: python dub.py  (kerak: ffmpeg, pip install edge-tts)
uz.mp4 + uz.srt -> uz_ovozli.mp4.  MOCK=1 bo'lsa ovoz o'rniga sinov tovushi."""
import asyncio, os, re, subprocess, sys, tempfile
VOICE = "uz-UZ-MadinaNeural"   # erkak ovoz: uz-UZ-SardorNeural
def sec(t): h,m,r=t.split(':'); s,ms=r.split(','); return int(h)*3600+int(m)*60+int(s)+int(ms)/1000
def cues():
    for b in re.split(r'\n\n+', open('uz.srt',encoding='utf-8').read().strip()):
        l=b.split('\n'); a,z=l[1].split(' --> ')
        yield sec(a), sec(z), ' '.join(l[2:]).replace('Uxy','Yuksi').replace('–',' dan ')
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
async def main():
    d=tempfile.mkdtemp(); ins=[]; flt=[]
    for i,(a,z,t) in enumerate(cues()):
        p=f'{d}/{i}.mp3'
        if os.environ.get('MOCK'): subprocess.run(['ffmpeg','-loglevel','error','-f','lavfi','-i','sine=f=440:d=1.5',p],check=True)
        else:
            import edge_tts; await edge_tts.Communicate(t,VOICE).save(p)
        r=max(1.0,min(1.6,dur(p)/max(z-a,0.5)))   # sig'masa tezlatish
        ins+=['-i',p]; flt.append(f'[{i+1}:a]atempo={r:.3f},adelay={int(a*1000)}|{int(a*1000)}[v{i}]')
    n=len(flt); mix=''.join(f'[v{i}]' for i in range(n))
    f=';'.join(flt)+f';[0:a]volume=0.12[o];{mix}[o]amix=inputs={n+1}:normalize=0:duration=first[a]'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','uz.mp4',*ins,'-filter_complex',f,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','uz_ovozli.mp4'],check=True)
    print('Tayyor: uz_ovozli.mp4')
asyncio.run(main())
