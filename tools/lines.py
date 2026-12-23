"""Visible spectral lines of the neutral atoms whose lists were rebuilt or completed by hand (QDATA.S in quantum-data.js).

The first lists came from the NIST Atomic Spectra Database, which puts intensities of different experiments side by side.
For the alkali metals this brought lines of unusual states to the front and left out the lines everyone knows.
Values here: NIST Handbook of Basic Atomic Spectroscopic Data (air wavelengths in angstrom : relative intensity),
https://physics.nist.gov/PhysRefData/Handbook/, tables "Strong Lines" and "Persistent Lines", read in December 2026.
Brightness in the drawing: 1 + log10(I / Imax) / 3, at least 0.12, as in the first lists. Range 380 to 780 nm.
Run: python3 tools/lines.py
"""
import json, math, pathlib, re

FULL = {  # the whole list is replaced
 'Li': '4132.62:2 4602.83:15 4602.90:30 4971.67:5 4971.75:10 6103.54:300 6103.65:400 6707.78:500 6707.93:1000',
 'Na': '4324.62:1 4390.03:1 4393.34:1 4494.18:1 4497.66:1 4664.81:2 4668.56:2 4978.54:2 4982.81:5 5148.84:1 5153.40:1 '
       '5682.63:4 5688.19:1 5688.21:7 5889.95:1000 5895.92:500 6154.23:2 6160.75:3',
 'K': '4044.14:700 4047.21:700 4641.88:400 4642.37:400 4740.91:150 4744.35:250 4753.93:200 4757.39:300 4786.49:200 4791.05:300 '
      '4799.75:250 4804.35:300 4849.86:300 4856.09:300 4863.48:300 4869.76:400 4942.02:300 4950.82:400 4956.15:400 4965.03:400 '
      '5084.23:400 5097.17:400 5099.20:400 5112.25:500 5323.28:500 5339.69:500 5342.97:500 5359.57:600 5782.38:600 5801.75:700 '
      '5812.15:600 5831.89:700 6911.08:800 6936.28:500 6938.77:800 6964.18:300 6964.67:500 7664.90:1000 7698.96:1000',
 'Rb': '4201.80:11 4215.53:6 5431.53:1 5724.12:1 6070.76:1 6206.31:1 6298.33:1 7280.00:1 7408.17:2 7618.93:2 7757.65:3 7759.44:1 7800.27:1000',
 'Cs': '3876.15:30 3888.61:10 4555.28:15 4593.17:8 5465.94:1 5502.88:1 5635.21:2 5664.02:3 5838.83:1 5845.14:5 6010.49:10 6034.09:1 '
       '6213.10:15 6217.60:3 6354.55:5 6586.51:8 6628.66:2 6723.28:50 6824.65:3 6870.45:5 6973.30:80 6983.49:15 7228.53:13 7279.90:2 7279.96:20 7608.90:40',
 'Pb': '4057.81:1000 4062.14:15 4168.03:4 5005.42:3 5201.44:1 5895.62:6 6001.86:5 7228.97:4',
 'Ga': '4032.98:500 4172.04:1000 6396.56:100 6413.45:70',
}
ADD = {  # missing main lines: (Imax, step down of the older brightness so that a line found in both keeps its Handbook value, lines)
 'Cr': (1000, 0.06, '4254.33:1000 4274.81:800 4289.73:500 5204.51:250 5206.02:400 5208.42:600'),
 'Fe': (500, 0.03, '3820.43:500 3859.91:500 3886.28:300 4045.81:300 4383.54:200'),
 'Ca': (1000, 0, '4425.44:500 4434.96:500 4454.78:600 4455.89:600 6572.78:500'),
 'O': (300, 0.1, '7771.94:300 7774.17:250 7775.39:250'),
 'Ti': (1000, 0.1, '3948.67:600 3956.33:600 3958.20:700 3981.76:600 3989.76:700 3998.64:1000 4305.91:800 4981.73:700 4991.07:600 5007.21:400 5014.19:400'),
 'V': (1000, 0, '3855.85:250 3902.26:200 4111.78:700 4115.18:400 4128.06:250 4131.99:250 4379.23:1000 4384.71:600 4389.98:400 4395.22:300 4408.20:300 4408.50:400 6090.21:110'),
 'F': (500, 0, '7552.24:50 7573.38:50 7607.17:70 7754.70:200'),
 'Cl': (60, 0.06, '7256.62:40 7414.11:25 7547.07:60 7672.42:12 7717.58:40 7744.97:50 7769.16:11'),
 # noble gases: only the red end from 750 to 780 nm was missing (NIST ASD values)
 'Ne': (100000, 0, '7535.8:28000 7544.0:13000'),
 'Ar': (25000, 0.13, '7503.9:20000 7514.6:15000 7635.1:25000 7723.8:15000 7724.2:10000'),
 'Kr': (3000, 0, '7587.4:1000 7601.5:2000 7685.2:400 7694.5:500'),
 'Xe': (600, 0, '7584.7:200 7642.0:500'),
}


def bright(i, top):
    return round(max(0.12, 1 + math.log10(i / top) / 3), 2)


def parse(t):
    return [(round(float(w) / 10, 2), float(i)) for w, i in (x.split(':') for x in t.split())]


def tidy(L, most=24):
    out = []
    for w, a in sorted(L, key=lambda x: (-x[1], x[0])):
        if all(abs(w - v) > 0.03 for v, _ in out):
            out.append([w, a])
    return out[:most]


def main():
    path = pathlib.Path(__file__).resolve().parent.parent / 'quantum-data.js'
    s = path.read_text(encoding='utf-8')
    j = s.index('=', s.index('window.QDATA')) + 1
    D, end = json.JSONDecoder().raw_decode(s[j:])
    S = D['S']
    for e, t in FULL.items():
        L = parse(t); top = max(i for _, i in L)
        S[e] = tidy([(w, bright(i, top)) for w, i in L])
    for e, (top, down, t) in ADD.items():
        new = [(w, bright(i, top)) for w, i in parse(t)]
        if all(any(abs(w - v) < 0.02 for v, _ in S[e]) for w, _ in new):
            continue  # already added in an earlier run
        S[e] = tidy(new + [(w, round(max(0.12, a - down), 2)) for w, a in S[e] if all(abs(w - v) > 0.12 for v, _ in new)], 30)
    for e in S:
        S[e] = [x for x in S[e] if x[0] >= 380]  # the drawn band starts at 380 nm
    path.write_text(s[:j] + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + s[j + end:], encoding='utf-8')
    for e in [*FULL, *ADD]:
        print(e, len(S[e]), S[e][:6])


if __name__ == '__main__':
    main()
