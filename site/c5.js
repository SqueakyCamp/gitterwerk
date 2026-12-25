(window.CH ??= []).push({ id: 5, title: "Elektronische Eigenschaften von Metallen 1 (freies Elektronengas)", short: "Freies Elektronengas",
intro: "Zwei Anläufe, ein Metall zu verstehen: Drude behandelt Elektronen als klassische Kügelchen und liegt erstaunlich oft richtig. Sommerfeld ersetzt nur eine Zutat, die Statistik, und erklärt damit, warum Drude an der Wärmekapazität scheitert.",
sections: [
{ id: "5.1", t: "Das Drude-Modell und seine Annahmen", slides: "d:3-8,d:10-12", w: ["drude"], k: "Freie, unabhängige, klassische Elektronen, die alle τ einmal stoßen und dabei alles vergessen.", L: [
String.raw`Flipperkugeln auf einem schrägen Tisch: Sie sausen wild herum, stoßen ständig an und vergessen nach jedem Stoß ihre Richtung. Die Schräge (das elektrische Feld) gibt allen eine winzige gemeinsame Tendenz nach unten. Diese langsame Drift ist der Strom.`,
String.raw`**Annahmen** [[d:5-6]]:

1. **Freie Elektronen:** Zwischen Stößen kein Einfluss der Ionen.
2. **Unabhängige Elektronen:** keine Wechselwirkung untereinander.
3. **Stöße** sind kurz und ändern die Geschwindigkeit abrupt.
4. Stoßwahrscheinlichkeit pro Zeit ist $1/\tau$ (**Relaxationszeit** $\tau$).
5. Nach dem Stoß: zufällige Richtung, Tempo entsprechend der lokalen Temperatur (**thermisches Gleichgewicht durch Stöße**).

**Elektronendichte** [[d:7-8]]: $n=Z\rho N_A/A\approx(1\text{–}20)\cdot10^{22}\,\text{cm}^{-3}$, wobei $Z$ die Zahl der *Valenz*elektronen ist. Das ist rund 1000-mal dichter als ein Gas bei Normalbedingungen.

**Geschwindigkeiten** folgen klassisch der **Maxwell-Boltzmann-Verteilung** [[d:10-12]]: $\tfrac12m\langle v^2\rangle=\tfrac32k_BT$, bei 300 K also etwa $10^5$ m/s.

> Hier steckt der große Fehler. Bei dieser Dichte ist das Gas nicht klassisch, siehe [[d:27-31]].`,
String.raw`**Wann ist ein Gas klassisch?** Wenn die thermische de-Broglie-Wellenlänge viel kleiner ist als der Teilchenabstand. Bei 300 K ist $\lambda_{th}=h/\sqrt{2\pi mk_BT}\approx4{,}3$ nm für Elektronen, der Abstand aber nur etwa 0,2 nm. Die Wellen überlappen massiv, also braucht es Quantenstatistik. Für Luftmoleküle ist $\lambda_{th}$ winzig, dort ist Maxwell-Boltzmann in Ordnung.

**Stoßstatistik** [[d:15]]: Die Wahrscheinlichkeit, eine Zeit $t$ ohne Stoß zu bleiben, ist $P(t)=e^{-t/\tau}$. Die mittlere Zeit *bis zum nächsten* Stoß ist $\tau$, die mittlere Zeit *seit dem letzten* ebenfalls $\tau$. Es spielt keine Rolle, wann man zu schauen beginnt: ein Prozess ohne Gedächtnis.`],
z: [["4.3", "Rumpf und Valenzelektronen"], ["5.6", "die richtige Statistik"], ["6.1", "warum Elektronen die Ionen fast nicht spüren"]] },
{ id: "5.2", t: "Ohmsches Gesetz und Stoßzeit", slides: "d:9,d:13-16", k: "σ₀ = ne²τ/m. Ein Widerstand entsteht nur durch Stöße an Abweichungen vom perfekten Gitter.", L: [
String.raw`Ein Fallschirmspringer wird nicht immer schneller: Luftwiderstand und Schwerkraft gleichen sich aus. Genauso stellt sich im Draht eine konstante Driftgeschwindigkeit ein. Mehr Spannung bedeutet eine etwas schnellere Drift, und das ist schon das ohmsche Gesetz.`,
String.raw`**Bewegungsgleichung** des mittleren Impulses [[d:16]]:

$$\frac{d\vec p}{dt}=-\frac{\vec p}{\tau}+\vec f(t),\qquad \vec f=-e\vec E$$

Stationär ($\dot p=0$): $\vec v_D=-\dfrac{e\tau}{m}\vec E$. Mit $\vec j=-ne\vec v_D$ [[d:9]]:

$$\boxed{\vec j=\sigma_0\vec E,\qquad \sigma_0=\frac{ne^2\tau}{m}}$$

Gemessene $\sigma_0$ liefern $\tau\approx10^{-14}$–$10^{-15}$ s.

**Größenordnungen, die überraschen:** Die Drift beträgt typisch weniger als 1 mm/s, die thermischen Geschwindigkeiten liegen um Größenordnungen darüber.

**Woran stoßen die Elektronen?** [[d:13-14]] Drude dachte: an den Ionen. Das passt nicht, denn bei tiefen Temperaturen in reinen Proben wird die freie Weglänge viel größer als der Atomabstand. Der Widerstand

- **steigt mit $T$** (Gitterschwingungen) und
- hat einen **Restwert** durch Defekte und Verunreinigungen.`,
String.raw`**Matthiessen-Regel:** Unabhängige Streuprozesse addieren ihre Raten, $\frac1\tau=\frac1{\tau_{\text{Defekt}}}+\frac1{\tau_{\text{Phonon}}(T)}$. Daher $\rho(T)=\rho_0+\rho_{ph}(T)$. Bei hohen $T$ ist $\rho_{ph}\propto T$, weil die Zahl der Phononen $\propto T$ wächst.

Das Verhältnis $\rho(300\,\text K)/\rho(4\,\text K)$ (Restwiderstandsverhältnis) ist ein praktisches Maß für die Reinheit einer Probe.

**Die Auflösung kommt erst in Kapitel 6:** In einem perfekt periodischen Potential sind Bloch-Zustände *stationär*. Ein Elektron wird vom perfekten Gitter überhaupt nicht gestreut, sondern nur von Abweichungen: Phononen (elastisch gerechnet zeitabhängig verschobene Atome) und Defekten.

**Sommerfeld-Sicht auf dieselbe Formel:** $\sigma_0$ bleibt gleich, aber die relevante Geschwindigkeit ist $v_F\approx10^6$ m/s statt $10^5$ m/s. Die freie Weglänge $\ell=v_F\tau$ ist daher rund zehnmal größer, als Drude dachte.`],
z: [["1.6", "Defekte → Restwiderstand"], ["6.1", "Bloch: kein Widerstand im perfekten Gitter"], ["7.6", "Streuung und Boltzmann-Gleichung"]] },
{ id: "5.3", t: "Hall-Effekt", slides: "d:16-18", w: ["hall"], k: "Der Hall-Koeffizient verrät Vorzeichen und Dichte der Ladungsträger.", L: [
String.raw`Schiebt ein Magnetfeld die fließenden Ladungen zur Seite, sammeln sie sich an einem Rand. Dadurch entsteht quer zum Strom eine Spannung. An ihrem Vorzeichen erkennt man, *wer* da fließt: negative oder positive Ladungen.`,
String.raw`Strom in $x$, Magnetfeld in $z$. Die Lorentzkraft drückt die Träger in $y$-Richtung, bis das entstehende **Hall-Feld** sie ausgleicht: $eE_y=e v_xB$ (Beträge). Der Hall-Koeffizient [[d:17]]:

$$\boxed{R_H=\frac{E_y}{j_xB}=-\frac1{en}}$$

**Bemerkenswert:** $\tau$ kommt nicht vor. Man misst direkt **Dichte** und **Vorzeichen**.

- Alkalimetalle: gute Übereinstimmung mit einem Elektron pro Atom
- Be, Al (bei hohen Feldern) u. a.: **positives** Vorzeichen! Im Drude-Modell unerklärlich.

Die Erklärung liefert erst das Bändermodell: fast volle Bänder verhalten sich wie **positive Löcher**.

**Experiment** [[d:18]]: Hall-Messung an n-dotiertem Germanium. Halbleiter haben viel weniger Träger, darum ist der Effekt groß und bequem messbar.`,
String.raw`**Warum lenkt das Feld beide Trägersorten zur selben Seite?** Bei fester Stromrichtung bewegen sich Löcher mit und Elektronen gegen den Strom. In $q\,\vec v\times\vec B$ drehen sich $q$ *und* $\vec v$ um, das Produkt bleibt gleich. An derselben Kante sammelt sich also einmal positive und einmal negative Ladung.

Bei zwei Trägersorten gleichzeitig (Halbleiter, Halbmetalle) ist $R_H$ ein mit den Beweglichkeiten gewichteter Mittelwert. Er kann mit der Temperatur sogar das Vorzeichen wechseln.

Beweglichkeit: $\mu_e=e\tau/m$, also $\sigma=ne\mu_e$. Hall-Messung ($n$) plus Leitfähigkeit ($n\mu_e$) ergibt beide Größen getrennt.

Im Drude-Modell ist der Längswiderstand unabhängig von $B$ (kein Magnetowiderstand). Auch das stimmt in vielen Metallen nicht.`],
z: [["7.5", "Löcher erklären das positive Vorzeichen"], ["7.8", "n- und p-Halbleiter"]] },
{ id: "5.4", t: "Wechselfelder: Glanz und Plasmafrequenz", slides: "d:19-22", w: ["optik"], k: "Unter der Plasmafrequenz reflektieren Metalle, darüber werden sie durchsichtig.", L: [
String.raw`Die Elektronen im Metall sind wie eine Menschenmenge, die einer Bewegung folgt. Schwingt das Licht langsam genug, folgt sie und schirmt es ab: Das Licht wird zurückgeworfen, das Metall **glänzt**. Schwingt es zu schnell (UV), kommt die Menge nicht mehr mit, und das Licht geht durch.`,
String.raw`Mit $\vec E\propto e^{-i\omega t}$ liefert die Bewegungsgleichung [[d:19]]:

$$\sigma(\omega)=\frac{\sigma_0}{1-i\omega\tau}$$

In den Maxwell-Gleichungen wird daraus eine komplexe Dielektrizitätsfunktion [[d:20-22]]. Für $\omega\tau\gg1$:

$$\varepsilon(\omega)\approx1-\frac{\omega_p^2}{\omega^2},\qquad \boxed{\omega_p^2=\frac{ne^2}{\varepsilon_0m}}$$

- $\omega<\omega_p$: $\varepsilon<0$, der Brechungsindex ist imaginär. Die Welle dringt nur ein kurzes Stück ein, **Reflexion ≈ 100 %**.
- $\omega>\omega_p$: $\varepsilon>0$, das Metall wird **transparent**.

Typisch ist $\hbar\omega_p\approx3$–$15$ eV, also im UV. Sichtbares Licht (1,6–3,1 eV) wird daher reflektiert.

> **Zusammenhang:** Mehr Elektronen → höheres $\omega_p$. Alkalimetalle mit kleinem $n$ werden schon im nahen UV durchsichtig.`,
String.raw`$\omega_p$ ist gleichzeitig die Frequenz einer **kollektiven Eigenschwingung**: Verschiebt man alle Elektronen um $x$ gegen die Ionen, entsteht ein Feld $E=nex/\varepsilon_0$, das sie zurückzieht. $m\ddot x=-ne^2x/\varepsilon_0$ schwingt mit $\omega_p$. Die Quanten heißen Plasmonen.

**Warum sind Gold und Kupfer farbig?** Das freie Elektronengas würde alles Sichtbare reflektieren. Bei Gold können aber ab etwa 2,4 eV Elektronen aus den d-Bändern über die Fermi-Energie gehoben werden. Blaues Licht wird absorbiert, übrig bleibt Gelb. Farbe ist also ein **Bandeffekt**.

Real- und Imaginärteil: $\sigma'$ beschreibt Absorption (Joulesche Wärme), $\sigma''$ die Trägheit der Elektronen. Bei $\omega\tau=1$ ist $\sigma'$ auf die Hälfte gefallen [[n1811:4]]. Ausführliche Herleitung: [[n1811:6]].`],
z: [["6.6", "Farbe durch Übergänge zwischen Bändern"], ["2.2", "Welle trifft auf Elektronen"]] },
{ id: "5.5", t: "Wiedemann-Franz und das Ende von Drude", slides: "d:23-25", k: "Drude trifft die Lorenz-Zahl nur, weil sich zwei Fehler vom Faktor 100 aufheben.", L: [
String.raw`Was Strom gut leitet, leitet auch Wärme gut: Ein Silberlöffel im Tee wird schnell heiß. Klar, denn dieselben Elektronen tragen beides. Drude bekam sogar fast die richtige Zahl heraus, aber aus Glück: Er hatte sich zweimal um das Hundertfache geirrt, in entgegengesetzte Richtungen.`,
String.raw`**Wiedemann-Franz-Gesetz** [[d:23-24]]:

$$\frac{\kappa}{\sigma}=L\,T,\qquad L\approx2{,}4\cdot10^{-8}\,\text{W}\Omega/\text K^2$$

$\tau$ und $n$ kürzen sich heraus, darum gilt es für fast alle Metalle.

Aus $\kappa=\tfrac13v^2\tau c_V$ folgt bei Drude mit $c_V=\tfrac32nk_B$ und $\langle v^2\rangle=3k_BT/m$: $L_{\text{Drude}}=\tfrac32(k_B/e)^2\approx1{,}1\cdot10^{-8}$. Richtige Größenordnung!

**Aber** [[d:25]]:

- $c_V$ ist in Wahrheit etwa **100-mal kleiner** (Elektronen tragen kaum zur Wärmekapazität bei)
- $v^2$ ist etwa **100-mal größer** ($v_F$ statt thermisch)
- Beide Fehler heben sich im Produkt auf.

**Bilanz Drude**

- *gut:* Ohm, Hall (Alkali), Reflexion, Verhältnis $\kappa/\sigma$
- *falsch:* spezifische Wärme, Vorzeichen des Hall-Effekts mancher Metalle, Thermokraft, Temperaturabhängigkeit der Leitfähigkeit
- *kann er gar nicht beantworten:* Warum gibt es Isolatoren?`,
String.raw`**Sommerfeld-Ergebnis** [[d:55]]: Mit $c_V=\frac{\pi^2}{2}\frac{k_BT}{\varepsilon_F}nk_B$ und $v_F^2=2\varepsilon_F/m$:

$$L=\frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2=2{,}44\cdot10^{-8}\,\frac{\text W\Omega}{\text K^2}$$

$\varepsilon_F$ kürzt sich heraus: genau das ist die Aufhebung der beiden Fehler.

**Wann versagt Wiedemann-Franz?** Wenn Stöße Energie, aber kaum Impuls übertragen (inelastische Streuung bei mittleren Temperaturen). Dann relaxieren Wärmestrom und Ladungsstrom verschieden schnell. In Isolatoren wie Diamant leiten Phononen die Wärme: sehr hohe Wärmeleitfähigkeit ohne elektrische.

Die **Thermokraft** ist der verräterische Fall: Dort steht $c_V$ *ohne* $v^2$, der Fehler bleibt stehen, und Drude liegt um den Faktor 100 daneben.`],
z: [["5.9", "die richtige Wärmekapazität"], ["5.6", "Sommerfelds einzige Änderung"]] },
{ id: "5.6", t: "Fermi-Dirac statt Maxwell-Boltzmann", slides: "d:27-31", w: ["statistik"], k: "Sommerfeld = Drude + Pauli-Prinzip. Die Statistik ist die einzige geänderte Zutat.", L: [
String.raw`Klassische Teilchen dürfen sich alle im Erdgeschoß drängen. Elektronen nicht: In jedes Zimmer passt nur eines pro Spin. Bei $10^{22}$ Gästen wird das Hotel zwangsläufig bis in die obersten Stockwerke voll, auch wenn es draußen eiskalt ist. Die obersten Bewohner sind deshalb irrsinnig schnell, ganz ohne Wärme.`,
String.raw`!> **Laut Einführung [[z:5]] musst du die Fermi-Dirac-Statistik anwenden können.** Übe, die Funktion zu zeichnen und zu deuten.

$$\boxed{f(\varepsilon)=\frac{1}{e^{(\varepsilon-\mu)/k_BT}+1}}$$

**Bedeutung:** Wahrscheinlichkeit, dass ein Zustand der Energie $\varepsilon$ besetzt ist [[d:27-28]].

- $T=0$: Stufe. Unter $\varepsilon_F$ alles voll (1), darüber alles leer (0).
- $T>0$: Stufe weicht in einem Bereich von **einigen $k_BT$** um $\mu$ auf.
- Bei $\varepsilon=\mu$ ist immer $f=\tfrac12$.
- $\varepsilon-\mu\gg k_BT$: $f\approx e^{-(\varepsilon-\mu)/k_BT}$, der klassische **Boltzmann-Ausläufer**.

**Vergleich** [[d:29-31]]: Für $k_BT\ll\varepsilon_F$ (jedes Metall bei Raumtemperatur) haben beide Verteilungen fast nichts gemeinsam. Typisch klassisch: $10^5$ m/s. Tatsächlich: $v_F\approx10^6$ m/s, fast unabhängig von $T$.`,
String.raw`**Kurzherleitung:** Betrachte *einen* Zustand im Kontakt mit einem Reservoir. Er ist leer (Gewicht 1) oder besetzt (Gewicht $e^{-(\varepsilon-\mu)/k_BT}$). Mehr Möglichkeiten lässt Pauli nicht zu. Also

$$f=\frac{e^{-(\varepsilon-\mu)/k_BT}}{1+e^{-(\varepsilon-\mu)/k_BT}}$$

Dürfte man beliebig viele Teilchen in den Zustand setzen, ergäbe die geometrische Reihe das Minuszeichen der Bose-Einstein-Verteilung.

**Symmetrie:** $f(\mu+\delta)=1-f(\mu-\delta)$. So viele Elektronen oben dazukommen, so viele Löcher entstehen darunter. Diese Teilchen-Loch-Symmetrie wird bei Halbleitern wichtig.

Das Bild mit der freien Energie [[n2311:6]]: Minimiert wird $F=U-TS$. Bei kleinem $T$ gewinnt $U$ (alles unten auffüllen), mit wachsendem $T$ lohnt sich Unordnung an der Kante.`],
z: [["4.3", "Pauli-Prinzip"], ["1.6", "auch dort F = U − TS"], ["7.8", "Fermi-Funktion im Halbleiter"]] },
{ id: "5.7", t: "Grundzustand: Fermi-Kugel", slides: "d:32-45", w: ["fermikreis"], k: "k_F hängt nur von der Elektronendichte ab: k_F = (3π²n)^{1/3}.", L: [
String.raw`Füll Sand in eine Mulde: Er liegt unten und bildet eine Oberfläche. Im Raum der Wellenvektoren füllen Elektronen vom Nullpunkt aus eine **Kugel**. Ihre Oberfläche, die Fermi-Fläche, ist das Wichtigste am ganzen Metall, denn nur dort kann sich überhaupt etwas bewegen.`,
String.raw`**Auffüllen** [[d:32-40]]: Jeder erlaubte Zustand belegt im $k$-Raum das Volumen $(2\pi/L)^3$ und nimmt **zwei** Elektronen auf. Bei $T=0$ füllt man die Zustände kleinster Energie, also eine Kugel mit Radius $k_F$:

$$N=2\cdot\frac{\frac43\pi k_F^3}{(2\pi/L)^3}\;\Rightarrow\;\boxed{n=\frac{k_F^3}{3\pi^2}}$$

Daraus folgt alles Weitere:

$$\varepsilon_F=\frac{\hbar^2k_F^2}{2m},\quad v_F=\frac{\hbar k_F}{m},\quad T_F=\frac{\varepsilon_F}{k_B}$$

**Zahlen für Gold** [[d:41-42]]: $n\approx6\cdot10^{22}\,\text{cm}^{-3}$, $k_F\approx1{,}2\cdot10^{10}\,\text m^{-1}$, $\varepsilon_F\approx5{,}6$ eV (die Folie rundet auf 5,9 eV), $v_F\approx1{,}4\cdot10^6$ m/s (rund 0,5 % der Lichtgeschwindigkeit), $T_F\approx65\,000$ K.

**Deuten:** $k_BT/\varepsilon_F\approx1/200$ bei Raumtemperatur. Ein Metall ist elektronisch gesehen *immer eiskalt*.

Mittlere Energie pro Elektron: $\tfrac35\varepsilon_F$ [[d:43-45]].

!> Folie [[d:59]] nennt für $v_F$ „ca. 1 %“ von $c$, die Rechnung auf [[d:41]] ergibt 0,5 %. Für typische Metalle liegt der Wert zwischen etwa 0,3 und 0,7 %.`,
String.raw`**In $d$ Dimensionen:** 1D $n=2k_F/\pi$, 2D $n=k_F^2/2\pi$, 3D $n=k_F^3/3\pi^2$.

**Warum $\frac35$?** $\langle\varepsilon\rangle=\frac{\int_0^{k_F}k^2\,\varepsilon(k)\,dk}{\int_0^{k_F}k^2\,dk}=\varepsilon_F\,\frac{1/5}{1/3}=\frac35\varepsilon_F$. In 2D ist es $\frac12$, in 1D $\frac13$: In höheren Dimensionen liegen mehr Zustände weit außen.

**Entartungsdruck:** $P=-\partial E/\partial V=\frac25n\varepsilon_F$. Bei Metallen sind das einige 10 GPa, die gleiche Größenordnung wie gemessene Kompressionsmoduln. Dieser Druck kommt ganz ohne Abstoßung aus, nur durch das Pauli-Prinzip. Er stabilisiert auch weiße Zwerge.

**Fermi-Wellenlänge:** $\lambda_F=2\pi/k_F\approx5$ Å, also etwa ein Atomabstand. Genau deshalb können Leitungselektronen am Gitter **Bragg-reflektiert** werden: der Einstieg in Kapitel 6 [[n0212:5]].`],
z: [["4.1", "k = 2πn/L in 1D"], ["6.5", "Fermi-Kugel trifft Zonengrenze"], ["6.3", "λ_F ≈ Atomabstand → Bragg-Reflexion"]] },
{ id: "5.8", t: "Zustandsdichte und chemisches Potential", slides: "d:46-53", w: ["fermi"], k: "Besetzte Elektronen = Zustandsdichte × Fermifunktion. μ(T) sorgt dafür, dass ihre Zahl stimmt.", L: [
String.raw`Die **Zustandsdichte** zählt, wie viele Sitzplätze es in jeder Reihe gibt. Die **Fermifunktion** sagt, wie voll die Reihe ist. Erst das Produkt sagt, wie viele Leute dort sitzen. In 3D werden die Reihen nach oben hin immer länger.`,
String.raw`**Zustandsdichte** $D(\varepsilon)$ = Zahl der Zustände pro Energie (und Volumen) [[d:49-53]]:

- **3D:** $D\propto\sqrt\varepsilon$, bei der Fermi-Energie $D(\varepsilon_F)=\dfrac{3n}{2\varepsilon_F}$
- **2D:** konstant
- **1D:** $D\propto1/\sqrt\varepsilon$

**Allgemeine Regel** [[d:52]]: Flache Dispersion ($d\varepsilon/dk$ klein) → viele Zustände pro Energie → **hohe** Zustandsdichte. Das gilt später genauso für Bänder.

**Teilchenzahl:** $n=\int D(\varepsilon)f(\varepsilon)\,d\varepsilon$. Das legt $\mu(T)$ fest:

$$\mu(T\to0)=\varepsilon_F,\qquad \mu\approx\varepsilon_F\left[1-\frac{\pi^2}{12}\left(\frac{k_BT}{\varepsilon_F}\right)^2\right]\text{ (3D)}$$

**Warum sinkt $\mu$ in 3D?** Oberhalb der Kante gibt es mehr Plätze als darunter. Würde $\mu$ gleich bleiben, kämen oben mehr Elektronen dazu, als unten fehlen. Bei Raumtemperatur ist die Änderung winzig (etwa 0,01 %).

> $\varepsilon_F$ ist eine Konstante des Materials, $\mu$ hängt von $T$ ab. Nur bei $T=0$ sind sie gleich.`,
String.raw`**Herleitung über die Dispersion:** In 3D liegen in einer Kugelschale $dk$ genau $2\cdot\frac{4\pi k^2dk}{(2\pi)^3}$ Zustände pro Volumen. Mit $d\varepsilon=\frac{\hbar^2k}{m}dk$:

$$D(\varepsilon)=\frac{k^2}{\pi^2}\frac{dk}{d\varepsilon}=\frac{1}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon$$

Aus $n\propto\varepsilon_F^{3/2}$ folgt elegant $D(\varepsilon_F)=dn/d\varepsilon_F=\frac{3n}{2\varepsilon_F}$.

**In 1D steigt $\mu$ zuerst**, denn dort ist die Zustandsdichte unterhalb der Kante größer. In 2D ist $\mu$ fast konstant ($\mu=k_BT\ln(e^{\varepsilon_F/k_BT}-1)$). Probiere es im Widget aus.

Für $T\gtrsim T_F$ wird $\mu$ negativ, und das Gas geht in den klassischen Grenzfall über.

!> Zwei kleine Unstimmigkeiten: Auf [[d:53]] ist $D_{1D}$ um den Faktor 2 kleiner als üblich (nur $+k$ gezählt). In der Tabelle [[d:51]] weichen die Werte für 25 000 K und 50 000 K von der exakten Rechnung ab (37 156 K und −1 073 K). Für das Verständnis ist beides egal.`],
z: [["6.6", "Van-Hove-Singularitäten: Bänder mit flachen Stellen"], ["5.9", "D(ε_F) bestimmt die Wärmekapazität"]] },
{ id: "5.9", t: "Wärmekapazität und Bilanz des Sommerfeld-Modells", slides: "d:54-61", k: "Nur der Anteil k_BT/ε_F der Elektronen kann Wärme aufnehmen: c_V ist linear in T und klein.", L: [
String.raw`Im vollen Kinosaal kann nur aufstehen und sich umsetzen, wer neben einem freien Platz sitzt. Das sind nur die Leute am Rand. Darum „bemerken“ die meisten Elektronen die Erwärmung gar nicht, und Metalle nehmen über ihre Elektronen kaum Wärme auf.`,
String.raw`**Argument für die Prüfung (ohne Integral):**

1. Nur Elektronen im Abstand $\sim k_BT$ von $\varepsilon_F$ finden freie Zustände. Anteil: $\sim k_BT/\varepsilon_F$.
2. Jedes gewinnt etwa $k_BT$.
3. Energiezuwachs $\Delta U\sim n\,\dfrac{(k_BT)^2}{\varepsilon_F}$, also $c_V=\partial U/\partial T\propto T$.

Exakt [[d:54]]:

$$\boxed{c_V=\frac{\pi^2}{2}\,\frac{k_BT}{\varepsilon_F}\,nk_B}$$

Statt $\tfrac32nk_B$ also rund hundertmal kleiner bei Raumtemperatur.

**Sommerfeld erklärt zusätzlich** [[d:55-57]]: $c_V$, Thermokraft, die Lorenz-Zahl $2{,}44\cdot10^{-8}$, große freie Weglängen.

**Weiter offen:** positives Hall-Vorzeichen, Farbe der Metalle, und vor allem **warum es Isolatoren gibt**. Dafür fehlt noch das periodische Potential der Ionen → Kapitel 6.`,
String.raw`**Messung:** Bei tiefen Temperaturen ist $c=\gamma T+AT^3$ (Elektronen + Phononen). Trägt man $c/T$ gegen $T^2$ auf, erhält man eine Gerade mit Achsenabschnitt $\gamma=\frac{\pi^2}{3}k_B^2D(\varepsilon_F)$. Man misst also direkt die Zustandsdichte an der Fermi-Kante.

Weichen $\gamma_{exp}$ und $\gamma_{frei}$ ab, beschreibt man das mit einer **effektiven Masse** $m^*/m=\gamma_{exp}/\gamma_{frei}$. Bei Alkalimetallen liegt sie nahe 1, bei Übergangsmetallen mit schmalen d-Bändern deutlich höher, bei „Schwere-Fermionen-Systemen“ bei mehreren hundert.

**Die Sommerfeld-Entwicklung** ist das Werkzeug dahinter: $\int H(\varepsilon)f\,d\varepsilon\approx\int_{-\infty}^\mu H\,d\varepsilon+\frac{\pi^2}{6}(k_BT)^2H'(\mu)$. Weil $f'$ nur an der Kante von null verschieden ist, zählt nur das Verhalten bei $\mu$.`],
z: [["5.5", "warum Drudes Lorenz-Zahl fast stimmte"], ["6.6", "Isolatoren"], ["7.4", "effektive Masse"]] }],
summary: ["Drude: freie, unabhängige, klassische Elektronen mit Stoßzeit $\\tau$. $\\sigma_0=ne^2\\tau/m$.", "Hall: $R_H=-1/(en)$ misst Dichte und Vorzeichen, unabhängig von $\\tau$.", "Unter $\\omega_p=\\sqrt{ne^2/\\varepsilon_0m}$ wird Licht reflektiert, darüber durchgelassen.", "Sommerfeld ersetzt nur die Statistik: Fermi-Dirac wegen des Pauli-Prinzips.", "Fermi-Kugel: $n=k_F^3/3\\pi^2$, $\\varepsilon_F$ einige eV, $T_F$ einige $10^4$ K.", "Nur Elektronen nahe $\\varepsilon_F$ reagieren: $c_V\\propto T$, etwa 1 % des klassischen Werts.", "Offen bleibt: Warum gibt es Isolatoren? → periodisches Potential."],
oral: [
{ q: "Welche Annahmen macht das Drude-Modell, und was erklärt es?", f: ["Leiten Sie die Gleichstromleitfähigkeit her.", "Wo scheitert das Modell?"], p: ["frei, unabhängig, Stöße mit τ, Thermalisierung", "σ₀ = ne²τ/m", "Erfolge: Ohm, Hall, Reflexion", "Misserfolge: c_V, positives R_H, Isolatoren"] },
{ q: "Zeichnen und erklären Sie die Fermi-Dirac-Verteilung bei T = 0 und bei Raumtemperatur.", f: ["Wie breit ist der aufgeweichte Bereich im Vergleich zu ε_F?", "Wann darf man klassisch rechnen?", "Was ist der Unterschied zwischen μ und ε_F?"], p: ["Formel und Bedeutung als Besetzungswahrscheinlichkeit", "Stufe bei T = 0, Aufweichung einige k_BT", "f(μ) = 1/2", "Zahlenvergleich 25 meV zu einigen eV", "Boltzmann-Grenzfall"] },
{ q: "Wie kommt man zur Fermi-Energie eines Metalls?", f: ["Welche Größe geht allein ein?", "Wie schnell sind die Elektronen, und was bedeutet T_F?"], p: ["k-Raum, Volumen (2π/L)³ pro Zustand", "Faktor 2 für den Spin", "n = k_F³/3π²", "ε_F = ħ²k_F²/2m, Größenordnung eV", "v_F ≈ 10⁶ m/s auch bei T = 0"] },
{ q: "Warum tragen Elektronen so wenig zur Wärmekapazität bei?", f: ["Wie hängt c_V von T ab?", "Warum war Drudes Lorenz-Zahl trotzdem fast richtig?"], p: ["Pauli: freie Plätze nur nahe ε_F", "Anteil k_BT/ε_F", "c_V ∝ T", "Fehler in c_V und v² heben sich auf"] },
{ q: "Warum glänzen Metalle?", f: ["Was passiert im UV?", "Warum ist Gold gelb?"], p: ["Elektronen folgen dem Feld", "ε(ω) = 1 − ω_p²/ω²", "ω < ω_p: Reflexion", "ω > ω_p: transparent; Gold: Bandübergänge"] }],
mc: [
{ q: "Was hat Sommerfeld gegenüber Drude geändert?", o: ["Er hat die Geschwindigkeitsverteilung durch Fermi-Dirac ersetzt", "Er hat das periodische Potential der Ionen eingeführt", "Er hat die Abstoßung zwischen den Elektronen berücksichtigt"], c: 0, e: "Alles andere (frei, unabhängig, Stoßzeit) blieb. Das periodische Potential kommt erst mit Bloch." },
{ q: "Die Elektronendichte wird achtmal so groß. Wie ändert sich k_F?", o: ["Er wird achtmal so groß", "Er wird doppelt so groß", "Er wird viermal so groß"], c: 1, e: "k_F ∝ n^{1/3}, und ∛8 = 2. Die Fermi-Energie wird dabei viermal so groß." },
{ q: "Welche Elektronen tragen zur Wärmekapazität bei?", o: ["Alle Valenzelektronen zu gleichen Teilen", "Nur die langsamsten nahe k = 0", "Nur jene in einem Bereich von etwa k_BT um ε_F"], c: 2, e: "Tiefer liegende Elektronen finden im Abstand k_BT keine freien Zustände." },
{ q: "Wovon hängt der Hall-Koeffizient im Drude-Modell ab?", o: ["Nur von der Ladungsträgerdichte und dem Vorzeichen", "Von Dichte und Stoßzeit der Ladungsträger", "Von der Stärke des angelegten Magnetfelds"], c: 0, e: "R_H = −1/(en): τ und m kürzen sich heraus." },
{ q: "Ein Metall hat ħω_p = 6 eV. Was passiert mit Licht von 10 eV?", o: ["Es wird fast vollständig reflektiert", "Es kann in das Metall eindringen", "Es erzeugt einen Gleichstrom im Metall"], c: 1, e: "ω > ω_p: ε > 0, die Elektronen können dem Feld nicht mehr folgen, das Metall wird transparent." },
{ q: "Warum sinkt μ in 3D mit steigender Temperatur?", o: ["Weil die Elektronendichte mit der Temperatur abnimmt", "Weil Phononen den Elektronen laufend Energie entziehen", "Weil es oberhalb von ε_F mehr Zustände gibt als darunter"], c: 2, e: "D ∝ √ε wächst. Damit die Teilchenzahl erhalten bleibt, muss μ etwas nach unten rücken." }] });
