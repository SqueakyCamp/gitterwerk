(window.CH ??= []).push({ id: 7, title: "Elektronendynamik und Halbleiter", short: "Dynamik & Halbleiter",
intro: "Die Bänder stehen, jetzt bewegen sich die Elektronen darin. Aus Steigung und Krümmung von ε(k) werden Geschwindigkeit und Masse. Und aus fehlenden Elektronen werden positive Löcher.",
sections: [
{ id: "7.1", t: "Sommerfeld und Bloch im Vergleich", slides: "f:2-3", k: "Alles, was beim freien Elektron aus k²/2m folgt, folgt beim Bloch-Elektron aus ε_n(k).", L: [
String.raw`Auf freiem Feld bestimmt nur dein Schwung, wie schnell du bist. In einer Stadt bestimmt es der Straßenplan. Die Bandstruktur $\varepsilon_n(k)$ ist dieser Plan: Aus ihr liest man ab, wie sich ein Elektron bewegen kann.`,
String.raw`Die zentrale Gegenüberstellung [[f:2]]:

- **Quantenzahlen:** frei $\vec k$ · Bloch $n,\vec k$ ($n$ = Bandindex)
- **Bedeutung von $\hbar\vec k$:** Impuls · **Kristallimpuls**
- **Bereich von $\vec k$:** ganzer $k$-Raum · eine primitive Zelle (1. BZ)
- **Energie:** $\hbar^2k^2/2m$ · $\varepsilon_n(\vec k)$, periodisch in $\vec G$
- **Geschwindigkeit:** $\hbar\vec k/m$ · $\vec v_n=\frac1\hbar\nabla_k\varepsilon_n(\vec k)$
- **Wellenfunktion:** ebene Welle · Bloch-Funktion $e^{i\vec k\vec x}u_{n\vec k}(\vec x)$

> Die rechte Spalte enthält die linke als Spezialfall: Setz $\varepsilon=\hbar^2k^2/2m$ ein, und du bekommst Sommerfeld zurück.

**Gemeinsam bleibt:** unabhängige Elektronen, Pauli-Prinzip, Fermi-Dirac-Statistik.`,
String.raw`**Bemerkenswert an $v_n=\nabla_k\varepsilon_n/\hbar$:** Ein Elektron in einem Bloch-Zustand hat eine *zeitlich konstante* mittlere Geschwindigkeit, obwohl es ständig mit den Ionen wechselwirkt. Drudes Vorstellung vom Anstoßen an Ionen ist damit widerlegt.

Beweisidee: Ableiten der Schrödingergleichung für $u_{nk}$ nach $k$ ergibt $\langle\psi|\frac{\hat p}m|\psi\rangle=\frac1\hbar\partial_k\varepsilon$ (Hellmann-Feynman).

Der Kristallimpuls $\hbar k$ ist nicht $m\langle v\rangle$. An der Zonengrenze ist $\hbar k=\hbar\pi/a$, aber $\langle v\rangle=0$. Der wahre Impuls des Elektrons ist dort im Mittel null.`],
z: [["5.6", "Sommerfeld"], ["6.1", "Bloch-Theorem"]] },
{ id: "7.2", t: "Elektron als Wellenpaket", slides: "f:4-7", w: ["paket"], k: "Schmal in k bedeutet breit im Ort. Das Paket läuft mit v_g = dω/dk.", L: [
String.raw`Eine einzelne Welle ist überall und bewegt nichts Greifbares. Überlagert man viele ähnliche, entsteht ein Paket, das man verfolgen kann, wie eine Gruppe von Radfahrern. Sind alle ungefähr gleich schnell, bleibt die Gruppe beisammen. Fahren sie sehr verschieden, zieht sie sich auseinander.`,
String.raw`**Wellenpaket** [[f:4-7]]: Überlagerung von Wellen um ein mittleres $k_0$:

$$\Psi(x,t)=\int a(k)\,e^{i[kx-\varepsilon(k)t/\hbar]}\,dk$$

- **Phasengeschwindigkeit** $\omega/k$: Tempo der einzelnen Wellenberge
- **Gruppengeschwindigkeit** $v_g=\dfrac{d\omega}{dk}=\dfrac1\hbar\dfrac{d\varepsilon}{dk}$: Tempo der Einhüllenden, also des **Elektrons**
- **Unschärfe:** $\delta x\,\delta k\ge\tfrac12$
- **Dispersion:** $\varepsilon\propto k^2$, Teile mit größerem $k$ sind schneller, das Paket **zerfließt**

**Gültigkeitsbereich des semiklassischen Bilds:**

$$a\;\ll\;\delta x\;\ll\;\text{Skala der äußeren Felder}$$

Das Paket muss viele Zellen umfassen (damit $k$ innerhalb der BZ scharf ist), aber klein sein gegen die Strecke, auf der sich Felder ändern, und gegen die freie Weglänge.`,
String.raw`**Gauß-Paket:** $\delta x(t)=\delta x_0\sqrt{1+\left(\frac{\hbar t}{2m\,\delta x_0^2}\right)^2}$. Ein anfangs schmales Paket zerfließt *schneller*, weil es ein breites $k$-Spektrum enthält.

**Chirp** [[n1612:6]]: Nach einiger Zeit sind die kurzen Wellen vorne, die langen hinten. Im Widget sieht man das an den unterschiedlichen Abständen der Wellenberge.

Zerfließen kommt von der **Krümmung** $d^2\varepsilon/dk^2$. Bei linearer Dispersion (Licht im Vakuum, Graphen nahe den Dirac-Punkten in Laufrichtung) bleibt das Paket in Form.

$\delta x\gg a$ ist gleichbedeutend mit $\delta k\ll2\pi/a$. Das ist genau die Reziprozität aus Kapitel 2.`],
z: [["4.1", "stationäre Zustände bewegen sich nicht"], ["2.1", "Reziprozität"]] },
{ id: "7.3", t: "Semiklassische Bewegungsgleichungen", slides: "f:8", k: "Das Feld ändert k. Die Bandstruktur übersetzt k in Geschwindigkeit.", L: [
String.raw`Das Feld schiebt das Elektron nicht direkt durch den Raum, sondern über die Landkarte der Wellenvektoren. Wie schnell es dabei im echten Raum ist, sagt die Steigung der Landschaft an der jeweiligen Stelle. Über die Kuppe hinweg kann es sogar rückwärts laufen, obwohl die Kraft gleich bleibt.`,
String.raw`$$\boxed{\dot{\vec x}=\frac1\hbar\nabla_k\varepsilon_n(\vec k)},\qquad \boxed{\hbar\dot{\vec k}=-e\left(\vec E+\vec v_n\times\vec B\right)}$$

[[f:8]] **Aufgabenteilung:**

- Gitterpotential → *quantenmechanisch*, steckt vollständig in $\varepsilon_n(\vec k)$
- äußere Felder → *klassisch*, ändern $\vec k$

**Annahmen:** Der Bandindex $n$ bleibt erhalten (keine Bandübergänge). Die Felder sind räumlich und zeitlich langsam veränderlich.

**Was daraus folgt:**

- Im $E$-Feld wandern *alle* $\vec k$ gleichmäßig. Beim Zonenrand tritt das Elektron auf der anderen Seite wieder ein.
- Im $B$-Feld bewegt sich $\vec k$ auf Linien **konstanter Energie** (die Lorentzkraft leistet keine Arbeit).`,
String.raw`**Bloch-Oszillation:** Ohne Stöße läuft $k$ immer wieder durch die ganze Zone, $v(k)$ wechselt periodisch das Vorzeichen. Ein **konstantes** Feld erzeugt also eine **Wechselbewegung**, Periode $T=h/(eEa)$. In normalen Metallen kommt ein Stoß lange vorher: Bei $E=10^2$ V/m und $a=3$ Å wäre $T\approx10^{-7}$ s, aber $\tau\approx10^{-14}$ s. In künstlichen Übergittern mit großem $a$ wurde der Effekt beobachtet.

**Grenzen des Modells:** Bei sehr starken Feldern tunneln Elektronen durch kleine Lücken ins nächste Band (Zener-Durchbruch). Licht mit $\hbar\omega\ge E_g$ macht Bandübergänge, das beschreibt das Modell nicht.

Im Magnetfeld umrundet das Elektron geschlossene Bahnen auf der Fermi-Fläche. Die Umlauffrequenz liefert die effektive Masse (Zyklotronresonanz) [[f:12]].`],
z: [["5.2", "Drude-Gleichung für p"], ["6.4", "periodisches Schema: kein Sprung am Rand"]] },
{ id: "7.4", t: "Gruppengeschwindigkeit und effektive Masse", slides: "f:10-12", w: ["dynamik"], k: "Steigung des Bands = Geschwindigkeit. Krümmung = 1/effektive Masse.", L: [
String.raw`Schieb einen Einkaufswagen im Wasser: Er fühlt sich schwerer an, obwohl er gleich viel wiegt. Die Umgebung ändert, wie er reagiert. Die **effektive Masse** fasst alle Kräfte des Gitters in eine einzige Zahl zusammen. Sie kann klein, riesig oder sogar negativ sein: Dann reagiert das Elektron genau verkehrt herum.`,
String.raw`**Ableitung in drei Zeilen** [[f:10]]:

$$v=\frac1\hbar\frac{d\varepsilon}{dk}\;\Rightarrow\;\dot v=\frac1\hbar\frac{d^2\varepsilon}{dk^2}\dot k=\underbrace{\frac1{\hbar^2}\frac{d^2\varepsilon}{dk^2}}_{1/m^*}F$$

$$\boxed{\frac1{m^*}=\frac1{\hbar^2}\frac{d^2\varepsilon}{dk^2}}$$

**Ablesen aus dem Band** [[f:11]]:

- **Bandunterkante:** nach oben gekrümmt, $m^*>0$
- **Wendepunkt:** Geschwindigkeit maximal, $1/m^*=0$
- **Bandoberkante:** nach unten gekrümmt, $m^*<0$. Das Feld macht das Elektron langsamer, weil das Gitter mehr Impuls zurückgibt, als das Feld liefert.
- **Schmales, flaches Band:** große $|m^*|$
- **Zonengrenze:** $v=0$ (stehende Welle)

**Messung** [[f:12]]: spezifische Wärme, Zyklotronresonanz, ARPES.

!> In der Zusammenfassung [[f:19]] fehlt bei der Gruppengeschwindigkeit der Faktor $1/\hbar$.`,
String.raw`**In 3D ein Tensor:** $\left(\frac1{m^*}\right)_{ij}=\frac1{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\partial k_j}$. Beschleunigung und Kraft müssen dann nicht parallel sein. Bei Silizium sind die Flächen konstanter Energie Ellipsoide mit $m_l=0{,}98\,m$ und $m_t=0{,}19\,m$.

**Verbindung zur Lücke:** Aus dem Zwei-Moden-Modell folgt an der Zonengrenze

$$\frac{m}{m^*}=1\pm\frac{2\varepsilon^0_{G/2}}{|V_G|}$$

Kleine Lücke → kleine effektive Masse. Das obere Vorzeichen gilt für das obere Band.

**Verbindung zu LCAO:** $m^*=\hbar^2/(2\gamma a^2)$. Wenig Überlapp → schwer.

Das Vorzeichen $\pm$ in der Definition auf [[f:10]] ist Konvention: Mit $+$ für elektronenartige und $-$ für lochartige Bereiche bleibt die Masse der *Löcher* positiv.`],
z: [["6.3", "stehende Wellen am Zonenrand"], ["6.8", "m* aus dem Überlapp"], ["5.9", "m* aus der Wärmekapazität"]] },
{ id: "7.5", t: "Volle Bänder leiten nicht: Löcher", slides: "f:9,f:20", w: ["dynamik"], k: "Σ v = 0 im vollen Band, mit und ohne Feld. Ein fehlendes Elektron wirkt wie eine positive Ladung.", L: [
String.raw`In einer vollen Sesselreihe, in der alle gleichzeitig einen Platz weiterrücken (der Letzte geht zum Anfang), sieht die Reihe nachher genau gleich aus. Es ist nichts passiert. Fehlt aber eine Person, wandert die **Lücke**. Und es ist viel einfacher, eine Lücke zu verfolgen als tausend Leute.`,
String.raw`**Warum kein Strom?** [[f:9]] Bänder sind symmetrisch: $\varepsilon(\vec k)=\varepsilon(-\vec k)$, also $\vec v(-\vec k)=-\vec v(\vec k)$. Im vollen Band ist zu jedem Zustand auch der entgegengesetzte besetzt:

$$\vec j=-e\int_{\text{1. BZ}}\frac{2\,d^3k}{(2\pi)^3}\,\vec v(\vec k)=0$$

**Auch mit Feld:** Alle $k$ wandern, aber was rechts hinausgeht, kommt links herein. Das Band bleibt voll. Dasselbe gilt für den Wärmestrom.

**Teilgefülltes Band:** Ohne Feld symmetrisch → kein Strom. Mit Feld verschiebt sich die Verteilung um $\delta k$, die Symmetrie ist weg → **Strom**.

**Löcher:** Fehlt im vollen Band *ein* Elektron bei $\vec k_e$, gilt

$$\vec j=0-(-e)\,\vec v(\vec k_e)=+e\,\vec v(\vec k_e)$$

Das fast volle Band verhält sich wie **ein positives Teilchen** [[n1412:1]]. Ladung $+e$, Masse $m_h=-m^*_e>0$ (weil an der Oberkante $m^*_e<0$).

> **Hier löst sich das Hall-Rätsel aus Kapitel 5:** Positives $R_H$ heißt, dass lochartige Bereiche der Fermi-Fläche dominieren.`,
String.raw`**Eigenschaften des Lochs** im Vergleich zum fehlenden Elektron:

- Wellenvektor $\vec k_h=-\vec k_e$ (volles Band hat Summe null)
- Energie $\varepsilon_h=-\varepsilon_e$ (je tiefer das fehlende Elektron, desto mehr Energie kostet das Loch)
- Geschwindigkeit $\vec v_h=\vec v_e$
- Masse $m_h=-m_e$, Ladung $+e$

Damit erfüllt es dieselben Bewegungsgleichungen wie ein positives Teilchen: $\hbar\dot{\vec k}_h=+e(\vec E+\vec v_h\times\vec B)$.

**Wichtig:** Man darf ein Band *entweder* mit Elektronen *oder* mit Löchern beschreiben, nicht beides zugleich zählen. Ein halbvolles Band kann man auf beide Arten rechnen, praktisch ist jeweils die kleinere Zahl.

Die Symmetrie $\varepsilon(\vec k)=\varepsilon(-\vec k)$ gilt auch in Kristallen *ohne* Inversionszentrum: Sie folgt (ohne Magnetfeld, Spins mitgezählt) aus der Zeitumkehr.

Der Strom mit und ohne Feld ist in den Notizen skizziert: [[n1412:4]], [[n1612:11]].`],
z: [["5.3", "positives Hall-Vorzeichen"], ["6.6", "Isolator = nur volle und leere Bänder"], ["7.8", "Löcher im Halbleiter"]] },
{ id: "7.6", t: "Streuung und Boltzmann-Gleichung", slides: "f:17-18", w: ["fermikreis"], k: "Feld verschiebt die Fermi-Kugel, Stöße holen sie zurück. Heraus kommt eine kleine, konstante Verschiebung.", L: [
String.raw`Wind drückt einen Luftballon an der Schnur zur Seite: Er kommt nicht unendlich weit, sondern bleibt schräg stehen. Der Wind ist das elektrische Feld, die Schnur sind die Stöße. Der „Ballon“ ist die ganze Fermi-Kugel, und verschoben ist sie nur um eine Winzigkeit.`,
String.raw`**Woran wird gestreut?** [[f:17]] Nur an **Abweichungen** von der Periodizität:

- **Defekte und Fremdatome:** *elastisch* (Richtung ändert sich, Energie nicht), unabhängig von $T$ → Restwiderstand
- **Phononen:** *inelastisch* (Energie $\hbar\omega$ wird ausgetauscht), nimmt mit $T$ zu
- Elektron-Elektron: meist schwach, da Pauli fast alle Endzustände blockiert

**Boltzmann-Gleichung** [[f:18]]: Bilanz aus Beschleunigung und Streuung. In Relaxationszeitnäherung, stationär und linear: Die Verteilung ist die **verschobene Fermi-Verteilung** mit $|\delta\vec k|=eE\tau/\hbar$, für Elektronen *entgegen* dem Feld.

- $\delta k\ll k_F$: Verschiebung ist winzig (etwa $10^{-5}$ und weniger).
- Verteilung ändert sich nur **nahe der Fermi-Energie**.
- Strom tragen netto nur Zustände am Rand, mit $v_F$. Darum ist $\ell=v_F\tau$.

!> Auf [[f:18]] steht $f_0(\vec k-e\vec E\tau/\hbar)$. Mit $\hbar\dot{\vec k}=-e\vec E$ von [[f:8]] und $e>0$ müsste es $+$ heißen. Prüfungssicher ist die Aussage: Die Kugel verschiebt sich um $-e\vec E\tau/\hbar$.`,
String.raw`**Zwei gleichwertige Bilder für den Strom:** (a) *Alle* Elektronen driften langsam: $j=nev_D$. (b) *Wenige* Elektronen am Rand laufen mit $v_F$ unkompensiert. Beide geben $\sigma=ne^2\tau/m$. Bild (b) sagt, was physikalisch passiert, und verallgemeinert auf Bänder: $\sigma\propto D(\varepsilon_F)\,v_F^2\,\tau$. Gute Leiter brauchen also nicht nur viele Elektronen, sondern schnelle Zustände an der Fermi-Fläche und wenig Streuung.

**Warum stören sich die Elektronen gegenseitig so wenig?** Damit zwei streuen können, müssen beide Endzustände frei sein. Nur Elektronen in einer Schale $k_BT$ haben Platz, und das gleich zweimal: Die Rate ist $\propto(k_BT/\varepsilon_F)^2$. Bei Raumtemperatur ist das ein Faktor von etwa $10^{-4}$. Das rechtfertigt nachträglich die Annahme unabhängiger Elektronen.

Für den *elektrischen* Widerstand zählt vor allem Rückwärtsstreuung. Phononen mit kleinem $q$ ändern die Richtung kaum. Daher fällt $\rho_{ph}$ bei tiefen $T$ viel schneller als linear (Bloch: $T^5$).`],
z: [["5.2", "σ₀ und τ"], ["1.6", "Defekte streuen"], ["5.7", "Fermi-Kugel"]] },
{ id: "7.7", t: "Wie man Bänder misst: PES und ARPES", slides: "f:12-16", k: "Licht schlägt Elektronen heraus. Ihre Energie und ihr Winkel ergeben direkt ε(k).", L: [
String.raw`Wirf Bälle in ein Haus mit vielen Stockwerken und miss, wie schnell die herausfliegenden Gegenstände sind: Daraus erfährst du, aus welchem Stock sie kamen. Mit Licht statt Bällen ist das die Photoemission. Schaut man auch noch, **in welche Richtung** sie fliegen, bekommt man die ganze Bandstruktur.`,
String.raw`**Photoelektronenspektroskopie** [[f:13]], Energieerhaltung wie beim Photoeffekt:

$$\hbar\omega=\Phi_A+E_{kin}+E_b$$

$\Phi_A$ Austrittsarbeit, $E_b$ Bindungsenergie unter der Fermi-Kante. Man kennt $\hbar\omega$, misst $E_{kin}$, erhält $E_b$.

- **Kernniveaus** sind scharf und elementspezifisch → chemische Analyse (Siegbahn, Nobelpreis) [[f:14]]
- **Valenzband** zeigt die besetzte Zustandsdichte

**ARPES** (winkelaufgelöst) [[f:15-16]]: Parallel zur Oberfläche bleibt der Wellenvektor erhalten:

$$k_\parallel=\frac{\sqrt{2mE_{kin}}}{\hbar}\sin\vartheta$$

Aus Energie *und* Winkel folgt $\varepsilon(k_\parallel)$: Man **fotografiert das Band**. Auch die Fermi-Fläche wird so sichtbar.

**Grenze:** Man sieht nur **besetzte** Zustände, und nur die obersten Atomlagen, denn die Elektronen kommen nur aus rund 1 nm Tiefe heraus. Es braucht daher Ultrahochvakuum und saubere Oberflächen.`,
String.raw`**Warum bleibt nur $k_\parallel$ erhalten?** Die Oberfläche ist in ihrer Ebene periodisch (Translationssymmetrie → Erhaltungsgröße, bis auf ein $G_\parallel$), senkrecht dazu nicht. $k_\perp$ muss man über Modellannahmen für den Endzustand bestimmen. Für geschichtete, quasi zweidimensionale Materialien (Graphen, Kuprate) spielt es keine Rolle, deshalb sind sie ideale ARPES-Proben.

Der Impuls des Photons ist im UV vernachlässigbar: Bei 21 eV ist $k_{ph}\approx0{,}01\,\text Å^{-1}$, die Zone aber etwa $1\,\text Å^{-1}$ groß. Optische Übergänge sind daher im Banddiagramm **senkrecht**.

Die Linienbreite im Spektrum verrät die Lebensdauer des zurückbleibenden Lochs, also Streuprozesse. Das macht die Methode auch für Korrelationseffekte wertvoll.`],
z: [["2.5", "Oberflächenempfindlichkeit von Elektronen"], ["6.4", "Banddiagramme lesen"], ["1.3", "Symmetrie → Erhaltungsgröße"]] },
{ id: "7.8", t: "Vorschau: Halbleiter", slides: "e:32,d:18", preview: 1, w: ["halbleiter"], k: "Wenige Ladungsträger, dafür steuerbar: durch Temperatur, Licht und Dotierung.", L: [
String.raw`Ein Halbleiter ist ein Isolator mit niedriger Hürde. Ein wenig Wärme oder Licht hebt ein paar Elektronen darüber. Der Clou ist das **Dotieren**: Tauscht man eines von einer Million Atomen gegen eines mit einem Elektron mehr oder weniger, ändert sich die Leitfähigkeit um viele Größenordnungen.`,
String.raw`!> **Achtung:** Zu Halbleitern gibt es in den vorliegenden Unterlagen noch **keine eigenen Folien**. Dieser Abschnitt ist allgemeines Lehrbuchwissen als Vorbereitung. Was in der Vorlesung kommt, hat Vorrang.

**Aus den Folien bekannt:** volles Valenzband, leeres Leitungsband, kleine Lücke [[e:32]]; Hall-Messung an n-Ge [[d:18]].

**Eigenleitung (intrinsisch):** Thermische Anregung erzeugt immer *Paare*, $n=p=n_i$:

$$n_i\propto T^{3/2}\,e^{-E_g/2k_BT},\qquad \mu\approx\text{Mitte der Lücke}$$

Die **Leitfähigkeit steigt mit $T$**: genau umgekehrt wie beim Metall! Dort bleibt $n$ gleich und nur $\tau$ sinkt, hier wächst $n$ exponentiell.

**Dotierung (extrinsisch):**

- **n-Typ:** Donator (P in Si, 5 Valenzelektronen) → zusätzliches, schwach gebundenes Elektron
- **p-Typ:** Akzeptor (B in Si, 3 Valenzelektronen) → Loch

**Direkte und indirekte Lücke:** Liegen Bandmaximum und -minimum beim selben $k$ (GaAs, GaN), kann Licht direkt entstehen → LEDs. Bei Si und Ge muss ein Phonon mithelfen → schlechte Lichtquellen.`,
String.raw`**Warum $E_g/2$ im Exponenten?** Jedes Elektron kann mit jedem Loch rekombinieren: **Massenwirkungsgesetz** $n\cdot p=n_i^2\propto e^{-E_g/k_BT}$. Mit $n=p$ kommt die Wurzel, daher die Hälfte. Das Gesetz gilt auch dotiert: Mehr Elektronen bedeuten weniger Löcher.

**Warum sind Donatoren so schwach gebunden?** Wasserstoffmodell im Kristall: Coulomb-Kraft durch $\varepsilon_r$ abgeschwächt, Masse durch $m^*$ ersetzt:

$$E_D\approx13{,}6\,\text{eV}\cdot\frac{m^*/m}{\varepsilon_r^2}$$

Für Si ($\varepsilon_r=11{,}7$) einige 10 meV, also bei Raumtemperatur praktisch alle ionisiert.

**Drei Temperaturbereiche** im dotierten Halbleiter: Störstellenreserve (Donatoren teils noch besetzt), **Erschöpfung** ($n\approx N_D$, konstant), Eigenleitung.

Im Leitungsband gilt $\varepsilon-\mu\gg k_BT$. Daher darf man dort wieder **klassisch** (Boltzmann) rechnen: Das Elektronengas im Halbleiter ist verdünnt, anders als im Metall.`],
z: [["4.2", "Wasserstoffmodell"], ["1.6", "Dotieren = Substitution"], ["3.7", "blaue LED"], ["5.6", "Boltzmann-Ausläufer der Fermifunktion"]] }],
summary: ["Semiklassik: Gitter steckt quantenmechanisch in $\\varepsilon_n(k)$, äußere Felder wirken klassisch auf $k$.", "Steigung → $v=\\frac1\\hbar\\frac{d\\varepsilon}{dk}$, Krümmung → $\\frac1{m^*}=\\frac1{\\hbar^2}\\frac{d^2\\varepsilon}{dk^2}$ (kann negativ sein).", "Volle Bänder tragen keinen Strom, auch nicht mit Feld.", "Loch = fehlendes Elektron = Teilchen mit $+e$ und positiver Masse. Erklärt positives $R_H$.", "Streuung nur an Defekten (elastisch) und Phononen (inelastisch).", "ARPES misst $\\varepsilon(k_\\parallel)$ der besetzten Zustände.", "Vorschau: Im Halbleiter steigt $\\sigma$ mit $T$, weil $n$ exponentiell wächst."],
oral: [
{ q: "Wie bewegt sich ein Elektron im Kristall unter einem elektrischen Feld?", f: ["Was macht das Gitter dabei?", "Was wäre ohne jede Streuung?"], p: ["semiklassische Gleichungen", "Feld ändert k, Band gibt v", "Gitter steckt in ε(k)", "Stöße begrenzen; ohne Stöße Bloch-Oszillation"] },
{ q: "Was ist die effektive Masse, und wie kann sie negativ sein?", f: ["Wo im Band ist sie negativ?", "Was bedeutet ein flaches Band?"], p: ["Krümmung des Bands", "Herleitung über dv/dt", "Bandoberkante: negative Krümmung", "Gitter nimmt Impuls auf; schmal = schwer"] },
{ q: "Warum trägt ein volles Band keinen Strom?", f: ["Gilt das auch mit angelegtem Feld?", "Was ist ein Loch?", "Wie erklärt das den Hall-Effekt von Aluminium?"], p: ["ε(k) = ε(−k) → v antisymmetrisch", "Summe ist null", "mit Feld bleibt das Band voll", "Loch als positive Ladung, R_H > 0"] },
{ q: "Woher kommt der elektrische Widerstand eines Metalls?", f: ["Wie hängt er von T ab?", "Warum nicht vom perfekten Gitter?"], p: ["Bloch-Zustände streuen nicht am idealen Gitter", "Defekte: Restwiderstand", "Phononen: wächst mit T", "verschobene Fermi-Kugel, Relaxationszeit"] },
{ q: "Wie kann man eine Bandstruktur messen?", f: ["Welche Zustände sieht man nicht?", "Warum ist nur k∥ erhalten?"], p: ["Photoeffekt und Energiebilanz", "Winkel → k∥", "ARPES liefert ε(k)", "nur besetzte Zustände, oberflächenempfindlich"] }],
mc: [
{ q: "Wo im Band ist die Geschwindigkeit am größten?", o: ["Am Wendepunkt, wo die Steigung maximal ist", "An der Bandoberkante, wo die Energie maximal ist", "An der Zonengrenze, wo k am größten ist"], c: 0, e: "v ∝ dε/dk. Am Wendepunkt ist die Steigung maximal und 1/m* = 0." },
{ q: "Was passiert, wenn man an ein volles Band ein schwaches Feld anlegt?", o: ["Ein kleiner Strom fließt, proportional zum Feld", "Die k-Werte wandern, der Gesamtstrom bleibt null", "Alle Elektronen gehen in das nächste Band über"], c: 1, e: "Was an einem Zonenrand hinausläuft, erscheint am anderen. Das Band bleibt voll und Σv = 0." },
{ q: "Woran wird ein Bloch-Elektron gestreut?", o: ["An jedem einzelnen Ion des perfekten Gitters", "An den Netzebenen mit den kleinsten Indizes", "An Abweichungen von der Periodizität wie Phononen"], c: 2, e: "Bloch-Zustände sind Lösungen im perfekten Gitter. Nur Störungen davon führen zu Übergängen." },
{ q: "Wie verhält sich ein Loch im Magnetfeld?", o: ["Wie ein Teilchen mit positiver Ladung", "Wie ein Teilchen mit negativer Ladung", "Es spürt das Magnetfeld überhaupt nicht"], c: 0, e: "Darum ist der Hall-Koeffizient bei Löcherleitung positiv." },
{ q: "Ein Wellenpaket wird im k-Raum schmäler gemacht. Was gilt?", o: ["Es wird im Ortsraum schmäler und zerfließt schneller", "Es wird im Ortsraum breiter und zerfließt langsamer", "Seine Breite im Ortsraum ändert sich dadurch nicht"], c: 1, e: "δx·δk ≥ ½. Wenig verschiedene k bedeuten auch wenig verschiedene Geschwindigkeiten." },
{ q: "Wie ändert sich die Leitfähigkeit beim Erwärmen?", o: ["Sie steigt bei Metallen und bei Halbleitern", "Sie steigt bei Metallen und sinkt bei Halbleitern", "Sie sinkt bei Metallen und steigt bei Halbleitern"], c: 2, e: "Metall: n konstant, τ sinkt durch Phononen. Halbleiter: n wächst exponentiell (Vorschau-Stoff)." }] });
