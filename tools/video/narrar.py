import json,subprocess,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from pronuncia import R
def say(text,out):
    t=text
    for a,b in R: t=t.replace(a,b)
    raw=out+'.raw.wav'
    subprocess.run([os.environ.get('PIPER','piper'),'-m',os.environ.get('PIPER_MODEL','pt-br-edresson-low.onnx'),'--length_scale','1.08','--sentence_silence','0.3','-f',raw],input=t.encode(),capture_output=True,check=True)
    fmt=['-c:a','libmp3lame','-b:a','56k'] if out.endswith('.mp3') else []
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-af','highpass=f=90,lowpass=f=7600,loudnorm=I=-16:TP=-1.5,aresample=44100','-ac','1',*fmt,out],check=True)
    os.remove(raw)
if __name__=='__main__':
    d=json.load(open(sys.argv[1]))
    os.makedirs(sys.argv[2],exist_ok=True)
    for id,steps in d.items():
        for k,t in enumerate(steps):
            say(t,os.path.join(sys.argv[2],f'{id}-{k}.mp3'))
    print('audio ok')
