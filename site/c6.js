(window.CH ??= []).push({ id: 6, title: "Elektronische Eigenschaften von Metallen 2 – Blochtheorem und Bandstruktur (periodisches Potential)", short: "Bloch & Bänder",
intro: "Jetzt kommt das Gitter ins Spiel, und mit ihm fließen alle bisherigen Kapitel zusammen: Elektronenwellen (4, 5) werden an Netzebenen (1) gebeugt (2). Wo das passiert, reißt eine Energielücke auf. Damit erklärt sich endlich, warum es Isolatoren gibt.",
sections: [
{ id: "6.1", t: "Periodisches Potential und Bloch-Theorem", slides: "e:2-7", w: ["bloch"], k: "Im periodischen Potential gilt ψ = e^{ikx}·u(x) mit gitterperiodischem u.", L: [
String.raw`Ein Lied mit immer gleichem Rhythmus, aber ansteigender Lautstärke: Das Muster wiederholt sich, nur eine langsame Welle liegt darüber. So sehen Elektronen im Kristall aus. In jeder Zelle dasselbe Muster ($u$), dazu eine weit gespannte Welle ($e^{ikx}$), die alle Zellen verbindet.`,
String.raw`**Ausgangslage** [[e:2]]: Ein Elektron spürt ein Potential mit der Periode des Gitters, $V(\vec x+\vec R)=V(\vec x)$. (Weiterhin: unabhängige Elektronen.)

**Bloch-Theorem** [[e:4]]:

$$\boxed{\psi_{n\vec k}(\vec x)=e^{i\vec k\cdot\vec x}\,u_{n\vec k}(\vec x),\qquad u(\vec x+\vec R)=u(\vec x)}$$

oder gleichwertig $\psi(\vec x+\vec R)=e^{i\vec k\cdot\vec R}\,\psi(\vec x)$: Von Zelle zu Zelle ändert sich nur die **Phase**.

**Folgerungen:**

- $|\psi|^2$ ist gitterperiodisch: Das Elektron ist über den **ganzen Kristall** ausgebreitet.
- Bloch-Zustände sind stationär: Ein **perfekter Kristall hat keinen Widerstand**. Das löst Drudes Rätsel der riesigen freien Weglängen.
- $\hbar\vec k$ ist nicht mehr der Impuls, sondern der **Kristallimpuls**. $\vec k$ und $\vec k+\vec G$ beschreiben denselben Zustand.

**Zählen** [[e:6-7]]: Aus $k=2\pi n/L$ und $L=Na$ folgt: In einer Brillouinzone (Breite $2\pi/a$) liegen genau **$N$ Werte = Zahl der Zellen**. Mit Spin fasst jedes Band **$2N$ Elektronen**, also zwei pro Zelle.

> Diese Zahl entscheidet später über Metall oder Isolator. Merken!`,
String.raw`**Beweisidee:** Der Translationsoperator $T_R$ verschiebt um $\vec R$. Weil $H$ gitterperiodisch ist, vertauscht $T_R$ mit $H$, es gibt also gemeinsame Eigenfunktionen: $T_R\psi=c(R)\psi$. Zwei Verschiebungen hintereinander: $c(R_1+R_2)=c(R_1)c(R_2)$. Das erfüllt nur die Exponentialfunktion, und wegen der Normierbarkeit (BvK) muss $|c|=1$ sein: $c=e^{ikR}$.

**Warum ist $k$ nur bis auf $G$ bestimmt?** $e^{i(k+G)x}u=e^{ikx}\,(e^{iGx}u)$, und die Klammer ist wieder gitterperiodisch.

Bloch-Funktionen sind keine Eigenfunktionen des Impulsoperators, denn sie enthalten viele ebene Wellen $k+G$. Das Elektron tauscht laufend Impuls $\hbar G$ mit dem Gitter aus. Erhalten ist nur der Kristallimpuls.`],
z: [["4.1", "freie ebene Welle als Grenzfall u = konstant"], ["5.2", "woran Elektronen wirklich streuen"], ["1.4", "G aus dem reziproken Gitter"]] },
{ id: "6.2", t: "Die Fundamentalgleichung", slides: "e:8-16,g:1-6", w: ["bandstruktur"], scripts: ["band"], k: "Das periodische Potential koppelt nur Wellen, die sich um einen reziproken Gittervektor unterscheiden.", L: [
String.raw`Ein freies Elektron ist ein reiner Ton. Das Gitter mischt Obertöne dazu, aber nicht beliebige, sondern nur solche, die zum Gitterabstand passen. Bei den meisten $k$ merkt man fast nichts davon. Treffen aber zwei Töne **mit gleicher Energie** zusammen, dann verstimmen sie sich gegenseitig, und eine Lücke geht auf.`,
String.raw`**Idee** [[e:8-9]]: Alles, was gitterperiodisch ist, ist eine Fourierreihe über reziproke Gittervektoren:

$$V(x)=\sum_GV_Ge^{iGx},\qquad \psi_k(x)=\sum_Gc_{k-G}\,e^{i(k-G)x}$$

Eingesetzt in die Schrödingergleichung:

$$\boxed{\left(\varepsilon^0_k-\varepsilon\right)c_k+\sum_{G\ne0}V_G\,c_{k-G}=0},\qquad \varepsilon^0_k=\frac{\hbar^2k^2}{2m}$$

**So liest man sie:** Aus der Differentialgleichung wurde ein **lineares Gleichungssystem**. Jede Welle $k$ ist nur an $k-G$ gekoppelt, die Stärke ist $V_G$. Lösbar ist es nur, wenn die Determinante verschwindet. Die Nullstellen sind die erlaubten Energien $\varepsilon_n(k)$: die **Bänder** [[e:14-16]].

**Als Matrix** (3 Moden, $V_0=0$):

$$\begin{pmatrix}\varepsilon^0_{k-G}&V_1&V_2\\V_1&\varepsilon^0_k&V_1\\V_2&V_1&\varepsilon^0_{k+G}\end{pmatrix}$$

Diagonale = freie Elektronen, Nebendiagonale = Gitter. Das Widget löst genau diese Matrix wie das Python-Skript der Vorlesung.`,
String.raw`**Störungstheoretisch gelesen:** Weit weg von Entartungen mischt $c_{k-G}\approx\frac{V_G}{\varepsilon-\varepsilon^0_{k-G}}c_k$ nur wenig bei. Groß wird die Beimischung, wenn der Nenner klein wird, also $\varepsilon^0_k\approx\varepsilon^0_{k-G}$. Das heißt $|k|=|k-G|$, und das ist die **Laue-Bedingung**.

Schritt für Schritt steht die Herleitung im Zusatzdokument [[g:1-6]], das 3×3-Beispiel in den Notizen [[n0712:1-3]].

**Was macht das Skript?** Für jedes Paar $(k,\varepsilon)$ auf einem Raster wird die Determinante berechnet und die Linie $\det=0$ als Kontur gezeichnet. Das Widget berechnet stattdessen direkt die Eigenwerte. Ergebnis gleich, Weg verschieden.

!> **Konventionsfalle beim Potential:** Für $V(x)=V\cos(Gx)$ sind die Fourierkoeffizienten $V_{\pm G}=V/2$. Im Skript steht aber $f_n$ sowohl vor dem Kosinus als auch auf der Nebendiagonale. Richtig ist immer: **Lücke $=2|V_G|$** mit dem *Fourierkoeffizienten* $V_G$.`],
z: [["2.3", "Laue-Bedingung"], ["1.4", "Fourierreihe über das reziproke Gitter"], ["6.3", "Auswertung an der Zonengrenze"]] },
{ id: "6.3", t: "Woher die Bandlücke kommt", slides: "e:10-18", w: ["bloch"], k: "An der Zonengrenze wird das Elektron Bragg-reflektiert. Zwei stehende Wellen, zwei Energien, Lücke 2|V_G|.", L: [
String.raw`Schau dir zwei Gruppen von Sitzenden an: Die einen sitzen genau **auf** den Sesseln, die anderen genau **dazwischen**. Gleiche Abstände, aber einmal bequem und einmal nicht. An der Zonengrenze bildet die Elektronenwelle genau so zwei stehende Muster. Eines liegt bei den Atomrümpfen, eines dazwischen. Dazwischen gibt es nichts, daher die Lücke.`,
String.raw`**Schritt 1 – Bragg:** Für $k=G/2=\pi/a$ ist $|k|=|k-G|$: Die Wellen $e^{iGx/2}$ und $e^{-iGx/2}$ haben gleiche Energie und werden ineinander reflektiert.

**Schritt 2 – zwei Moden** [[e:10-13]]:

$$\begin{vmatrix}\varepsilon^0_k-\varepsilon&V_G\\V_G&\varepsilon^0_{k-G}-\varepsilon\end{vmatrix}=0$$

An der Zonengrenze ($\varepsilon^0_k=\varepsilon^0_{k-G}$):

$$\boxed{\varepsilon_\pm=\varepsilon^0_{G/2}\pm|V_G|\quad\Rightarrow\quad\text{Lücke}=2|V_G|}$$

**Schritt 3 – anschaulich** [[e:17]]: Die Lösungen sind **stehende Wellen**:

- $\cos(Gx/2)$: Ladung **bei** den Ionen
- $\sin(Gx/2)$: Ladung **zwischen** den Ionen

Bei anziehenden Rümpfen liegt der cos-Zustand tiefer. Verschiedener Ort im Potential, verschiedene Energie.

**Stehende Welle = Gruppengeschwindigkeit null.** Darum trifft das Band waagrecht auf die Zonengrenze.

**Welches $V_G$ öffnet welche Lücke?** $V_1$ die erste (an $\pi/a$), $V_2$ die zweite (bei $\Gamma$), usw.`,
String.raw`**Zwei-Moden-Lösung für alle $k$:**

$$\varepsilon_\pm(k)=\frac{\varepsilon^0_k+\varepsilon^0_{k-G}}2\pm\sqrt{\left(\frac{\varepsilon^0_k-\varepsilon^0_{k-G}}2\right)^2+|V_G|^2}$$

Entwickelt man um die Zonengrenze, ergeben sich Parabeln: oben nach oben, unten nach unten gekrümmt. Je **kleiner** die Lücke, desto **stärker** die Krümmung, also desto kleiner die effektive Masse. Das ist der Grund, warum Halbleiter mit kleiner Lücke (InSb) sehr leichte Elektronen haben.

**In 2D/3D** gilt dasselbe für jede Bragg-Ebene, aber die Zonengrenze ist unterschiedlich weit weg. Die Lücke in einer Richtung kann daher energetisch auf Zustände in einer anderen Richtung treffen. Eine Lücke in *jeder* Richtung ist also noch keine **gemeinsame** Lücke: Bänder können überlappen.

Verschwindet $V_G$ (etwa durch den Strukturfaktor der Basis), öffnet sich in erster Näherung keine Lücke. Beugungsreflex und Lücke fehlen gemeinsam.

**Kronig-Penney** [[e:18]]: exakt lösbares Kastenpotential mit demselben Ergebnis: erlaubte Bänder, verbotene Bereiche.`],
z: [["2.3", "Bragg-Bedingung"], ["2.4", "Strukturfaktor"], ["4.7", "bindend/antibindend: dieselbe Aufspaltung"], ["7.4", "v_g = 0 an der Zonengrenze"]] },
{ id: "6.4", t: "Drei Darstellungen: reduziert, erweitert, periodisch", slides: "e:19-24", w: ["bandstruktur"], k: "Drei Zonenschemata, eine Physik: ε_n(k + G) = ε_n(k).", L: [
String.raw`Eine lange Straße kannst du als langes Band zeichnen, oder du faltest sie wie ein Leporello auf eine Seite zusammen. Inhaltlich ändert sich nichts. Das gefaltete Bild ist nur handlicher, weil du alle Etagen übereinander siehst.`,
String.raw`- **Erweitertes Schema** [[e:20]]: 1. Band in der 1. Zone, 2. Band in der 2. Zone usw. Man erkennt gut die **freie Parabel** mit Unterbrechungen.
- **Reduziertes Schema** [[e:19]]: alles mit $-G$ in die 1. BZ geschoben. Standard, weil dort jeder Zustand genau einmal vorkommt.
- **Periodisches Schema** [[e:21]]: jedes Band in jeder Zone wiederholt. Praktisch für **Fermi-Flächen** und die Bewegung im Feld (kein Sprung am Rand).

**Einfluss des Potentials** [[e:22-23]]: Großes $V_G$ → große Lücken und **schmale, flache** Bänder (fast atomare Niveaus). Kleines $V_G$ → fast freie Parabel.

**Bandindex $n$** nummeriert die Lösungen bei gleichem $k$. Bei freien Elektronen im reduzierten Schema gibt es ihn auch, er ist dann nur Buchhaltung.`,
String.raw`**Leeres Gitter** („empty lattice“) [[e:24]]: Man nimmt $V=0$, behält aber die Zoneneinteilung. In 3D entsteht schon aus reiner Faltung ein kompliziertes Muster mit vielen Entartungen. Schaltet man ein kleines Potential ein, werden genau diese Entartungen aufgehoben. Viele echte Bandstrukturen (Al) lassen sich so auf einen Blick verstehen.

Entlang eines Weges wie $\Gamma\to X\to M\to\Gamma$ zeichnet man $\varepsilon$ nur auf den Kanten der irreduziblen Zone. Der Rest folgt aus der Punktsymmetrie. Hier zahlt sich Kapitel 1 aus: Hohe Symmetrie spart Rechenarbeit und erzwingt Entartungen.`],
z: [["1.2", "Wahl der Zelle ändert die Physik nicht"], ["6.7", "leeres Gitter bei echten Metallen"]] },
{ id: "6.5", t: "Brillouinzonen und Fermi-Flächen", slides: "e:25-30", w: ["bz2d", "bz3d"], scripts: ["bz1", "bz23"], k: "Zone n = alle Punkte, zu denen man vom Ursprung n − 1 Bragg-Ebenen überquert.", L: [
String.raw`Die 1. Brillouinzone ist das Revier des Ursprungs: alle Punkte, die ihm näher sind als jedem anderen reziproken Gitterpunkt. Die 2. Zone ist alles, was man nach dem Überschreiten *eines* Zauns erreicht. Dann gießt man Elektronen hinein, kreisförmig vom Ursprung aus. Läuft der Kreis über den Zaun, wird es interessant.`,
String.raw`**Konstruktion** [[e:25]]: Vom Ursprung zu allen reziproken Gitterpunkten Strecken ziehen, jeweils die **Mittelebene** einzeichnen (= Bragg-Ebene). Die $n$-te Zone erreicht man über genau $n-1$ solche Ebenen.

- 1. BZ = **Wigner-Seitz-Zelle des reziproken Gitters** [[n0912:15]]
- **Alle Zonen haben dasselbe Volumen** und lassen sich mit $\vec G$ in die erste zurückschieben.

**Fermi-Flächen in 2D** [[e:26-29]]: Kreis mit $k_F$ zeichnen, schauen, welche Zonen er berührt, Teile zurückfalten.

- kleiner $k_F$: geschlossener Kreis in der 1. BZ
- größer: Die 2. Zone bekommt etwas ab, obwohl die Ecken der 1. noch leer sein können.
- Reste in der 2. Zone sehen oft **lochartig** aus, in der 3. **elektronenartig**.

**Harrison-Konstruktion** [[e:30]]: Um *jeden* reziproken Gitterpunkt eine Fermi-Kugel zeichnen. Wo mindestens $n$ Kugeln überlappen, ist die $n$-te Zone besetzt. Schneller als Zurückfalten.

**Einfluss des Potentials:** Fermi-Flächen treffen senkrecht auf die Zonengrenze, Ecken werden rund.

!> In der Notiz [[n0912:14]] sind Bereiche als „4. BZ“ markiert, die teils schon zur 5. und 6. Zone gehören. Zähle die Ebenen, dann ist es eindeutig.`,
String.raw`**Warum gleiches Volumen?** Jeder Punkt der $n$-ten Zone hat den Ursprung als $n$-nächsten reziproken Gitterpunkt. Zu jedem $\vec k$ in der 1. BZ gibt es genau einen äquivalenten Punkt $\vec k+\vec G$, für den das gilt. Also ist jede Zone eine primitive Zelle.

**Was die 3D-Skripte tun:** Sie zählen für jeden Punkt eines Rasters $1+\#\{\vec G:\vec k\cdot\vec G>\tfrac12G^2\}$, genau diese Definition. Dann wird die Oberfläche des Bereichs mit gleicher Nummer gezeichnet (*Marching Cubes*). Das Widget verwendet dieselbe Regel, verfolgt aber Sehstrahlen und bekommt dadurch exakte Kanten.

**Formen in 3D:** sc → Würfel. bcc (reziprok fcc) → **Rhombendodekaeder**. fcc (reziprok bcc) → **Oktaederstumpf** mit 8 Sechsecken (L-Punkte, Richtung [111]) und 6 Quadraten (X-Punkte, [100]).

**Warum senkrecht zur Zonengrenze?** An einer Bragg-Ebene mit Spiegelsymmetrie verschwindet die Normalkomponente von $\nabla_k\varepsilon$ (stehende Welle). $\nabla_k\varepsilon$ steht aber senkrecht auf der Fläche konstanter Energie, also muss diese die Ebene rechtwinklig treffen.`],
z: [["1.2", "Wigner-Seitz-Zelle"], ["2.3", "Bragg-Ebene als Mittelebene"], ["5.7", "Fermi-Kugel"], ["7.5", "lochartig und elektronenartig"]] },
{ id: "6.6", t: "Metall, Halbleiter, Isolator", slides: "e:31-36", w: ["halbleiter"], k: "Entscheidend ist, ob das oberste besetzte Band teilweise gefüllt ist.", L: [
String.raw`Ein Autotransporter, auf dem jeder Platz belegt ist: Da kann kein Auto rangieren, egal wie sehr man hupt. Fehlt eines oder steht eines auf einem fast leeren Deck, geht es los. **Voll oder leer = kein Strom. Halbvoll = Strom.** Beim Halbleiter ist das nächste Deck so nah, dass etwas Wärme reicht, um ein paar Autos hinaufzuheben.`,
String.raw`**Abzählen** [[e:31-34]]: Jedes Band fasst **2 Elektronen pro primitiver Zelle**.

- **Ungerade Zahl** pro Zelle → oberstes Band halbvoll → **Metall** (Na, Cu, Al)
- **Gerade Zahl** → *kann* genau aufgehen → Isolator oder Halbleiter, **wenn die Bänder nicht überlappen**
- **Gerade Zahl + Überlapp** → trotzdem Metall (**Ca, Mg**) oder Halbmetall (Bi, Graphit)

**Halbleiter und Isolator** unterscheiden sich nur **graduell** in der Größe der Lücke: Si 1,1 eV, Ge 0,7 eV, Diamant 5,5 eV.

!> Zwei Vereinfachungen in den Folien: „gerade = Isolator“ ([[e:48]], [[f:20]]) gilt nur ohne Bandüberlapp. Und ein Halbleiter hat nicht $\Delta\varepsilon\approx k_BT$ ([[e:32]]): $k_BT=25$ meV, die Lücken liegen bei etwa 0,1 bis einigen eV. Es genügt, dass $e^{-E_g/2k_BT}$ mal die riesige Zahl der Zustände messbar viele Träger ergibt.

**Zustandsdichte in Bändern:** Wo Bänder flach sind ($\nabla_k\varepsilon=0$), hat $D(\varepsilon)$ Knicke oder Spitzen: **Van-Hove-Singularitäten** [[e:34]].`,
String.raw`**Warum hängt die Antwort von der *primitiven* Zelle ab?** Weil $N$ die Zahl der primitiven Zellen ist. Diamant: 2 Atome × 4 Valenzelektronen = 8 pro primitiver Zelle → vier volle Bänder. Alkalimetalle (bcc): 1 Elektron pro *primitiver* Zelle, zwei pro *konventioneller*.

!> Auf [[e:37]] ist das vertauscht formuliert.

**In 1D gibt es keinen Überlapp:** Jede noch so kleine Lücke trennt bei gerader Elektronenzahl die Bänder vollständig. In 2D und 3D muss $V_G$ eine Mindestgröße haben, weil der höchste Punkt des unteren Bandes (Zonenecke) sonst über dem tiefsten Punkt des oberen (Flächenmitte) liegt.

Das Einelektronenbild versagt bei **Mott-Isolatoren** (NiO, CoO): Nach Abzählung müssten manche davon Metalle sein, aber die Abstoßung der Elektronen untereinander hält sie an den Atomen fest.`],
z: [["4.3", "Ladungsverteilung als anschaulicher Vorläufer"], ["5.8", "Zustandsdichte"], ["7.5", "warum volle Bänder nicht leiten"]] },
{ id: "6.7", t: "Reale Metalle: Alkali, Calcium, Aluminium", slides: "e:37-39,e:44-46", w: ["bz3d"], k: "Vergleiche k_F mit dem kürzesten Weg zur Zonengrenze, und du kennst die Fermi-Fläche.", L: [
String.raw`Du hast einen Ballon (Fermi-Kugel) und eine Schachtel (Brillouinzone). Bei den Alkalimetallen passt der Ballon locker hinein. Bei Calcium hätte er genau dasselbe Volumen wie die Schachtel, aber eine Kugel passt nie genau in ein Vieleck: Er beult hinaus, und die Ecken bleiben frei.`,
String.raw`Kochrezept: $k_F=(3\pi^2n)^{1/3}$ gegen den kleinsten Abstand $\Gamma$–Zonenrand (alles in $b=2\pi/a$):

- **Alkali** (bcc, 1 Elektron) [[e:37]]: $k_F=0{,}62\,b<\Gamma N=0{,}707\,b$. Kugel ganz in der 1. BZ, fast perfekt rund. Darum funktioniert dort das freie Elektronengas so gut.
- **Ca** (fcc, 2 Elektronen) [[e:38]]: $k_F=0{,}985\,b>\Gamma L=0{,}866\,b$. Kugel ragt in die 2. Zone, Ecken der 1. bleiben leer. Beide Bänder teilgefüllt → **Metall trotz gerader Elektronenzahl**.
- **Al** (fcc, 3 Elektronen): $k_F=1{,}127\,b$. 1. Zone ganz voll, 2. lochartig, 3. kleine Elektronentaschen.

**Cu, Ag, Au** (fcc, 1 Elektron): $k_F\approx0{,}78\,b<0{,}866\,b$. Frei gerechnet passt die Kugel gerade noch hinein.

**Rechnen echter Bänder** [[e:44-46]]: Al sieht aus wie das leere Gitter mit kleinen Lücken (fast frei). Diamant hat eine große Lücke und stark verformte Bänder.`,
String.raw`**Kupfer genauer** (über die Folien hinaus): Die Kugel kommt den Sechseckflächen bei L bis auf 10 % nahe. Das Potential senkt dort das Band ab, und die Fermi-Fläche wölbt sich zur Zonengrenze und berührt sie: die berühmten „**Hälse**“ in [111]-Richtung. Sie verbinden die Kugeln im periodischen Schema zu einem offenen Netz. Gemessen wurde das mit dem de-Haas-van-Alphen-Effekt.

**Warum verhalten sich Elektronen trotz starker Ionenpotentiale fast frei?** Zwei Gründe: Pauli hält Valenzelektronen aus dem Rumpfbereich fern (sie müssen orthogonal zu Rumpfzuständen sein, das wirkt wie eine Abstoßung), und die übrigen Elektronen schirmen das Ion ab. Übrig bleibt ein schwaches **Pseudopotential**.

**Methoden** [[e:44]]: Zellenmethode (Wigner-Seitz), Muffin-Tin, Pseudopotentiale. Sie unterscheiden sich darin, wie sie das schnelle Oszillieren im Rumpfbereich behandeln.`],
z: [["5.7", "k_F aus der Dichte"], ["5.3", "Al und Be: positives Hall-Vorzeichen"], ["1.5", "bcc und fcc"]] },
{ id: "6.8", t: "Der andere Weg: LCAO / Tight Binding", slides: "e:40-43", w: ["lcao"], k: "Aus N Atomniveaus wird ein Band. Der Überlapp γ bestimmt seine Breite.", L: [
String.raw`Zwei gekoppelte Pendel haben zwei Schwingungsfrequenzen, hundert gekoppelte haben hundert, dicht nebeneinander. Genauso werden aus lauter gleichen Atomniveaus viele leicht verschiedene. Je enger die Atome beieinander sitzen, desto weiter fächern sie auf.`,
String.raw`**Zwei Zugänge, ein Ergebnis:**

- *Von außen* (fast freie Elektronen): Parabel + kleines Potential → Lücken entstehen
- *Von innen* (LCAO): Atomniveaus + kleiner Überlapp → **Bänder** entstehen

Für ein s-Orbital im sc-Gitter [[e:40-42]]:

$$\boxed{\varepsilon(\vec k)=-\alpha-2\gamma\,(\cos k_xa+\cos k_ya+\cos k_za)}$$

$\alpha$: Lage des Atomniveaus, $\gamma$: Überlapp zwischen Nachbarn.

- **Bandbreite $12\gamma$** (von $\Gamma$ bis zur Ecke): viel Überlapp → breites Band → leicht bewegliche Elektronen
- **Kleine $k$:** $\varepsilon\approx\text{const}+\gamma a^2k^2$, wieder eine Parabel. Der Vergleich mit $\hbar^2k^2/2m^*$ gibt $m^*=\hbar^2/2\gamma a^2$.
- **Kernnahe Elektronen** überlappen kaum: Ihre Niveaus bleiben scharf.

**Beispiel KC₆₀** [[e:43]]: ganze Fulleren-Moleküle als „Atome“. Großer Abstand, kleiner Überlapp, schmales Band.`,
String.raw`**Ansatz:** $\psi_k(\vec x)=\sum_{\vec R}e^{i\vec k\cdot\vec R}\varphi(\vec x-\vec R)$ erfüllt das Bloch-Theorem automatisch. Bei $k=0$ sind alle Atome in Phase: überall bindend, tiefste Energie. Bei $k=\pi/a$ wechselt das Vorzeichen von Atom zu Atom: überall Knoten, höchste Energie. Das Band ist also der Weg von „ganz bindend“ zu „ganz antibindend“, die direkte Fortsetzung von H₂⁺.

Für p-Orbitale dreht sich das Vorzeichen von $\gamma$ um: Bei $k=0$ stoßen in Kettenrichtung ungleiche Vorzeichen aneinander, das Band hat bei $\Gamma$ sein **Maximum**. So sehen oft Valenzbänder aus.

**Wann ist welches Bild gut?** Einfache Metalle (Na, Al): fast frei. d-Elektronen, Isolatoren, organische Kristalle: LCAO. Beide führen zu $\varepsilon_n(\vec k)$, weil dahinter nur das Bloch-Theorem steht.

Ist $\gamma$ kleiner als die Coulomb-Abstoßung zweier Elektronen am selben Atom, bricht das Bandbild zusammen (Mott).`],
z: [["4.7", "H₂⁺ als Band mit N = 2"], ["7.4", "schmales Band → große effektive Masse"], ["5.9", "schwere Elektronen in der Wärmekapazität"]] }],
summary: ["Bloch: $\\psi=e^{ikx}u(x)$. Im perfekten Kristall gibt es keine Streuung.", "Ein Band fasst 2 Elektronen pro primitiver Zelle.", "Fundamentalgleichung: $V_G$ koppelt nur $k$ und $k-G$.", "An der Zonengrenze: Bragg-Reflexion, stehende Wellen, Lücke $2|V_G|$, $v_g=0$.", "Zone $n$ = $n-1$ Bragg-Ebenen überquert, alle Zonen gleich groß.", "Teilgefülltes Band → Metall. Gerade Elektronenzahl reicht nicht für einen Isolator, wenn Bänder überlappen (Ca).", "LCAO: $N$ Atomniveaus → Band, Breite $\\propto\\gamma$."],
oral: [
{ q: "Was besagt das Bloch-Theorem, und was folgt daraus?", f: ["Warum hat ein perfekter Kristall keinen Widerstand?", "Was ist der Kristallimpuls?"], p: ["periodisches Potential als Voraussetzung", "ψ = e^{ikx}u(x), u gitterperiodisch", "Zustände über den Kristall ausgedehnt und stationär", "k nur bis auf G eindeutig, N Werte pro Zone"] },
{ q: "Wie entsteht eine Bandlücke?", f: ["Wie groß ist sie?", "Warum ist die Gruppengeschwindigkeit dort null?", "Was hat das mit Beugung zu tun?"], p: ["Bragg-Bedingung bei k = G/2", "Entartung zweier Wellen, Kopplung über V_G", "stehende Wellen cos und sin mit verschiedener Ladungsverteilung", "Lücke 2|V_G|, Skizze"] },
{ q: "Warum ist Diamant ein Isolator, Natrium ein Metall, und was ist mit Calcium?", f: ["Wie viele Elektronen passen in ein Band?", "Was unterscheidet Halbleiter von Isolatoren?"], p: ["2 Elektronen pro primitiver Zelle und Band", "Na: halbvolles Band", "Diamant: 8 Elektronen, volle Bänder, große Lücke", "Ca: gerade, aber Überlapp → Metall"] },
{ q: "Erklären Sie die Konstruktion der Brillouinzonen und einer Fermi-Fläche in 2D.", f: ["Warum haben alle Zonen dieselbe Fläche?", "Was ist die Harrison-Konstruktion?"], p: ["Mittelsenkrechten zu reziproken Gitterpunkten", "n-te Zone über n − 1 Ebenen", "Kreis mit k_F einzeichnen, zurückfalten", "Beispiel mit Teilen in mehreren Zonen"] },
{ q: "Vergleichen Sie das Modell fast freier Elektronen mit LCAO.", f: ["Wovon hängt die Bandbreite ab?", "Für welche Materialien passt welches Modell?"], p: ["Ausgangspunkt Parabel bzw. Atomniveaus", "Potential öffnet Lücken bzw. Überlapp macht Bänder", "Bandbreite 12γ im sc-Gitter", "beide erfüllen das Bloch-Theorem"] }],
mc: [
{ q: "Wie viele Elektronen fasst ein Band in einem Kristall aus N primitiven Zellen?", o: ["2N, weil es N erlaubte k-Werte mit je zwei Spins gibt", "N, weil jede Zelle genau ein Elektron beisteuert", "Beliebig viele, weil k im Kristall kontinuierlich ist"], c: 0, e: "Pro Zone N k-Werte, je zwei Elektronen: also 2 pro Zelle." },
{ q: "Nur V₂ ist ungleich null. Wo öffnet sich (zuerst) eine Lücke?", o: ["Zwischen Band 1 und 2 an der Zonengrenze π/a", "Zwischen Band 2 und 3 im Zentrum Γ", "Zwischen allen Bändern gleichzeitig"], c: 1, e: "V₂ koppelt Wellen, die sich um 2G unterscheiden: k = ±G. Zurückgefaltet liegt das bei Γ. Probiere es im Bandstruktur-Widget." },
{ q: "Warum ist die Gruppengeschwindigkeit an der Zonengrenze null?", o: ["Weil dort keine Elektronen mehr vorkommen dürfen", "Weil die effektive Masse dort unendlich groß wird", "Weil sich dort durch Bragg-Reflexion stehende Wellen bilden"], c: 2, e: "Hin- und rücklaufende Welle sind gleich stark gemischt, netto bewegt sich nichts. Die effektive Masse ist dort endlich." },
{ q: "Warum ist Calcium mit zwei Valenzelektronen ein Metall?", o: ["Weil sich 1. und 2. Band energetisch überlappen", "Weil Calcium eine ungerade Zahl an Elektronen hat", "Weil im fcc-Gitter keine Bandlücken möglich sind"], c: 0, e: "k_F ragt in L-Richtung über die Zone hinaus, während die Ecken noch leer sind: Beide Bänder sind teilgefüllt." },
{ q: "Welche Aussage über Brillouinzonen stimmt?", o: ["Höhere Zonen sind größer, weil sie weiter außen liegen", "Alle Zonen haben dasselbe Volumen wie die erste", "Nur die erste Zone enthält erlaubte Zustände"], c: 1, e: "Jede Zone lässt sich durch Verschieben um G genau auf die erste abbilden." },
{ q: "Der Abstand der Atome wird größer. Was sagt das LCAO-Modell?", o: ["Die Bänder werden breiter und die Elektronen leichter", "Die Bänder bleiben gleich, nur die Lücken schließen sich", "Die Bänder werden schmäler und die Elektronen schwerer"], c: 2, e: "Weniger Überlapp γ → Bandbreite 12γ sinkt, m* ∝ 1/(γa²) steigt." }] });
