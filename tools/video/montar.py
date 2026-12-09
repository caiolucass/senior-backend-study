import json,subprocess,sys,re,wave,os
d=sys.argv[1]; outmp4=sys.argv[2]
S=json.load(open(f'{d}/steps.json'))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from pronuncia import R
model=os.environ.get('PIPER_MODEL','pt-br-edresson-low.onnx')
lines=[]
for k,s in enumerate(S):
    t=s['text']
    for a,b in R: t=t.replace(a,b)
    w=f'{d}/a{k}.wav'
    subprocess.run([os.environ.get('PIPER','piper'),'-m',model,'-f',w],input=t.encode(),capture_output=True,check=True)
    with wave.open(w) as f: dur=f.getnframes()/f.getframerate()
    fr=s['frames']; anim=0.05*len(fr)
    hold=max(dur+0.8-anim,1.0)
    for p in fr[:-1]: lines.append(f"file '{p}'\nduration 0.05")
    lines.append(f"file '{fr[-1]}'\nduration {hold:.2f}")
    s['dur']=max(dur+0.8,anim+1.0)
lines.append(f"file '{S[-1]['frames'][-1]}'")
open(f'{d}/v.txt','w').write('\n'.join(lines))
# audio: each step's wav padded to step length
alines=[]
for k,s in enumerate(S):
    pad=f'{d}/p{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/a{k}.wav','-af',f'apad=whole_dur={s["dur"]:.2f}','-ar','22050','-ac','1',pad],check=True)
    alines.append(f"file '{pad}'")
open(f'{d}/a.txt','w').write('\n'.join(alines))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/a.txt','-c','copy',f'{d}/audio.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/v.txt','-i',f'{d}/audio.wav','-vf','fps=25,format=yuv420p','-c:v','libx264','-preset','medium','-crf','23','-c:a','aac','-b:a','96k','-shortest','-movflags','+faststart',outmp4],check=True)
print('ok',sum(s['dur'] for s in S))
