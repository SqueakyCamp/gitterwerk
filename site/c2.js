(window.CH ??= []).push({ id: 2, title: "Kristalle: Strukturbestimmung mit Beugungsmethoden", short: "Beugung",
intro: "Atome sind zu klein für Licht. Aber wenn eine Welle an vielen Atomen gleichzeitig streut, verrät ihr Interferenzmuster den Bauplan. Wo Reflexe liegen, sagt das Gitter. Wie stark sie sind, sagt die Basis.",
sections: [
{ id: "2.1", t: "Interferenz und Mehrfachspalt", slides: "b:2-4", w: ["spalt"], k: "Kleine Abstände im Objekt erzeugen große Winkel im Beugungsbild und umgekehrt.", L: [
String.raw`Zwei Leute klatschen im selben Takt: An manchen Orten kommen die Schläge gleichzeitig an und verstärken sich, an anderen versetzt. Bei vielen Klatschenden in gleichmäßigem Abstand gibt es nur noch ganz wenige Richtungen, in denen es wirklich laut ist. Dort dafür *sehr* laut.`,
String.raw`Überlagern sich zwei Wellen, zählt ihr **Gangunterschied**: ganze Vielfache von $\lambda$ verstärken, halbzahlige löschen aus [[b:2]].

Für ein Gitter aus $N$ Spalten mit Abstand $d$ und Breite $b$ [[b:3-4]]:

$$d\,\sin\theta=n\lambda\quad\text{(Hauptmaxima)}$$

Drei Zusammenhänge, die später alle wiederkommen:

- **Abstand $d$** bestimmt die **Lage** der Maxima (→ Gitter)
- **Zahl $N$** bestimmt die **Schärfe** (→ Kristallgröße)
- **Form des Einzelspalts $b$** bestimmt die **Einhüllende**, also die Intensitäten (→ Atomformfaktor und Basis)

> **Reziprozität:** eng im Ortsraum = weit im Beugungsbild.`,
String.raw`Die Intensität ist ein Produkt:

$$I\propto\left(\frac{\sin\beta}{\beta}\right)^2\left(\frac{\sin N\alpha}{\sin\alpha}\right)^2,\quad \beta=\frac{\pi b\sin\theta}{\lambda},\;\alpha=\frac{\pi d\sin\theta}{\lambda}$$

Mathematisch: Das Objekt ist eine **Faltung** (Einzelspalt ⊗ Kamm), das Beugungsbild deshalb ein **Produkt** der Fouriertransformierten. Genau dasselbe gilt im Kristall: Struktur = Gitter ⊗ Basis, Intensität = (Gittersumme) · |Strukturfaktor|².

Die Maxima haben die Höhe $\propto N^2$ und die Breite $\propto1/N$, die gesamte Leistung wächst also mit $N$, wie es die Energieerhaltung verlangt. Umgekehrt kann man aus der Reflexbreite die Größe sehr kleiner Kristallite abschätzen.`],
z: [["1.4", "reziprokes Gitter"], ["7.2", "dieselbe Reziprozität beim Wellenpaket: δx·δk ≥ ½"]] },
{ id: "2.2", t: "Streuung am Atom: Fouriertransformation", slides: "b:6-9", k: "Das Fernfeld einer schwachen Streuung ist die Fouriertransformierte des Streuobjekts.", L: [
String.raw`Jeder Punkt des Objekts sendet eine kleine Welle aus. Weit weg überlagern sich alle. Das Ergebnis enthält die Information über das Objekt, aber „umsortiert“: nicht nach Orten, sondern nach **Abständen und Richtungen**. Diese Umsortierung ist die Fouriertransformation.`,
String.raw`Zwei Streupunkte im Abstand $\vec x$ haben die Phasendifferenz [[b:6]]

$$\Delta\varphi=(\vec k-\vec k_0)\cdot\vec x=\Delta\vec k\cdot\vec x$$

Alles hängt nur vom **Streuvektor** $\Delta\vec k$ ab. Bei elastischer Streuung ist $|\vec k|=|\vec k_0|=2\pi/\lambda$ und damit

$$\Delta k=\frac{4\pi}{\lambda}\sin\theta\qquad(2\theta=\text{gesamter Ablenkwinkel})$$

**1. Bornsche Näherung** [[b:8]]: Wird nur *einmal* und *schwach* gestreut, ist die Streuamplitude die Fouriertransformierte des Potentials:

$$f(\Delta\vec k)\propto\int V(\vec x)\,e^{-i\Delta\vec k\cdot\vec x}\,d^3x$$

**Atomformfaktor** [[b:9]]: $f$ für ein einzelnes Atom. Er fällt mit wachsendem Streuwinkel ab, weil das Atom eine Ausdehnung hat und sich Wellen von verschiedenen Stellen der Hülle teilweise auslöschen.`,
String.raw`Für Röntgenstrahlen ist das Streuobjekt die **Elektronendichte** $n(\vec x)$, daher gilt in Vorwärtsrichtung $f(0)=Z$. Elektronen spüren das elektrostatische **Potential** (Kern *und* Hülle), Neutronen den **Kern** (praktisch punktförmig, daher $f$ kaum winkelabhängig).

**Wann bricht die Born-Näherung?** Elektronen wechselwirken sehr stark. Schon in dünnen Proben werden sie mehrfach gestreut (dynamische Beugung), Intensitäten lassen sich dann nicht mehr einfach als $|S|^2$ lesen. Die *Lagen* der Reflexe bleiben aber richtig.

Mit $\lambda=h/p$ haben 100-keV-Elektronen nur $\lambda\approx3{,}7$ pm [[b:7]]. Der Ewald-Kreis ist dann fast eine Ebene, darum zeigt das Elektronenmikroskop auf einmal einen ganzen Schnitt durch das reziproke Gitter.

**Das Phasenproblem:** Gemessen wird $|f|^2$, die Phase geht verloren. Deshalb kann man nicht einfach zurücktransformieren.`],
z: [["2.5", "welche Sonde sieht was?"], ["4.1", "Elektron als Materiewelle"]] },
{ id: "2.3", t: "Laue- und Bragg-Bedingung", slides: "b:10-13", w: ["bragg", "ewald"], k: "Laue (Δk = G) und Bragg (2d sin θ = nλ) sind zwei Formulierungen derselben Bedingung.", L: [
String.raw`Der Kristall ist sehr wählerisch: Er reflektiert nur, wenn die Wellen von **allen** Ebenen im Gleichschritt herauskommen. Der Umweg zwischen zwei Nachbarebenen muss genau eine (oder zwei, drei …) Wellenlängen lang sein. Schon ein wenig daneben, und bei tausend Ebenen findet jede Welle einen Partner, der sie auslöscht.`,
String.raw`**Laue** [[b:10-11]]: Damit alle Gitterpunkte $\vec R$ konstruktiv beitragen, muss $\Delta\vec k\cdot\vec R=2\pi\cdot$ganzzahlig für alle $\vec R$ gelten. Das ist die Definition des reziproken Gitters:

$$\boxed{\Delta\vec k=\vec k-\vec k_0=\vec G}$$

**Bragg** [[b:12]]: Spiegelung an Netzebenen, Gangunterschied zweimal $d\sin\theta$:

$$\boxed{2d_{hkl}\sin\theta=n\lambda}$$

**Zusammenhang:** Setze $|\vec G|=2\pi n/d$ und $\Delta k=\frac{4\pi}\lambda\sin\theta$ gleich, und Bragg steht da. $\vec G$ ist die Normale der „spiegelnden“ Ebene.

**Grenze:** Wegen $\sin\theta\le1$ braucht es $\lambda\le2d$. Mit sichtbarem Licht ($\lambda\approx500$ nm) gibt es an Atomebenen daher keine Beugung.

!> Die **Ewald-Konstruktion** [[b:13]] ist laut Folien Zusatzstoff. Sie ist aber die schnellste Art, die Laue-Bedingung zu *sehen*: Reflex dort, wo ein reziproker Gitterpunkt auf der Kugel mit Radius $2\pi/\lambda$ liegt.`,
String.raw`**Laue → Bragg im Detail:** Aus $\vec k=\vec k_0+\vec G$ und $|\vec k|=|\vec k_0|$ folgt $2\vec k_0\cdot\vec G+G^2=0$, gleichwertig (mit $-\vec G$ statt $\vec G$):

$$\vec k_0\cdot\frac{\vec G}{2}=\left(\frac G2\right)^2$$

Das ist die Gleichung der **Mittelebene** zwischen $0$ und $\vec G$. Alle Wellenvektoren auf dieser Ebene erfüllen die Bragg-Bedingung. In Kapitel 6 heißen genau diese Ebenen **Grenzen der Brillouinzone**, und für Leitungselektronen passiert dort dasselbe wie für Röntgenstrahlen: Sie werden Bragg-reflektiert, es entsteht eine Bandlücke.

**Beugungsverfahren:** Für einen festen Kristall und ein festes $\lambda$ trifft die Ewaldkugel meist gar keinen Punkt. Man muss also etwas variieren: den Kristall drehen (Drehkristall), alle Orientierungen gleichzeitig anbieten (Pulver, **Debye-Scherrer**) oder viele Wellenlängen einstrahlen (**Laue-Verfahren**) [[b:25]].`],
z: [["1.4", "reziprokes Gitter"], ["6.3", "Bragg-Reflexion von Elektronen macht Bandlücken"], ["6.5", "Zonengrenzen sind Bragg-Ebenen"]] },
{ id: "2.4", t: "Strukturfaktor und Auslöschungen", slides: "b:14-15", w: ["strukturfaktor"], k: "Lage der Reflexe → Gitter. Intensität der Reflexe → Basis.", L: [
String.raw`Das Gitter legt fest, wo überhaupt Reflexe auftauchen *dürfen*. Ob einer wirklich hell ist, entscheiden die Atome innerhalb der Zelle: Sie können zusammenarbeiten oder sich gegenseitig auslöschen. Wie ein Chor, bei dem der Dirigent (Gitter) den Einsatz gibt und die Stimmen (Basis) den Klang.`,
String.raw`$$S_{hkl}=\sum_{j\,\in\,\text{Basis}} f_j\;e^{-2\pi i\,(hx_j+ky_j+lz_j)},\qquad I_{hkl}\propto|S_{hkl}|^2$$

$f_j$ ist der Atomformfaktor, $(x_j,y_j,z_j)$ die Lage in der Zelle [[b:14]].

**Beispiel bcc** [[b:15]]: Atome bei $(0,0,0)$ und $(\tfrac12,\tfrac12,\tfrac12)$:

$$S=f\left(1+e^{-i\pi(h+k+l)}\right)=\begin{cases}2f & h+k+l\text{ gerade}\\0 & h+k+l\text{ ungerade}\end{cases}$$

**Anschaulich für (100):** Die Raummitten-Atome liegen genau auf halbem Weg zwischen den Würfelebenen. Haben Wellen von Nachbar-Würfelebenen den Gangunterschied $\lambda$, haben die von der Zwischenebene $\lambda/2$: Auslöschung.

**fcc:** nur Reflexe mit $h,k,l$ *alle gerade* oder *alle ungerade*.

**CsCl:** wie bcc, aber $f_{Cs}\neq f_{Cl}$: Es bleibt $f_{Cs}-f_{Cl}$ übrig, die Reflexe sind schwach statt verboten.`,
String.raw`Die Auslöschungen durch Zentrierung sind ein Effekt der *Beschreibung*: Wählt man bei bcc die primitive Zelle, gibt es gar keine „verbotenen“ Reflexe. In der konventionellen Zelle zählt man zu viele reziproke Punkte auf, der Strukturfaktor streicht die überzähligen. Was übrig bleibt, ist das reziproke Gitter von bcc: ein **fcc-Gitter**.

**Echte Auslöschungen** kommen von der Basis (Diamant: 200, 222) oder von Schraubenachsen und Gleitspiegelebenen. Letztere helfen, die Raumgruppe zu bestimmen.

Spannender Sonderfall **KCl**: K⁺ und Cl⁻ haben gleich viele Elektronen (18). Für Röntgenstrahlen gilt $f_K\approx f_{Cl}$, die ungeraden Reflexe verschwinden fast, und das fcc-Gitter sieht aus wie sc mit halbem Gitterparameter. Neutronen sehen den Unterschied sofort.`],
z: [["1.2", "Gitter und Basis"], ["1.5", "CsCl ist nicht bcc"], ["6.3", "auch Potentialkomponenten V_G können verschwinden"]] },
{ id: "2.5", t: "Röntgen, Elektronen, Neutronen: welche Sonde wofür?", slides: "b:16-18", k: "Die Wellenlänge muss zu Atomabständen passen. Die Wechselwirkung entscheidet, was man sieht.", L: [
String.raw`Drei Taschenlampen: **Röntgenlicht** sieht Elektronenhüllen. **Elektronen** sehen elektrische Felder sehr genau, kommen aber kaum durch. **Neutronen** gehen fast durch alles hindurch, sehen Atomkerne und als einzige bequem auch Magnetismus.`,
String.raw`Alle drei können $\lambda\approx1$ Å oder kleiner haben, wechselwirken aber verschieden [[b:17]]:

- **Röntgen** → Elektronendichte. Mittlere Eindringtiefe (µm bis mm), schwere Atome dominieren, leichte (H) kaum sichtbar. Arbeitspferd der Strukturbestimmung.
- **Elektronen** → elektrostatisches Potential. Sehr starke Wechselwirkung, daher nur dünne Proben (etwa 100 nm) oder Oberflächen. Dafür winzige Bereiche fokussierbar.
- **Neutronen** → Atomkerne und magnetische Momente. Sehr schwache Wechselwirkung: große Proben, großes Eindringvermögen. Leichte Elemente, Isotope und **magnetische Ordnung** sichtbar.

**Energie zur Wellenlänge 1 Å:** Photonen $\approx12{,}4$ keV, Elektronen $\approx150$ eV, Neutronen $\approx82$ meV.

!> Auf [[b:17]] steht für kalte Neutronen „0,1–1 Å“. Zu den dort genannten Energien 0,1–40 meV gehören aber etwa **1,4–29 Å** ($\lambda\approx9{,}05\,\text{Å}/\sqrt{E/\text{meV}}$). Je langsamer das Neutron, desto länger die Welle.`,
String.raw`**Warum so verschiedene Energien bei gleichem $\lambda$?** Für alle gilt $p=h/\lambda$. Photonen: $E=pc$. Massive Teilchen: $E=p^2/2m$. Das Neutron ist rund 1840-mal schwerer als das Elektron und braucht für denselben Impuls entsprechend weniger Energie.

Diese 82 meV liegen in der Größenordnung der **Gitterschwingungen**. Neutronen können daher beim Streuen merklich Energie an Phononen abgeben oder aufnehmen, und man kann damit deren Dispersion messen. Für ein 12-keV-Photon ist dieselbe Energieänderung winzig.

**Komplementarität in der Praxis:** Die Lage von Wasserstoff (z. B. in KH₂PO₄) bestimmt man mit Neutronen, die Verteilung der Bindungselektronen mit Röntgenstrahlen, einzelne Defekte und Nanokristalle mit Elektronen.`],
z: [["4.8", "Wasserstoffbrücken in KH₂PO₄"], ["7.7", "Bandstruktur misst man mit Photoelektronen"]] }],
summary: ["Beugungsbild ↔ Struktur: Fouriertransformation, kleine Abstände ↔ große Winkel.", "Laue $\\Delta\\vec k=\\vec G$ ist gleichwertig zu Bragg $2d\\sin\\theta=n\\lambda$. Voraussetzung: $\\lambda\\le2d$.", "Reflexlagen verraten das Gitter, Intensitäten über $|S_{hkl}|^2$ die Basis.", "bcc: $h+k+l$ gerade; fcc: alle gerade oder alle ungerade.", "Röntgen sehen Elektronen, Elektronen das Potential, Neutronen Kerne und Magnetismus."],
oral: [
{ q: "Wie bestimmt man die Struktur eines Kristalls experimentell?", f: ["Warum nicht mit sichtbarem Licht?", "Welche Information geht bei der Messung verloren?"], p: ["Wellenlänge im Bereich der Atomabstände", "Interferenz, Laue- oder Bragg-Bedingung", "Lagen → Gitter, Intensitäten → Basis", "Wahl der Sonde begründen"] },
{ q: "Zeigen Sie, dass Laue- und Bragg-Bedingung dasselbe aussagen.", f: ["Welche Rolle spielt die Netzebene in der Laue-Formulierung?", "Wo begegnet uns die Bedingung bei Elektronen im Kristall?"], p: ["Δk = G mit elastischer Streuung", "Δk = (4π/λ) sin θ", "|G| = 2πn/d einsetzen", "G ist Normale der Netzebene; Zonengrenze"] },
{ q: "Was sagt der Strukturfaktor aus?", f: ["Warum fehlt bei bcc der (100)-Reflex?", "Was ändert sich bei CsCl?"], p: ["Summe über die Basisatome mit Phasen", "I ∝ |S|²", "bcc-Auslöschung mit Zwischenebene erklärt", "verschiedene Formfaktoren → schwach statt null"] },
{ q: "Vergleichen Sie Röntgen-, Elektronen- und Neutronenbeugung.", f: ["Womit würden Sie Wasserstoffatome lokalisieren?", "Warum braucht man für Elektronen dünne Proben?"], p: ["Streuobjekt je Sonde", "Stärke der Wechselwirkung und Eindringtiefe", "je eine typische Anwendung", "Energie zu λ ≈ 1 Å unterschiedlich"] }],
mc: [
{ q: "Ein Kristall wird erwärmt und dehnt sich aus. Wohin wandern die Bragg-Reflexe?", o: ["Zu kleineren Winkeln, weil d größer wird", "Zu größeren Winkeln, weil d größer wird", "Gar nicht, nur ihre Intensität ändert sich"], c: 0, e: "sin θ = nλ/2d: Größeres d bedeutet kleineres θ (Reziprozität)." },
{ q: "Was bestimmt hauptsächlich die Lage der Reflexe?", o: ["Die Art der Atome in der Basis", "Das Gitter mit Form und Größe der Zelle", "Die Zahl der Elektronen pro Atom"], c: 1, e: "Die Laue-Bedingung enthält nur G, also das Gitter. Atomsorten und Basis stecken in den Intensitäten." },
{ q: "Warum fehlt bei bcc-Eisen der (100)-Reflex?", o: ["Weil der Abstand der (100)-Ebenen größer als λ ist", "Weil Eisen für Röntgenstrahlen zu wenige Elektronen hat", "Weil die Raummitten-Atome genau gegenphasig streuen"], c: 2, e: "Die Zwischenebene auf halber Höhe streut mit Gangunterschied λ/2: S = f(1 + e^{−iπ}) = 0." },
{ q: "Mit λ = 5 Å soll an Ebenen mit d = 2 Å gebeugt werden. Was geschieht?", o: ["Kein Reflex, weil λ größer als 2d ist", "Ein Reflex bei sehr kleinem Winkel θ", "Ein Reflex nur in der zweiten Ordnung"], c: 0, e: "sin θ = λ/2d = 1,25 ist unmöglich." },
{ q: "Welche Sonde eignet sich am besten, um magnetische Ordnung zu bestimmen?", o: ["Röntgenstrahlen, weil sie an der Hülle streuen", "Neutronen, weil sie ein magnetisches Moment haben", "Elektronen, weil sie eine elektrische Ladung haben"], c: 1, e: "Das magnetische Moment des Neutrons wechselwirkt mit den Momenten im Kristall, etwa gleich stark wie mit den Kernen." }] });
