import {continueRender, delayRender, staticFile} from 'remotion';

// Eigene Marke (Platzhalter bis Name feststeht): Nachtviolett + Gold, Rot/Grün für falsch/richtig
export const C = {
  bg1: '#0d0a1f', bg2: '#1c1240', gold: '#f5c451', red: '#ff3b5c', green: '#2ee59d',
  white: '#f4f1ff', grey: 'rgba(244,241,255,0.45)', glass: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.16)',
};
export const Fonts: React.FC = () => (
  <style>{`
    @font-face {font-family: 'Inter'; src: url('${staticFile('Inter.ttf')}'); font-weight: 100 900;}
    @font-face {font-family: 'Space Grotesk'; src: url('${staticFile('SpaceGrotesk.ttf')}'); font-weight: 300 700;}
    @font-face {font-family: 'JetBrains Mono'; src: url('${staticFile('JetBrainsMono.ttf')}'); font-weight: 100 800;}
  `}</style>
);

// Schriften laden, bevor irgendein Frame aufgenommen wird
if (typeof window !== 'undefined' && !(window as any).__kiFonts) {
  (window as any).__kiFonts = true;
  const h = delayRender('Schriften laden');
  const list: [string, string, string][] = [
    ['Inter', 'Inter.ttf', '100 900'], ['Space Grotesk', 'SpaceGrotesk.ttf', '300 700'], ['JetBrains Mono', 'JetBrainsMono.ttf', '100 800'],
  ];
  Promise.all(list.map(([fam, file, weight]) => new FontFace(fam, `url('${staticFile(file)}')`, {weight}).load()
    .then((f) => (document as any).fonts.add(f)))).then(() => continueRender(h)).catch(() => continueRender(h));
}
