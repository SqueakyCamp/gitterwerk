(window.CH ??= []).push({ id: 4, title: "Die Schrödingergleichung, Bindungen und das Periodensystem", short: "Quanten & Bindungen",
intro: "Warum ist Kupfer ein Metall und Diamant ein Isolator? Die Antwort beginnt beim einzelnen Elektron. Randbedingungen erzwingen diskrete Zustände, das Pauli-Prinzip füllt sie auf, und die äußersten Elektronen entscheiden, wie Atome zusammenhalten.",
sections: [
{ id: "4.1", t: "Schrödingergleichung: das Elektron im 1D-Metall", slides: "c:23-32", w: ["ring"], k: "Randbedingungen machen k diskret: k = 2πn/L. Die Energie wächst mit k².", L: [
String.raw`Ein Elektron ist auch eine Welle. Sperrst du sie auf einen Ring, muss sie nach einer Runde **an sich selbst anschließen**, wie ein Armband, dessen Muster an der Schließe aufgehen muss. Darum sind nur bestimmte Wellenlängen erlaubt. Kürzere Wellen bedeuten mehr Energie.`,
String.raw`!> **Laut Einführung [[z:5]] ist die Schrödingergleichung Mindestvoraussetzung für die Prüfung.** Diese Rechnung solltest du frei aufschreiben können.

**Zeitunabhängige Schrödingergleichung** in einer Dimension:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\,\psi=\varepsilon\,\psi$$

Freies Elektron, $V=0$. **Ansatz ebene Welle** [[c:26-28]]:

$$\psi_k(x)=\frac{1}{\sqrt L}\,e^{ikx}\;\Rightarrow\;\boxed{\varepsilon_k=\frac{\hbar^2k^2}{2m}}$$

$1/\sqrt L$ folgt aus der Normierung $\int_0^L|\psi|^2dx=1$.

**Periodische Randbedingung** (Born-von-Kármán) [[c:29-30]]: $\psi(x+L)=\psi(x)$, also $e^{ikL}=1$:

$$k_n=\frac{2\pi}{L}n,\quad n=0,\pm1,\pm2,\dots$$

**Was man können muss zu deuten:**

- $|\psi|^2=1/L$ ist überall gleich: Das Elektron ist völlig **delokalisiert**.
- Impuls $p=\hbar k$ ist scharf, der Ort unbestimmt.
- Je größer $L$, desto dichter liegen die Zustände. Im makroskopischen Metall wirken sie kontinuierlich.`,
String.raw`**Warum periodische statt harter Wände?** Harte Wände geben stehende Wellen ($\sin$). Die tragen keinen Strom. Periodische Randbedingungen liefern laufende Wellen mit Impuls $\hbar k$, das ist für Transport praktischer. Für die Volumeneigenschaften eines großen Kristalls ist die Wahl egal, die Zahl der Zustände pro Energie stimmt überein.

**Zahlenbeispiel:** $L=1$ cm: $\Delta k=2\pi/L\approx6\cdot10^2\,\text m^{-1}$. Typische $k$ im Metall liegen bei $10^{10}\,\text m^{-1}$. Man darf Summen also getrost durch Integrale ersetzen: $\sum_k\to\frac{L}{2\pi}\int dk$.

Die Zeitabhängigkeit kommt als Phasenfaktor $e^{-i\varepsilon t/\hbar}$ dazu. Bei *einem* Zustand ändert sie $|\psi|^2$ nicht (stationär). Erst Überlagerungen verschiedener Energien bewegen sich: das Wellenpaket aus Kapitel 7.`],
z: [["5.7", "in 3D auffüllen → Fermi-Kugel"], ["6.1", "Bloch: ebene Welle mal gitterperiodische Funktion"], ["7.2", "Wellenpakete"]] },
{ id: "4.2", t: "Wasserstoffatom: Quantenzahlen und Orbitale", slides: "c:33-39", w: ["radial"], k: "n bestimmt Energie und Größe, ℓ die Form, m die Orientierung, der Spin verdoppelt alles.", L: [
String.raw`Beim Atom ist das Elektron in drei Dimensionen eingesperrt, daher braucht es drei „Hausnummern“ für die Welle: Wie weit draußen (**n**), welche Form (**ℓ**), wie im Raum ausgerichtet (**m**). Dazu kommt der Spin mit zwei Möglichkeiten.`,
String.raw`Quantenzahlen [[c:33]]:

- **Hauptquantenzahl** $n=1,2,3,\dots$: Energie $\varepsilon_n=-13{,}6\,\text{eV}/n^2$ und Größe
- **Drehimpuls** $\ell=0,\dots,n-1$ (s, p, d, f): Form
- **magnetisch** $m=-\ell,\dots,+\ell$: Orientierung
- **Spin** $m_s=\pm\tfrac12$

Zustände pro Schale: $n^2$, mit Spin $2n^2$.

**Wellenfunktion** $\psi_{n\ell m}=R_{n\ell}(r)\,Y_{\ell m}(\vartheta,\varphi)$ [[c:34-38]]: radialer Teil mal Winkelteil. Der Radialteil hat **$n-\ell-1$ Knoten** [[c:39]].

**Wichtig zu trennen:** $|\psi|^2$ ist die Dichte an einem *Punkt*. $r^2R^2$ ist die Wahrscheinlichkeit, das Elektron im *Abstand* $r$ zu finden. Für 1s ist die Dichte am Kern maximal, der wahrscheinlichste Abstand aber $a_0=0{,}53$ Å.

!> Auf [[c:38]] sind die Beschriftungen „2(p), 3(d)“ irreführend: Dargestellt sind Funktionen mit $\ell=0$.`,
String.raw`**Woher die Knoten kommen:** Zustände verschiedener Energie müssen orthogonal sein. Damit das Überlappintegral verschwindet, muss die höhere Funktion ihr Vorzeichen wechseln. Mehr Knoten bedeuten stärkere Krümmung, also mehr kinetische Energie. Dieselbe Regel gilt für die Saite, das 1D-Metall und die Molekülorbitale.

**Entartung:** Beim H-Atom hängt $\varepsilon$ nur von $n$ ab. Das ist eine Besonderheit des reinen $1/r$-Potentials. Bei mehreren Elektronen schirmen die inneren den Kern ab. s-Elektronen kommen näher an den Kern (kein Zentrifugalterm) und spüren mehr Ladung, daher $\varepsilon_{ns}<\varepsilon_{np}<\varepsilon_{nd}$.

Der Spin folgt nicht aus der Schrödingergleichung, er kommt aus der relativistischen Dirac-Gleichung. Siehe Notiz [[n0411:7]].`],
z: [["4.3", "Auffüllen ergibt das Periodensystem"], ["4.7", "Orbitale überlappen → kovalente Bindung"], ["6.8", "LCAO im Kristall"]] },
{ id: "4.3", t: "Periodensystem: das Pauli-Prinzip bei der Arbeit", slides: "c:40-46", k: "Volle Schalen sind träge. Die wenigen Außenelektronen machen Chemie und Leitfähigkeit.", L: [
String.raw`Elektronen besetzen Plätze wie Leute ein Theater: von vorne nach hinten, pro Platz nur eine Person (Pauli). Wer in einer vollen Reihe sitzt, ist zufrieden. Interessant sind die in der letzten, angefangenen Reihe: Sie sind beweglich.`,
String.raw`**Pauli-Prinzip:** Kein Zustand (mit allen vier Quantenzahlen) wird doppelt besetzt. Aufgefüllt wird nach steigender Energie. Das ergibt die Perioden [[c:40-41]].

- **Volle Schale (Edelgase):** kompakt, große Anregungsenergie, chemisch träge
- **Ein Elektron über voller Schale (Alkali):** schwach gebunden und weit ausgedehnt

**Ne gegen Na** [[c:45]]: Das 3s-Elektron von Na reicht weit über den Atomrumpf hinaus, sogar über den halben Atomabstand im Kristall. Es überlappt stark mit den Nachbarn und wird **delokalisiert**: Metall. Bei Ne überlappt kaum etwas.

**Unterscheidung Metall/Isolator über die Elektronenverteilung** [[c:42-47]]:

- Metall: Valenzelektronen über den ganzen Kristall verteilt
- Isolator: Ladung lokalisiert, an Atomen (Edelgas), an Ionen (NaCl) oder *zwischen* Atomen (Diamant)`,
String.raw`Die Unterscheidung nach Ladungsverteilung ist anschaulich, aber nicht das letzte Wort. Die strenge Antwort liefert erst das **Bändermodell**: Nicht die Beweglichkeit der einzelnen Welle entscheidet (Bloch-Wellen sind auch im Isolator delokalisiert!), sondern ob das oberste Band *voll* ist.

**Übergangsmetalle:** 3d und 4s liegen energetisch nahe beieinander. 4s wird zuerst gefüllt, weil es dem Kern nahekommt, dann erst 3d. Die d-Orbitale sind kompakter, ihre Bänder schmal, die Zustandsdichte hoch. Daraus folgen viele Eigenschaften dieser Metalle, etwa Magnetismus.

Die Trennung in **Rumpf** und **Valenzelektronen** ist die Grundannahme aller Modelle in Kapitel 5: Der Rumpf ist starr, gezählt werden nur die Valenzelektronen.`],
z: [["5.1", "Drude: nur Valenzelektronen sind frei"], ["6.6", "die Bänder liefern die strenge Antwort"]] },
{ id: "4.4", t: "Bindungstypen im Überblick", slides: "c:42-47,c:64-65", k: "Alle Bindungen sind elektrostatisch plus Quantenmechanik. Sie unterscheiden sich darin, wo die Elektronen sind.", L: [
String.raw`Vier Arten zusammenzuhalten: **kurz anziehend zappeln** (van der Waals), **Elektron verschenken** (ionisch), **Elektron teilen** (kovalent), **Elektronen in die Gemeinschaftskasse** (metallisch). Dazu das Wasserstoffatom, das sich zwischen zwei Partnern nicht entscheiden kann.`,
String.raw`- **Van der Waals** (Ne, Ar): induzierte Dipole. ~10 meV pro Paar. Ungerichtet → dichteste Packung. Sehr niedriger Schmelzpunkt.
- **Ionisch** (NaCl): Coulomb zwischen Ionen. Mehrere eV pro Ionenpaar. Ungerichtet, aber abwechselnde Ladungen. Spröde, Isolator, hoher Schmelzpunkt.
- **Kovalent** (Diamant, Si): gemeinsames Elektronenpaar. Mehrere eV. **Gerichtet** → offene Strukturen. Hart, Isolator oder Halbleiter.
- **Metallisch** (Na, Cu): delokalisierte Elektronen. ~1 bis einige eV pro Atom. Ungerichtet → dichte Packung, **verformbar**, leitend [[c:64]].
- **Wasserstoffbrücke** (Eis, KH₂PO₄): ~100 meV. Gerichtet [[c:65]].

**Gemeinsames Grundbild:** Immer eine Anziehung, die weit reicht, und eine sehr steile Abstoßung bei Überlapp voller Schalen (**Pauli**). Der Gleichgewichtsabstand liegt dort, wo sich beide Kräfte aufheben.

**Struktur ↔ Eigenschaft:** Verschiebt man im Metall eine Ebene, bleibt die Umgebung ähnlich: duktil. Im Ionenkristall kommen gleichnamige Ladungen übereinander: Bruch.`,
String.raw`Reine Typen sind Grenzfälle. GaAs oder GaN sind kovalent mit ionischem Anteil. Graphit ist in der Ebene kovalent, zwischen den Ebenen van-der-Waals-gebunden. Übergangsmetalle haben zusätzlich zur metallischen eine teilweise kovalente Bindung über d-Elektronen, daher ihre hohen Schmelzpunkte.

**Größenordnungen gegen $k_BT$** (25 meV bei Raumtemperatur) erklären viel: Edelgaskristalle schmelzen weit unter 0 °C, Wasserstoffbrücken können bei Raumtemperatur laufend brechen und sich neu bilden (Wasser, DNA), kovalente und ionische Kristalle bleiben fest.`],
z: [["1.5", "Bindung bestimmt die Struktur"], ["1.7", "Duktilität über Versetzungen"]] },
{ id: "4.5", t: "Van der Waals und Lennard-Jones", slides: "c:48-53", w: ["lj"], k: "Anziehung ∝ −1/R⁶ durch induzierte Dipole, Abstoßung durch das Pauli-Prinzip.", L: [
String.raw`Auch neutrale Atome sind nie ganz ruhig: Die Elektronenwolke schwankt und ist kurz links dichter als rechts. Der Nachbar passt sich an, und schon ziehen sich beide ein klein wenig an. Kommen sie sich zu nahe, wollen Elektronen denselben Platz, und das verbietet Pauli.`,
String.raw`**Anziehung in drei Schritten** [[c:48-50]]:

1. Zufälliger Dipol $p_1$ im Atom 1 erzeugt ein Feld $\propto p_1/R^3$.
2. Das Feld induziert in Atom 2 einen Dipol $p_2\propto\alpha\,p_1/R^3$.
3. Wechselwirkungsenergie $\propto -p_1p_2/R^3\propto-\dfrac1{R^6}$

**Abstoßung** [[c:51]]: Überlappen volle Schalen, müssten Elektronen in höhere Zustände ausweichen. Das kostet viel Energie.

**Lennard-Jones-Potential** [[c:52]]:

$$V(R)=4\epsilon\left[\left(\frac\sigma R\right)^{12}-\left(\frac\sigma R\right)^6\right],\quad R_0=2^{1/6}\sigma\approx1{,}12\,\sigma,\quad V(R_0)=-\epsilon$$

Im fcc-Kristall summiert man über alle Paare [[c:53]]: Gleichgewichtsabstand $r_0=1{,}09\,\sigma$ und Bindungsenergie $-8{,}6\,\epsilon$ pro Atom.

> Vergleich: vdW ist immer da, spielt aber keine Rolle, sobald Coulomb-Kräfte wirken [[n0911:11]].`,
String.raw`**Warum $\langle p_1\rangle=0$, aber $\langle p_1^2\rangle\neq0$ genügt:** Die Energie ist proportional zu $p_1^2$, ihr Mittelwert verschwindet also nicht. Es sind quantenmechanische Nullpunktsschwankungen, der Effekt existiert auch bei $T=0$.

Der Exponent 12 hat **keine** tiefe Begründung. Er ist rechnerisch bequem ($1/R^{12}=(1/R^6)^2$), physikalisch wäre ein exponentieller Abfall ($e^{-R/\rho}$) besser.

**Warum $-8{,}6\,\epsilon$ und nicht $-6\,\epsilon$?** 12 Nachbarn geben $12/2=6$ Bindungen pro Atom. Der Rest kommt von weiter entfernten Atomen: Gittersumme $A_6=14{,}45$ statt 12. Bei der kurzreichweitigen Abstoßung ist $A_{12}=12{,}13$, dort zählen nur die nächsten Nachbarn. Darum rückt der Kristall auch etwas zusammen ($1{,}09\,\sigma$ statt $1{,}12\,\sigma$).`],
z: [["4.6", "gleiches Schema mit Coulomb-Anziehung"], ["1.5", "Edelgase kristallisieren dichtest gepackt"]] },
{ id: "4.6", t: "Ionische Bindung und Madelung-Konstante", slides: "c:54-57", k: "Ionisieren kostet zuerst Energie. Erst die Coulomb-Anziehung im Kristall zahlt sie zurück.", L: [
String.raw`Ein Elektron von Na zu Cl zu schieben kostet zunächst Energie. Das ist ein Kredit. Rücken die entgegengesetzt geladenen Ionen zusammen, bekommt man viel mehr zurück. Im Kristall hat jedes Ion viele Partner und ein paar Gegner. Wie viel unterm Strich bleibt, sagt die **Madelung-Konstante**.`,
String.raw`**Energiebilanz** (Beispiel RbBr) [[c:54]]:

- Rb ionisieren: $+4{,}177$ eV
- Elektron an Br anlagern: $-3{,}364$ eV
- Kosten: $+0{,}813$ eV
- Coulomb-Gewinn: $-e^2/4\pi\varepsilon_0R$, ab etwa $R<18$ Å lohnt es sich

**Im Kristall** [[c:56-57]] summiert man über alle Ionen:

$$E_{\text{Coulomb}}=-\alpha\,\frac{e^2}{4\pi\varepsilon_0R},\qquad \alpha_{\text{NaCl}}=1{,}7476$$

$\alpha$ hängt **nur von der Geometrie** ab. $\alpha>1$ heißt: Der Kristall ist günstiger als das einzelne Ionenpaar. Dazu kommt die Pauli-Abstoßung $\propto1/R^m$ mit $m\approx6$–$10$.

**Eigenschaften folgen direkt:** abgeschlossene Schalen → keine freien Elektronen → Isolator, durchsichtig. Starke Bindung → hoher Schmelzpunkt. Gleichnamige Ladungen beim Verschieben → spröde.

Aus Gitterabständen gewinnt man **Ionenradien**, die sich gut addieren [[c:55]].`,
String.raw`**Die Summe ist heikel:** Für eine 1D-Kette ist $\alpha=2\left(1-\tfrac12+\tfrac13-\dots\right)=2\ln2\approx1{,}386$. In 3D konvergiert die Reihe nur bedingt: $6-\tfrac{12}{\sqrt2}+\tfrac8{\sqrt3}-\dots$, das Ergebnis hängt von der Reihenfolge ab. Physikalisch sinnvoll summiert man über möglichst neutrale Bereiche.

**Gesamtenergie im Gleichgewicht:** Mit $E=-\frac{\alpha e^2}{4\pi\varepsilon_0R}+\frac{B}{R^m}$ und $dE/dR=0$:

$$E(R_0)=-\frac{\alpha e^2}{4\pi\varepsilon_0R_0}\left(1-\frac1m\right)$$

Die Abstoßung nimmt also nur etwa 10–15 % der Coulomb-Energie weg. Den Exponenten $m$ bestimmt man aus der Kompressibilität.

Für NaCl: $\frac{e^2}{4\pi\varepsilon_0R_0}=14{,}4/2{,}82\approx5{,}1$ eV, mal 1,75 rund 8,9 eV, minus Abstoßung etwa 8 eV pro Ionenpaar (bezogen auf freie Ionen).`],
z: [["1.5", "NaCl- und CsCl-Struktur"], ["4.5", "Reichweite im Vergleich zu van der Waals"]] },
{ id: "4.7", t: "Kovalente Bindung: LCAO am H₂⁺", slides: "c:58-63", w: ["h2"], k: "Zwei Atomzustände spalten in bindend (Ladung in der Mitte) und antibindend (Knoten) auf.", L: [
String.raw`Ein Elektron, zwei Kerne: Hält es sich in der Mitte auf, zieht es beide Kerne zu sich, wie ein Kind, das zwei Eltern an der Hand hält. Das ist die Bindung. Es gibt auch die Gegenvariante, in der die Mitte leer bleibt. Dann stoßen sich die Kerne ab.`,
String.raw`**LCAO** = Linearkombination von Atomorbitalen [[c:59-61]]:

$$\psi_{s,a}=\frac{1}{\sqrt{2(1\pm S_{AB})}}\,(\varphi_A\pm\varphi_B)$$

- **bindend** ($+$): Ladung zwischen den Kernen *erhöht*, Energie abgesenkt
- **antibindend** ($-$): **Knoten** in der Mitte, Energie angehoben

Warum sinkt die Energie? Das Elektron profitiert von beiden Kernen und bekommt mehr Platz (geringere kinetische Energie).

In den bindenden Zustand passen **zwei Elektronen** mit entgegengesetztem Spin. Daher das „Elektronenpaar“. Bei He₂ müsste man auch den antibindenden Zustand füllen: keine Bindung.

**Zwei Näherungen für H₂** [[c:62-63]]:

- **Molekülorbital (MO):** Beide Elektronen im selben Orbital. *Über*schätzt ionische Anteile (beide am selben Atom).
- **Heitler-London:** Je ein Elektron pro Atom. *Unter*schätzt sie.

> **Der wichtigste Ausblick:** 2 Atome → 2 Niveaus. $N$ Atome → $N$ Niveaus = **Band**.`,
String.raw`Mit $H_{AA}=\langle\varphi_A|H|\varphi_A\rangle$ und $H_{AB}=\langle\varphi_A|H|\varphi_B\rangle$:

$$\varepsilon_{s,a}=\frac{H_{AA}\pm H_{AB}}{1\pm S_{AB}}$$

Weil im Nenner $1-S$ steht, wird der antibindende Zustand **stärker angehoben** als der bindende abgesenkt. Darum ist He₂ nicht nur ungebunden, sondern abstoßend. Das ist die Pauli-Abstoßung in Molekülsprache.

Die Austauschwechselwirkung erscheint bei Heitler-London: Der Singulettzustand (Spins antiparallel) hat eine symmetrische Ortsfunktion und bindet, das Triplett nicht. Die Energiedifferenz ist rein elektrostatisch, sieht aber aus wie eine Kopplung der Spins. Das wird beim **Magnetismus** wichtig.

Beim Kohlenstoff mischen 2s und 2p zu vier **sp³-Hybridorbitalen** im Tetraederwinkel (109,5°): Daraus folgt die Diamantstruktur. Bei sp² (120°) bleibt ein p-Orbital übrig, dessen delokalisierte Elektronen Graphen leitfähig machen.`],
z: [["6.8", "LCAO für N Atome ergibt Bänder"], ["1.5", "Diamantstruktur"]] },
{ id: "4.8", t: "Metallische Bindung und Wasserstoffbrücke", slides: "c:64-65", k: "Delokalisierung senkt die kinetische Energie. Das hält ein Metall zusammen.", L: [
String.raw`Im Metall gibt jedes Atom seine Außenelektronen in einen gemeinsamen Topf. Die Elektronen bekommen viel mehr Platz, und eine Welle mit mehr Platz ist entspannter. Der „Elektronensee“ ist der Klebstoff zwischen den positiven Rümpfen.`,
String.raw`**Metallische Bindung** [[c:64]]: Die Valenzelektronen überlappen so stark, dass sie sich über den ganzen Kristall verteilen.

- **Warum bindend?** Große Aufenthaltsräume bedeuten lange Wellen, also kleine kinetische Energie ($\varepsilon=\hbar^2k^2/2m$).
- **Ungerichtet:** dichte Packungen (fcc, hcp, bcc)
- **Folgen:** elektrische und thermische Leitfähigkeit, Glanz, Verformbarkeit

**Wasserstoffbrücke** [[c:65]]: Ein Proton, das an ein stark elektronegatives Atom (O, N, F) gebunden ist, wird von einem zweiten angezogen. Stärke ~100 meV, gerichtet. Beispiele: Eis und **KH₂PO₄** (KDP).`,
String.raw`Die metallische Bindung ist eigentlich eine „ungesättigte“ kovalente: Es gibt mehr Nachbarn als Elektronenpaare, daher teilen sich alle Nachbarn die Elektronen. Im Bandbild: Nur die untere, *bindende* Hälfte des Bandes ist besetzt. Darum sind Metalle mit halbvollem d-Band (W, Mo) am stärksten gebunden und schmelzen am höchsten.

In **KH₂PO₄** hat das Proton zwischen zwei Sauerstoffatomen zwei gleichwertige Plätze (Doppelmuldenpotential). Bei hoher Temperatur ist es über beide verteilt, unterhalb von etwa 122 K ordnen sich alle: Der Kristall wird **ferroelektrisch**. Das könnte im noch kommenden Teil der Vorlesung wichtig werden.`],
z: [["5.1", "das freie Elektronengas ist dieses Modell zu Ende gedacht"], ["3.4", "KDP-Züchtung"]] }],
summary: ["Freies Elektron: $\\psi=\\frac1{\\sqrt L}e^{ikx}$, $\\varepsilon=\\hbar^2k^2/2m$, periodische Randbedingung → $k=2\\pi n/L$.", "Wasserstoff: $n,\\ell,m,s$; radiale Knoten $n-\\ell-1$; $2n^2$ Zustände pro Schale.", "Pauli-Prinzip + Auffüllen = Periodensystem. Ausgedehnte Valenzelektronen → Metall.", "Bindung = langreichweitige Anziehung + steile Pauli-Abstoßung.", "Van der Waals $\\propto-1/R^6$ (meV), ionisch mit Madelung-Konstante (eV), kovalent gerichtet (eV), metallisch delokalisiert.", "LCAO: 2 Atome → bindend/antibindend, $N$ Atome → Band."],
oral: [
{ q: "Lösen Sie die Schrödingergleichung für ein freies Elektron in einem 1D-Metall der Länge L.", f: ["Warum periodische Randbedingungen?", "Was passiert mit den Zuständen, wenn L wächst?", "Wo befindet sich das Elektron?"], p: ["Gleichung mit V = 0 aufschreiben", "ebene Welle als Ansatz, ε = ħ²k²/2m", "Normierung 1/√L", "ψ(x+L) = ψ(x) → k = 2πn/L", "|ψ|² konstant: delokalisiert"] },
{ q: "Welche Bindungstypen gibt es, und wie hängen sie mit Eigenschaften zusammen?", f: ["Warum ist NaCl spröde, Kupfer aber duktil?", "Welche Energien sind typisch?"], p: ["vdW, ionisch, kovalent, metallisch, H-Brücke", "Lage der Elektronen je Typ", "Größenordnungen (meV oder eV)", "gerichtet/ungerichtet → Struktur"] },
{ q: "Erklären Sie die kovalente Bindung am H₂⁺-Molekül.", f: ["Warum gibt es kein He₂?", "Was passiert bei N Atomen?"], p: ["Linearkombination ± der Atomorbitale", "bindend: Ladung zwischen den Kernen", "antibindend: Knoten in der Mitte", "Aufspaltung wächst mit Überlapp, Ausblick Bänder"] },
{ q: "Warum halten Edelgaskristalle überhaupt zusammen?", f: ["Woher kommt der Exponent 6?", "Warum gibt es eine Abstoßung?"], p: ["fluktuierende, induzierte Dipole", "zweimal 1/R³ ergibt 1/R⁶", "Pauli-Abstoßung bei vollen Schalen", "Lennard-Jones skizzieren, Minimum erklären"] },
{ q: "Was hat das Periodensystem mit der Leitfähigkeit zu tun?", f: ["Vergleichen Sie Ne und Na.", "Reicht dieses Bild für eine strenge Unterscheidung?"], p: ["Pauli-Prinzip und Schalen", "Valenzelektronen und Rumpf", "Ausdehnung des 3s-Elektrons in Na, Überlapp", "strenge Antwort erst mit Bändern"] }],
mc: [
{ q: "Der 1D-Kristall wird doppelt so lang. Was geschieht mit den erlaubten k-Werten?", o: ["Sie liegen halb so weit auseinander", "Sie liegen doppelt so weit auseinander", "Ihr Abstand bleibt genau gleich"], c: 0, e: "Δk = 2π/L. Im makroskopischen Kristall liegen sie deshalb praktisch kontinuierlich." },
{ q: "Wo hält sich ein Elektron im Zustand ψ = e^{ikx}/√L auf?", o: ["Bevorzugt an den Wellenbergen von Re ψ", "Überall mit gleicher Wahrscheinlichkeit", "Bevorzugt in der Mitte der Länge L"], c: 1, e: "|ψ|² = 1/L ist konstant. Der Realteil ist nicht messbar." },
{ q: "Wie viele radiale Knoten hat ein 3p-Orbital?", o: ["Keinen, weil ℓ größer als null ist", "Zwei, weil n − 1 gleich zwei ist", "Einen, weil n − ℓ − 1 gleich eins ist"], c: 2, e: "n = 3, ℓ = 1: 3 − 1 − 1 = 1." },
{ q: "Woher kommt die Abstoßung im Lennard-Jones-Potential hauptsächlich?", o: ["Aus dem Pauli-Prinzip beim Überlapp voller Schalen", "Aus der Gravitation zwischen den schweren Kernen", "Aus der Abstoßung fluktuierender Dipole"], c: 0, e: "Volle Schalen dürfen nicht überlappen, ohne dass Elektronen in höhere Zustände ausweichen." },
{ q: "Was gibt die Madelung-Konstante an?", o: ["Die Stärke der Pauli-Abstoßung im Ionenkristall", "Die geometrische Summe aller Coulomb-Beiträge im Kristall", "Die Zahl der nächsten Nachbarn eines Ions im Kristall"], c: 1, e: "Sie hängt nur von der Struktur ab, nicht von der Ionensorte. NaCl: 1,7476." },
{ q: "Was unterscheidet den antibindenden vom bindenden Zustand?", o: ["Er enthält immer mehr Elektronen als der bindende", "Er existiert nur bei Molekülen mit schweren Atomen", "Er hat einen Knoten zwischen den Kernen und höhere Energie"], c: 2, e: "φA − φB verschwindet in der Mitte. Dort fehlt die Ladung, die die Kerne zusammenhielte." }] });
