import json,subprocess,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from narrar import say
d=sys.argv[1]; outmp4=sys.argv[2]
S=json.load(open(f'{d}/steps.json'))
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
lines=[];alines=[]
for k,s in enumerate(S):
    a=s['audio'] if s['audio'] and os.path.exists(s['audio']) else None
    if not a:
        a=f'{d}/t{k}.mp3'; say(s['text'],a)
    ad=dur(a); fr=s['frames']; anim=0.045*(len(fr)-1)
    total=max(ad+0.9, anim+1.2)
    for pth in fr[:-1]: lines.append(f"file '{pth}'\nduration 0.045")
    lines.append(f"file '{fr[-1]}'\nduration {total-anim:.3f}")
    pad=f'{d}/p{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',a,'-af',f'adelay=250|250,apad=whole_dur={total:.3f}','-ar','44100','-ac','1',pad],check=True)
    alines.append(f"file '{pad}'")
lines.append(f"file '{S[-1]['frames'][-1]}'")
open(f'{d}/v.txt','w').write('\n'.join(lines)); open(f'{d}/a.txt','w').write('\n'.join(alines))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/a.txt','-c','copy',f'{d}/audio.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/v.txt','-i',f'{d}/audio.wav','-vf','scale=1920:1080:flags=lanczos,fps=30,format=yuv420p','-c:v','libx264','-preset','medium','-crf','21','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',outmp4],check=True)
print('ok',outmp4)
