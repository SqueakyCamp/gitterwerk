(window.CH ??= []).push({ id: 1, title: "Kristalle: Struktur, Symmetrie und Defekte", short: "Struktur & Defekte",
intro: "Ein Kristall ist Ordnung mit System: Ein Gitter gibt den Takt vor, eine Basis füllt ihn mit Atomen. Symmetrie begrenzt, was möglich ist, und die Fehler im Muster bestimmen viele technische Eigenschaften.",
sections: [
{ id: "1.1", t: "Kristallin, amorph, quasikristallin", slides: "a:3-7", k: "Kristall = Fernordnung durch Translation. Amorph = nur Nahordnung. Quasikristall = geordnet, aber nicht periodisch.", L: [
String.raw`Stell dir einen Fliesenboden vor. Beim **Kristall** wiederholt sich dieselbe Fliese endlos: Kennst du ein Stück, kennst du alles. Beim **amorphen** Festkörper (Glas) sieht die nächste Umgebung jedes Atoms ähnlich aus, aber nach ein paar Atomen weißt du nicht mehr, wo das nächste sitzt. Der **Quasikristall** ist ein Muster mit strengen Regeln, das sich trotzdem nie exakt wiederholt.`,
String.raw`Festkörper unterscheiden sich in der Reichweite ihrer Ordnung:

- **Kristallin:** Nah- *und* Fernordnung, translationsperiodisch. Beugung liefert scharfe Reflexe.
- **Amorph:** nur Nahordnung. Die Abstände zu den nächsten Nachbarn sind ungefähr festgelegt, weiter außen verschmiert alles.
- **Quasikristallin:** Fernordnung ohne Translationsperiode. Scharfe Reflexe, aber „verbotene“ Symmetrien (z. B. fünfzählig) [[a:7]].

Sichtbar macht das die **radiale Verteilungsfunktion**: die Wahrscheinlichkeit, im Abstand $r$ von einem Atom ein weiteres zu finden. Beim Kristall sind das scharfe Peaks bis zu großen Abständen, beim Glas wenige breite Buckel.

> Quarz und Quarzglas haben dieselbe Chemie (SiO₂), aber verschiedene Ordnung. Die äußere Form des Quarzkristalls verrät die innere Symmetrie [[a:6]].`,
String.raw`Warum ist die Fernordnung für die ganze Vorlesung so wichtig? Weil fast alle späteren Werkzeuge aus der **Translationssymmetrie** folgen: das reziproke Gitter, die Laue-Bedingung, das Bloch-Theorem und die Bandstruktur.

Amorphe Stoffe sind thermodynamisch metastabil: Die Schmelze wurde schneller abgekühlt, als sich die Atome ordnen konnten. Hier zeigt sich schon das Wechselspiel von Energie und Kinetik, das in der Kristallzüchtung wiederkommt.

Fernordnung heißt *nicht* zwingend Periodizität. Entscheidend für scharfe Beugungsreflexe ist, dass Phasenbeziehungen über große Abstände erhalten bleiben. Das erfüllen auch Quasikristalle.`],
z: [["2.3", "scharfe Reflexe brauchen Fernordnung"], ["3.3", "Kristall oder Glas ist auch eine Frage der Keimbildung"]] },
{ id: "1.2", t: "Gitter + Basis = Kristallstruktur", slides: "a:8-16", k: "Das Gitter ist reine Mathematik (Punkte), erst die Basis bringt Atome hinein.", L: [
String.raw`Denk an ein Tapetenmuster. Das **Gitter** sagt, *wo* das Motiv sitzt, die **Basis** sagt, *was* das Motiv ist. Gitterpunkte sind keine Atome. Sie sind nur Stellen, von denen aus der Kristall genau gleich aussieht.`,
String.raw`**Kristallstruktur = Gitter ⊗ Basis** [[a:8-9]]. Alle Gitterpunkte erreicht man über

$$\vec R = n_1\vec a_1+n_2\vec a_2+n_3\vec a_3,\qquad n_i\in\mathbb Z$$

- **Primitive Einheitszelle:** enthält genau *einen* Gitterpunkt und füllt durch Translation den Raum lückenlos.
- **Konventionelle Zelle:** darf größer sein, zeigt dafür die Symmetrie besser (z. B. der fcc-Würfel mit 4 Gitterpunkten).
- **Wigner-Seitz-Zelle:** alle Punkte, die einem Gitterpunkt näher sind als jedem anderen. Sie ist primitiv *und* zeigt die volle Symmetrie [[a:14]].

**Paradebeispiel Graphen** [[a:11-12]]: Die Bienenwabe selbst ist *kein* Gitter, denn benachbarte Atome sehen ihre Umgebung um 180° verdreht. Es ist ein hexagonales Gitter mit $a=246\,\text{pm}$ und **zwei** Atomen in der Basis: $(0,0)$ und $(\tfrac13,\tfrac13)$.

In 2D gibt es 4 Kristallsysteme und **5 Bravaisgitter** [[a:15-16]]: schiefwinklig, rechtwinklig primitiv, rechtwinklig zentriert, quadratisch, hexagonal.

!> Auf Folie [[a:12]] steht „246 nm“. Gemeint sind 246 **pm** (Atomabstände liegen im Å-Bereich).`,
String.raw`Die Wahl der primitiven Vektoren ist nicht eindeutig, das *Volumen* der primitiven Zelle $V=\vec a_1\cdot(\vec a_2\times\vec a_3)$ dagegen schon. Darum lassen sich alle Zellen vergleichen, indem man Gitterpunkte zählt: Ecken zählen im Würfel zu $\tfrac18$, Flächenmitten zu $\tfrac12$, die Raummitte ganz.

Rechtwinklig *zentriert* gilt in 2D als eigenes Bravaisgitter, obwohl man eine primitive Raute wählen könnte: Die Symmetrie des rechtwinkligen Systems wäre an der Raute nicht mehr ablesbar. „Quadratisch zentriert“ gibt es nicht, weil man damit nur ein kleineres, um 45° gedrehtes quadratisches Gitter beschreibt.

Ein Ausblick: Die **Brillouinzone** aus Kapitel 6 ist nichts anderes als die Wigner-Seitz-Zelle des *reziproken* Gitters. Und die zwei Atome der Graphen-Basis sind der Grund, warum im Beugungsbild manche Reflexe schwächer sind.`],
z: [["2.4", "die Basis steckt im Strukturfaktor"], ["6.5", "1. BZ = Wigner-Seitz-Zelle des reziproken Gitters"]] },
{ id: "1.3", t: "Symmetrie und ihre Grenzen", slides: "a:17-27", w: ["rotation"], k: "Mit Translation verträglich sind nur Drehachsen der Zähligkeit 1, 2, 3, 4 und 6.", L: [
String.raw`Symmetrie heißt: Du machst etwas mit dem Kristall (drehen, spiegeln, verschieben), und danach sieht er **genau gleich** aus. Ein Badezimmer kannst du mit Dreiecken, Quadraten oder Sechsecken lückenlos fliesen, mit regelmäßigen Fünfecken nicht. Aus demselben Grund gibt es keine fünfzähligen Kristalle.`,
String.raw`**Beweis der erlaubten Drehachsen** [[a:17]]: Dreht man einen Gittervektor $\vec t$ um $+\varphi$ und $-\varphi$, muss die Summe beider Ergebnisse wieder ein Gittervektor in Richtung $\vec t$ sein:

$$2\cos\varphi\;\vec t = m\,\vec t,\quad m\in\mathbb Z\;\Rightarrow\;\cos\varphi\in\{0,\pm\tfrac12,\pm1\}$$

Es bleiben $n=1,2,3,4,6$.

**Hierarchie der Symmetrie:**

- **Punktgruppen** (mindestens ein Punkt bleibt fest: Drehung, Spiegelung, Inversion): 10 in 2D, **32 Kristallklassen** in 3D [[a:20]]
- **Bravaisgitter:** 14 in 3D, verteilt auf **7 Kristallsysteme** [[a:25]]
- **Raumgruppen** (dazu Translationen, Schraubenachsen, Gleitspiegelebenen): 17 in 2D, **230** in 3D [[a:22-26]]

**Warum Physiker das interessiert:** Symmetrie verbietet Eigenschaften. **Piezoelektrizität** gibt es nur in Kristallen *ohne* Inversionszentrum [[a:19]]: Ein Druck ist inversionssymmetrisch, eine Polarisation nicht. Hat auch der Kristall Inversionssymmetrie, muss $\vec P=0$ sein.`,
String.raw`Die Symmetrieoperationen bilden eine **Gruppe** [[a:21]]: Hintereinanderausführen bleibt in der Menge, es gilt das Assoziativgesetz, es gibt ein neutrales Element (nichts tun) und zu jeder Operation eine inverse.

**Schraubenachse** $n_m$: Drehung um $360°/n$ plus Verschiebung um $m/n$ der Gitterperiode entlang der Achse. **Gleitspiegelebene:** Spiegelung plus Verschiebung um einen halben Gittervektor. Einzeln sind Drehung oder Verschiebung dabei keine Symmetrien, nur die Kombination.

Das Beugungsbild fügt (fast immer) ein Inversionszentrum hinzu, weil $|S(\vec G)|^2=|S(-\vec G)|^2$. Darum kann Beugung allein nur **11 Laue-Klassen** unterscheiden statt 32 Kristallklassen [[a:26]].

Quasikristalle zeigen fünf- oder zehnzählige Beugungsbilder. Das widerspricht dem Beweis nicht: Er setzt Translationssymmetrie voraus, und genau die fehlt ihnen.`],
z: [["2.4", "Schraubenachsen verraten sich durch Auslöschungen"], ["1.1", "Quasikristalle umgehen das Verbot"]] },
{ id: "1.4", t: "Netzebenen, Miller-Indizes und das reziproke Gitter", slides: "a:28-37", w: ["gitter"], k: "Jeder reziproke Gittervektor steht für eine Ebenenschar: Richtung = Normale, Länge = 1/Abstand.", L: [
String.raw`Schau aus dem Zug auf einen Weingarten: Je nach Blickwinkel ordnen sich dieselben Stöcke zu verschiedenen Reihen. Genauso kann man die Atome eines Kristalls auf viele Arten in parallele Ebenen zerlegen. Das **reziproke Gitter** ist das Adressbuch dieser Ebenen: *ein Punkt pro Schar*. Dicht beieinanderliegende Ebenen bekommen einen weit entfernten Punkt.`,
String.raw`**Miller-Indizes $(hkl)$** [[a:30]]: Achsenabschnitte der Ebene bestimmen, Kehrwerte nehmen, auf teilerfremde ganze Zahlen bringen. „Parallel zur Achse“ heißt Abschnitt $\infty$, also Index 0. Richtungen schreibt man $[uvw]$ [[a:28]].

**Reziprokes Gitter** [[a:31]]:

$$\vec a_i\cdot\vec a_j^{\,*}=\delta_{ij},\qquad V^*=\frac1V$$

Mit $\vec r^{\,*}=h\vec a^*+k\vec b^*+l\vec c^*$ gilt [[a:32]]:

1. $\vec r^{\,*}$ steht **senkrecht** auf den Ebenen $(hkl)$.
2. $|\vec r^{\,*}|=\dfrac{1}{d_{hkl}}$: Großer Ebenenabstand bedeutet kleiner reziproker Vektor.

Für kubische Kristalle: $d_{hkl}=\dfrac{a}{\sqrt{h^2+k^2+l^2}}$.

> **Ein Beugungsbild ist (im Wesentlichen) ein Bild des reziproken Gitters.** Das macht die abstrakte Konstruktion messbar [[a:33-37]].

!> In Kapitel 1 (Kristallografie) wird *ohne* $2\pi$ definiert, ab [[b:11]] und in der Festkörperphysik *mit*: $\vec a_i\cdot\vec a_j^{\,*}=2\pi\delta_{ij}$, also $|\vec G|=2\pi/d$. Sag in der Prüfung dazu, welche Konvention du verwendest.`,
String.raw`**Warum steht $\vec r^{\,*}$ senkrecht auf $(hkl)$?** Die Ebene schneidet die Achsen bei $\vec a/h$, $\vec b/k$, $\vec c/l$. Zwei Vektoren in der Ebene sind $\vec a/h-\vec b/k$ und $\vec b/k-\vec c/l$. Skalarprodukt mit $\vec r^{\,*}$:

$$\left(\tfrac{\vec a}{h}-\tfrac{\vec b}{k}\right)\cdot\vec r^{\,*}=1-1=0$$

**Warum $1/d$?** Der Abstand der Ebene vom Ursprung ist die Projektion von $\vec a/h$ auf die Normale: $d=\frac{\vec a}{h}\cdot\frac{\vec r^{\,*}}{|\vec r^{\,*}|}=\frac1{|\vec r^{\,*}|}$.

**Der tiefere Grund:** Eine gitterperiodische Funktion (Ladungsdichte, Potential) lässt sich als Fourierreihe schreiben. Die erlaubten Wellenvektoren sind genau die mit $e^{i\vec G\cdot\vec R}=1$ für alle Gittervektoren, und das ist das reziproke Gitter. Es ist also der **Fourierraum des Kristalls**.

Reziprok zu fcc ist bcc und umgekehrt, sc und hexagonal bleiben sc bzw. hexagonal (letzteres verdreht).`],
z: [["2.3", "Δk = G ist die Laue-Bedingung"], ["6.2", "nur Fourierkomponenten V_G koppeln Elektronenwellen"]] },
{ id: "1.5", t: "Wichtige Strukturen und dichteste Kugelpackungen", slides: "a:39-42", w: ["struktur", "stapel"], k: "fcc und hcp sind gleich dicht (74 %). Sie unterscheiden sich nur in der Stapelfolge.", L: [
String.raw`Schlichte Orangen: Die zweite Lage legst du in die Mulden der ersten. Für die dritte hast du zwei Möglichkeiten: genau über der ersten (**AB AB**: hexagonal, hcp) oder über den noch freien Mulden (**ABC ABC**: kubisch, fcc). Beide Stapel sind gleich dicht.`,
String.raw`Die wichtigsten kubischen Strukturen [[a:39-40]]:

- **bcc** (Fe, $a=0{,}286$ nm): 8 nächste Nachbarn, Packungsdichte 68 %
- **fcc** (Cu, 0,361 nm): 12 nächste Nachbarn, 74 %
- **Diamant** (C, 0,356 nm): fcc-Gitter + 2 Atome Basis, nur 4 Nachbarn (tetraedrisch), 34 %
- **CsCl** (0,414 nm): sc-Gitter + 2 verschiedene Atome, 8 Nachbarn
- **NaCl** (0,559 nm): fcc-Gitter + 2 Atome, 6 Nachbarn
- **Zinkblende ZnS** (0,539 nm): wie Diamant, aber zwei Atomsorten

!> CsCl ist **nicht** bcc! In der Mitte sitzt eine *andere* Atomsorte, das Bravaisgitter ist daher sc.

**Dichteste Packungen** [[a:41-42]]: ABC = ccp = fcc (Stapelrichtung [111]), AB = hcp, ABAC = dhcp.

**Bindung entscheidet die Struktur:** Ungerichtete Bindungen (metallisch, van der Waals) bevorzugen dichte Packungen. Gerichtete kovalente Bindungen erzwingen offene Strukturen wie Diamant.`,
String.raw`**Packungsdichte fcc:** Die Kugeln berühren sich entlang der Flächendiagonale, $4r=\sqrt2a$. Vier Atome pro Zelle:

$$\eta=\frac{4\cdot\frac43\pi r^3}{a^3}=\frac{\pi}{3\sqrt2}\approx 0{,}74$$

**bcc:** Berührung entlang der Raumdiagonale, $4r=\sqrt3a$, zwei Atome: $\eta=\frac{\sqrt3\pi}{8}\approx0{,}68$.

hcp ist kein Bravaisgitter: hexagonales Gitter mit zweiatomiger Basis, ideales $c/a=\sqrt{8/3}\approx1{,}633$.

Der Energieunterschied zwischen fcc und hcp ist oft winzig, weil sich erst die *übernächsten* Schichten unterscheiden. Darum sind **Stapelfehler** in solchen Metallen billig und häufig.`],
z: [["4.4", "gerichtete und ungerichtete Bindungen"], ["1.7", "Stapelfehler"], ["2.4", "bcc, fcc und CsCl im Beugungsbild unterscheiden"]] },
{ id: "1.6", t: "Punktdefekte: warum es keinen perfekten Kristall gibt", slides: "a:43-53", k: "Leerstellen kosten Energie, bringen aber Entropie. Bei T > 0 gibt es sie daher immer.", L: [
String.raw`Ein perfekt aufgeräumtes Zimmer gibt es nur auf eine Art, ein leicht unordentliches auf unzählig viele. Bei Wärme „lohnt“ sich ein wenig Unordnung. Deshalb hat jeder Kristall bei $T>0$ ein paar fehlende Atome. Und das ist nützlich: Ohne Lücken könnte sich kaum ein Atom im Kristall bewegen, wie beim Schiebepuzzle.`,
String.raw`Defekte ordnet man nach ihrer **Dimension** [[a:43]]: 0D Punkt-, 1D Linien-, 2D Flächen-, 3D Volumendefekte (Ausscheidungen).

**Punktdefekte:**

- **Leerstelle** [[a:44-45]]: fehlendes Atom
- **Zwischengitteratom:** Atom an falscher Stelle, verzerrt das Gitter stark
- **Frenkel-Paar** [[a:49]]: Leerstelle + dazugehöriges Zwischengitteratom
- **Fremdatom** [[a:50-51]]: substitutionell oder interstitiell

**Gleichgewicht:** Minimiert wird $G=H-TS$. Eine Leerstelle erhöht $H$ um die Bildungsenthalpie $H_B$, aber die Zahl der Anordnungsmöglichkeiten steigt. Ergebnis:

$$c_L\propto e^{-H_B/k_BT}$$

**Wozu das wichtig ist:** Diffusion läuft in Metallen meist über Leerstellen, Fremdatome dotieren Halbleiter, und Defekte streuen Elektronen (Restwiderstand).

**Mehr Fremdatome** [[a:52-53]]: Mischkristall (zufällig verteilt), geordnete **Überstruktur** oder **Ausscheidungen** einer zweiten Phase, die das Material härten können.`,
String.raw`**Herleitung:** $n$ Leerstellen auf $N$ Plätzen: $\Omega=\binom{N}{n}$ Anordnungen, $S=k_B\ln\Omega$. Mit Stirling und $n\ll N$ liefert $\partial G/\partial n=0$:

$$\frac nN\approx e^{S_B/k_B}\,e^{-H_B/k_BT}$$

Entscheidend: Die Steigung der Mischungsentropie ist bei $n\to0$ **unendlich**. Der erste Defekt senkt $G$ also immer, egal wie teuer er ist. Zum Einordnen: Für $H_B\approx1$ eV sind es bei Raumtemperatur etwa $10^{-17}$, bei 1300 K schon rund $10^{-4}$ (ohne den Entropiefaktor $e^{S_B/k_B}$).

Zwischengitteratome der eigenen Sorte sind in dichten Metallen deutlich teurer als Leerstellen, daher im Gleichgewicht selten. Sie entstehen vor allem durch Bestrahlung.

Durch Abschrecken kann man die hohe Leerstellenkonzentration einfrieren: ein Nichtgleichgewichtszustand. **Versetzungen** und **Korngrenzen** sind dagegen *nie* im thermischen Gleichgewicht: Ihre Energie ist viel zu groß für den Entropiegewinn.`],
z: [["5.2", "Restwiderstand durch Defekte"], ["7.8", "Dotieren = gezielte Fremdatome"], ["3.3", "wieder ein Wettstreit zweier Energieterme"]] },
{ id: "1.7", t: "Versetzungen, Korngrenzen und Zwillinge", slides: "a:55-62", k: "Metalle verformen sich plastisch, weil Versetzungen gleiten und nicht ganze Ebenen auf einmal.", L: [
String.raw`Einen schweren Teppich verschiebt man schlecht im Ganzen, aber leicht, indem man eine **Falte** durchschiebt. Eine Versetzung ist diese Falte im Kristall. Darum lassen sich Metalle biegen, obwohl ihre Bindungen stark sind.`,
String.raw`**Versetzungen (1D)** [[a:55-57]] beschreibt man durch die Linienrichtung $\vec u$ und den **Burgersvektor** $\vec b$. Man findet $\vec b$ mit dem Burgersumlauf: ein Weg, der im perfekten Kristall geschlossen wäre, bleibt um die Versetzung herum offen. Die Lücke ist $\vec b$.

- **Stufenversetzung:** $\vec b\perp\vec u$, eine eingeschobene Halbebene endet im Kristall
- **Schraubenversetzung:** $\vec b\parallel\vec u$, die Ebenen bilden eine Wendeltreppe

**Bewegung:** *Gleiten* in der Ebene aus $\vec b$ und $\vec u$ ist leicht und erhält die Zahl der Atome. *Klettern* aus dieser Ebene heraus braucht Leerstellen, also Diffusion und hohe Temperatur.

**Flächendefekte (2D):**

- **Korngrenzen** [[a:61]] trennen verschieden orientierte Kristallite. Unter etwa 15° spricht man von Kleinwinkelkorngrenzen, die aus aufgereihten Versetzungen bestehen.
- **Zwillinge** [[a:62]]: spiegelbildliche Bereiche mit perfekter Grenzfläche
- **Stapelfehler:** Störung der Folge, z. B. …ABC**AB|AB**C…

> Hindernisse für Versetzungen (Korngrenzen, Ausscheidungen, andere Versetzungen) machen ein Metall **fester, aber spröder**.`,
String.raw`Der Burgersvektor ist entlang der ganzen Linie **konstant**. Eine gekrümmte Versetzung ändert also ihren Charakter von Stufe über gemischt zu Schraube. Sie kann nicht einfach im Kristall enden, sondern nur an der Oberfläche, an einer Korngrenze, an einem Knoten oder als geschlossener Ring.

Bevorzugt gleiten Versetzungen in **dicht gepackten Ebenen** entlang dicht gepackter Richtungen (fcc: $\{111\}$, $\langle110\rangle$), weil dort $|\vec b|$ klein und der Ebenenabstand groß ist. Die Energie pro Länge wächst etwa mit $b^2$.

Eine allgemeine Korngrenze hat **5 makroskopische Parameter** (3 für die relative Orientierung, 2 für die Lage der Grenzfläche) und 3 mikroskopische (Verschiebung) [[a:61]].

Schraubenversetzungen helfen beim Kristallwachstum: Ihre Stufe an der Oberfläche verschwindet nie, daher muss nicht für jede Schicht ein neuer Keim entstehen (Spiralwachstum).`],
z: [["3.4", "Stufen steuern das Kristallwachstum"], ["1.5", "Stapelfolgen"]] }],
summary: ["Kristallstruktur = Gitter (Translation) + Basis (Atome).", "Translation erlaubt nur 1-, 2-, 3-, 4- und 6-zählige Achsen: 7 Systeme, 14 Bravaisgitter, 32 Punktgruppen, 230 Raumgruppen.", "Reziprokes Gitter: $\\vec r^*\\perp(hkl)$ und $|\\vec r^*|=1/d$. Beugungsbilder zeigen es direkt.", "fcc und hcp sind dichteste Packungen (74 %), sie unterscheiden sich in der Stapelfolge.", "Punktdefekte gibt es bei $T>0$ immer (Minimum von $G=H-TS$).", "Versetzungen ermöglichen plastische Verformung; Hindernisse für sie härten das Material."],
oral: [
{ q: "Was ist ein Kristall, und wie beschreiben Sie ihn?", f: ["Warum ist die Bienenwabe des Graphens kein Bravaisgitter?", "Was ist der Vorteil der Wigner-Seitz-Zelle?"], p: ["Fernordnung bzw. Translationsperiodizität", "Gitter und Basis klar trennen", "primitive und konventionelle Zelle", "Beispiel mit Basis (Graphen, NaCl, Diamant)"] },
{ q: "Warum gibt es keine Kristalle mit fünfzähliger Drehachse?", f: ["Wie passen Quasikristalle dazu?", "Warum sind Schraubenachsen keine Punktsymmetrien?"], p: ["Drehung um ±φ, Summe muss Gittervektor sein", "2cos φ ganzzahlig → n = 1, 2, 3, 4, 6", "Voraussetzung ist Translationssymmetrie", "Quasikristalle: Fernordnung ohne Periode"] },
{ q: "Was ist das reziproke Gitter, und wozu braucht man es?", f: ["Was passiert mit ihm, wenn ich a verdopple?", "Wie hängt es mit einem Beugungsbild zusammen?"], p: ["Definition a_i·a_j* = δ (bzw. 2πδ)", "Vektor steht senkrecht auf (hkl), Länge 1/d", "Beugungsbild = Abbild des reziproken Gitters", "Ausblick: Fourierraum, Brillouinzone"] },
{ q: "Warum hat jeder Kristall Defekte?", f: ["Gilt das auch für Versetzungen?", "Welche Eigenschaften hängen an Defekten?"], p: ["G = H − TS, Entropiegewinn", "Konzentration ∝ exp(−H_B/k_BT)", "Einteilung nach Dimension 0D bis 3D", "Folgen: Diffusion, Festigkeit, Widerstand, Dotierung"] }],
mc: [
{ q: "Welches Bravaisgitter hat CsCl?", o: ["Kubisch raumzentriert, weil ein Atom in der Würfelmitte sitzt", "Kubisch primitiv, weil Mitte und Ecken verschiedene Atome tragen", "Kubisch flächenzentriert, weil die Cl-Ionen dichtest gepackt sind"], c: 1, e: "Gitterpunkte müssen identische Umgebungen haben. Cs und Cl sind verschieden, also liegt nur ein Gitterpunkt pro Würfel vor (sc) mit zweiatomiger Basis." },
{ q: "Der Netzebenenabstand d wird halbiert. Was passiert mit dem zugehörigen reziproken Vektor?", o: ["Er wird doppelt so lang und behält seine Richtung", "Er wird halb so lang und behält seine Richtung", "Er bleibt gleich lang und dreht sich um 90°"], c: 0, e: "|r*| = 1/d. Die Richtung ist die Ebenennormale und ändert sich nicht." },
{ q: "Worin unterscheiden sich fcc und hcp?", o: ["In der Packungsdichte, denn fcc ist deutlich dichter gepackt", "In der Zahl nächster Nachbarn, denn hcp hat nur acht davon", "In der Stapelfolge dichtest gepackter Ebenen (ABC oder AB)"], c: 2, e: "Beide erreichen 74 % und 12 nächste Nachbarn. Erst die dritte Schicht macht den Unterschied." },
{ q: "Warum gibt es Leerstellen im thermischen Gleichgewicht?", o: ["Weil jede Leerstelle die Enthalpie des Kristalls absenkt", "Weil der Entropiegewinn bei T > 0 die Energiekosten aufwiegt", "Weil Kristalle nie langsam genug abgekühlt werden können"], c: 1, e: "Leerstellen kosten Enthalpie. Die Mischungsentropie steigt bei den ersten Leerstellen aber beliebig steil, daher liegt das Minimum von G nie bei null Defekten." },
{ q: "Bei einer Schraubenversetzung liegt der Burgersvektor …", o: ["parallel zur Versetzungslinie", "senkrecht zur Versetzungslinie", "immer entlang der Oberflächennormale"], c: 0, e: "Schraube: b ∥ u. Stufe: b ⊥ u." },
{ q: "Welche Eigenschaft ist in Kristallen mit Inversionszentrum verboten?", o: ["Elektrische Leitfähigkeit", "Plastische Verformbarkeit", "Piezoelektrizität"], c: 2, e: "Druck ist unter Inversion unverändert, Polarisation dreht ihr Vorzeichen um. Mit Inversionszentrum muss P = −P = 0 sein." }] });
