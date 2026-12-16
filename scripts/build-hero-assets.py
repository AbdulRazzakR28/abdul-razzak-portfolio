#!/usr/bin/env python3
"""Prepare video, portrait and social preview from a user-supplied clip.

Requires ffmpeg, ffprobe and NumPy. Crop values are explicit to avoid clipping
the subject. The overlap is kept short; review the audio and framing manually.
"""
import argparse, pathlib, subprocess, tempfile, json
import numpy as np

def run(*args):
    subprocess.run([str(a) for a in args], check=True)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('video', type=pathlib.Path)
    parser.add_argument('--crop', required=True, help='ffmpeg crop W:H:X:Y; frame the whole person')
    parser.add_argument('--duration', type=float, default=10)
    parser.add_argument('--photo', type=pathlib.Path)
    args = parser.parse_args()
    root = pathlib.Path(__file__).resolve().parents[1] / 'public'
    out = root / 'hero'; out.mkdir(parents=True, exist_ok=True)
    metadata = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-of','json',str(args.video)]))
    duration = min(float(metadata['format']['duration']), args.duration)
    if duration < 2: raise ValueError('Use a clip at least two seconds long')
    fade=.5; middle=duration-2*fade
    with tempfile.TemporaryDirectory() as tmp:
        temp=pathlib.Path(tmp); raw=temp/'audio.f32'; loop=temp/'loop.f32'; clip=temp/'clip.mp4'
        run('ffmpeg','-y','-i',args.video,'-t',duration,'-vn','-ac','1','-ar','48000','-f','f32le',raw)
        audio=np.fromfile(raw,dtype=np.float32); n=int(fade*48000); ramp=np.linspace(0,1,n,dtype=np.float32)
        if len(audio)<2*n: raise ValueError('Audio is too short')
        np.concatenate([audio[n:-n],audio[-n:]*(1-ramp)+audio[:n]*ramp]).astype(np.float32).tofile(loop)
        base=f'crop={args.crop},scale=768:-2,setsar=1,fps=30,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98,format=yuv420p'
        graph=f'[0:v]{base},split=3[a][b][c];[a]trim=start={fade}:end={duration-fade},setpts=PTS-STARTPTS[mid];[b]trim=start={duration-fade}:end={duration},setpts=PTS-STARTPTS[tail];[c]trim=duration={fade},setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration={fade}:offset=0[blend];[mid][blend]concat=n=2:v=1:a=0[v]'
        run('ffmpeg','-y','-i',args.video,'-f','f32le','-ar','48000','-ac','1','-i',loop,'-filter_complex',graph,'-map','[v]','-map','1:a','-t',middle+fade,'-c:v','libx264','-crf','24','-preset','slow','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart',clip)
        run('ffmpeg','-y','-i',clip,'-c','copy',out/'hero.mp4')
        run('ffmpeg','-y','-i',clip,'-c:v','libvpx-vp9','-b:v','0','-crf','36','-c:a','libopus','-b:a','80k',out/'hero.webm')
        source=args.photo or args.video
        run('ffmpeg','-y','-i',source,'-frames:v','1','-vf','scale=480:600:force_original_aspect_ratio=increase,crop=480:600',root/'portrait-bust.webp')
        run('ffmpeg','-y','-i',source,'-frames:v','1','-vf','scale=1200:630:force_original_aspect_ratio=decrease,pad=1200:630:(ow-iw)/2:(oh-ih)/2:white',root/'og.jpg')

if __name__ == '__main__': main()
