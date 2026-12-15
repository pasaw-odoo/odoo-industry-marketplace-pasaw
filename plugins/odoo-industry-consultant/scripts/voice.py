import sys
import json
import os
import numpy as np
from kokoro import KPipeline
import soundfile as sf

mode = sys.argv[1]
steps_file = sys.argv[2]

flow = json.load(open(steps_file))
folder = os.path.dirname(steps_file)
rate = 24000

if mode == 'prepare':
    pipeline = KPipeline(lang_code='a')
    last_caption = ''

    for step in flow['steps']:
        if step['caption'] != last_caption:
            parts = []
            for text, pronunciation, audio in pipeline(step['caption'], voice='af_heart'):
                parts.append(audio.numpy())
            clip = np.concatenate(parts)
            print('step', step['step'], 'clip seconds:', len(clip) / rate)
            sf.write(folder + '/clip_' + str(step['step']) + '.wav', clip, rate)
            step['hold'] = max(int(len(clip) / rate * 1000) + 500, 1800)
        last_caption = step['caption']

    json.dump(flow, open(steps_file, 'w'), indent=2)

if mode == 'merge':
    voice = np.zeros(rate * 600)
    last_caption = ''

    for step in flow['steps']:
        if step['caption'] != last_caption:
            clip, r = sf.read(folder + '/clip_' + str(step['step']) + '.wav')
            begin = int(step['start'] / 1000 * rate)
            voice[begin : begin + len(clip)] = clip
        last_caption = step['caption']

    sf.write(folder + '/voice.wav', voice, rate)