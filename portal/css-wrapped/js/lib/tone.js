/** Builds a short, quiet WAV in memory, so the media demo needs no asset file. */
export function createToneUrl(seconds = 8) {
    const rate = 8000;
    const samples = rate * seconds;
    const view = new DataView(new ArrayBuffer(44 + samples));
    const text = (offset, value) => {
        for (let i = 0; i < value.length; i += 1)
            view.setUint8(offset + i, value.charCodeAt(i));
    };
    text(0, 'RIFF');
    view.setUint32(4, 36 + samples, true);
    text(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    text(36, 'data');
    view.setUint32(40, samples, true);
    const notes = [262, 330, 392, 523];
    for (let i = 0; i < samples; i += 1) {
        const t = i / rate;
        const freq = notes[Math.floor(t * 2) % notes.length] ?? 262;
        const fade = 1 - ((t * 2) % 1);
        view.setUint8(44 + i, 128 + Math.round(14 * fade * Math.sin(2 * Math.PI * freq * t)));
    }
    return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }));
}
