# Kiinteät leikkaukset muuttuvasta Schibsted Groteskista: muuten Chromium upottaa fontin PDF:ään Type3-piirto-ohjeina.
# Aja: python fontit/tee_leikkaukset.py  (fonttools, brotli). Lisenssi SIL OFL.
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
H=os.path.dirname(os.path.abspath(__file__))
L='C:/Users/pesol/OpenBot/Shared/etusivu-ulkoasu-20261217/fontit/SchibstedGrotesk-%s.woff2'
for s in ('latin','latin-ext'):
    for w in (450,600,700,780):
        f=instancer.instantiateVariableFont(TTFont(L%s),{'wght':w}); f.flavor='woff2'
        ps=f'SchibstedGrotesk-{s}-{w}'
        for r in f['name'].names:
            if r.nameID in (4,6): r.string=ps
        f.save(os.path.join(H,f'{ps}.woff2')); print(ps)
