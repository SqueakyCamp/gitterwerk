(window.CH ??= []).push({ id: 3, title: "Kristallzüchtung", short: "Kristallzüchtung",
intro: "Wie überredet man Atome, sich in genau einem einzigen Kristall zu ordnen? Der rote Faden: langsam aus dem Gleichgewicht gehen, aber nur ein kleines Stück, und den Startpunkt selbst vorgeben.",
sections: [
{ id: "3.1", t: "Überblick: aus welcher Phase wächst der Kristall?", slides: "c:1-4,c:22", k: "Lösung, Schmelze oder Gasphase: Die Methode folgt aus den Eigenschaften des Materials.", L: [
String.raw`Kristalle wachsen aus etwas Ungeordnetem: aus einer **Lösung** (Kandiszucker), aus einer **Schmelze** (Eis aus Wasser) oder aus der **Gasphase** (Raureif). Welcher Weg passt, hängt davon ab, was das Material aushält. Zucker zum Beispiel verbrennt, bevor man ihn ordentlich schmelzen kann, also nimmt man Wasser.`,
String.raw`**Drei Wege** [[c:4]]:

- **Aus der Lösung** (Verdunsten, Abkühlen, Temperaturdifferenz, hydrothermal): schonend bei niedriger Temperatur, aber langsam und mit möglichen Lösungsmitteleinschlüssen
- **Aus der Schmelze** (Czochralski, Bridgman, Zonenschmelzen): schnell und groß, braucht aber ein Material, das **kongruent schmilzt** und beim Abkühlen keinen störenden Phasenübergang hat
- **Aus der Gasphase** (MOVPE, MBE …): dünne Schichten mit atomarer Kontrolle

Der größte Teil der industriellen Produktion sind **Halbleiter** (rund 60 % laut [[c:4]]), vor allem Silizium.

**Gemeinsames Prinzip:** Triebkraft ist immer eine kleine Abweichung vom Gleichgewicht (Übersättigung oder Unterkühlung). Zu wenig: kein Wachstum. Zu viel: viele Keime, schlechte Qualität.`,
String.raw`**Warum überhaupt Einkristalle?** Korngrenzen streuen Elektronen und Licht und fangen Ladungsträger ein. Außerdem sind viele Eigenschaften **anisotrop**: Ein Schwingquarz oder ein Frequenzverdoppler funktioniert nur in definierter Orientierung, im Pulver mittelt sich der Effekt weg.

**Entscheidungsbaum:** Schmilzt es kongruent und bei machbarer Temperatur? → Schmelze. Zersetzt es sich vorher oder wandelt es sich beim Abkühlen um (Quarz!)? → Lösung oder hydrothermal. Braucht man Schichtfolgen im Nanometerbereich? → Epitaxie.`],
z: [["1.7", "Korngrenzen"], ["1.3", "anisotrope Eigenschaften wie Piezoelektrizität"]] },
{ id: "3.2", t: "Löslichkeit und Übersättigung", slides: "c:5-6", w: ["loeslich"], k: "Gezüchtet wird im metastabilen Ostwald-Miers-Bereich: Der Keim wächst, neue Keime entstehen kaum.", L: [
String.raw`In heißem Tee löst sich mehr Zucker als in kaltem. Kühlt gesättigter Tee ab, ist „zu viel“ Zucker drin. Er fällt aber nicht sofort aus, sondern wartet auf eine Gelegenheit, etwa einen Kristall am Boden. Dieses Wartefenster nutzt die Kristallzucht.`,
String.raw`Drei Bereiche im Löslichkeitsdiagramm [[c:5-6]]:

1. **Untersättigt:** Kristalle lösen sich auf.
2. **Metastabil übersättigt (Ostwald-Miers-Bereich):** Vorhandene Kristalle wachsen, spontane Keime sind extrem unwahrscheinlich.
3. **Labil:** Es kristallisiert überall gleichzeitig.

Maß für die Triebkraft ist die **Übersättigung** $S=c/c_0$ (Konzentration durch Sättigungskonzentration).

**Die Steigung der Löslichkeitskurve wählt die Methode:**

- stark steigend (KH₂PO₄): **Abkühlen** oder Temperaturdifferenz
- flach (NaCl): nur **Verdunsten** hilft
- fallend = **retrograd** (GaPO₄): **Erwärmen** statt Abkühlen`,
String.raw`Der Zusammenhang mit der Thermodynamik: Die Triebkraft pro Teilchen ist die Differenz der chemischen Potentiale

$$\Delta\mu=k_BT\,\ln S$$

An der Löslichkeitskurve ist $S=1$ und $\Delta\mu=0$: Gleich viele Teilchen lagern sich an wie ab.

Die Grenze des Ostwald-Miers-Bereichs ist **keine scharfe Phasengrenze**, sondern kinetisch: Sie hängt von Rühren, Verunreinigungen, Behälterwänden und der Abkühlgeschwindigkeit ab. Wer sauber und ruhig arbeitet, kann weiter übersättigen.`],
z: [["3.3", "warum es das metastabile Fenster gibt"], ["3.4", "welches Verfahren zu welcher Kurve passt"]] },
{ id: "3.3", t: "Keimbildung", slides: "c:6-7", w: ["keim"], k: "Kleine Keime scheitern an ihrer Oberfläche. Erst ab der kritischen Größe lohnt sich Wachsen.", L: [
String.raw`Einen kleinen Schneeball frisst die Sonne, eine Lawine wächst von selbst. Bei kleinen Keimen sitzen fast alle Teilchen an der Oberfläche, wo sie schlecht gebunden sind. Erst ab einer **kritischen Größe** überwiegt der Vorteil im Inneren. Ein Impfkristall überspringt diese Hürde.`,
String.raw`Für einen Keim aus $n$ Teilchen [[c:7]]:

$$\Delta G(n)=\underbrace{-n\,k_BT\ln S}_{\text{Volumen: Gewinn}}+\underbrace{a\,\sigma\,n^{2/3}}_{\text{Oberfläche: Kosten}}$$

Für kleine $n$ gewinnt immer die Oberfläche, für große das Volumen. Dazwischen liegt ein **Maximum** bei $n^*$, dem kritischen Keim.

- $n<n^*$: Der Keim löst sich wieder auf.
- $n>n^*$: Er wächst von selbst.
- **Höhere Übersättigung** → kleinerer kritischer Keim *und* niedrigere Barriere.

**Homogene Keimbildung** passiert spontan mitten in der Lösung. **Heterogene** an Fremdflächen (Staub, Kratzer, Gefäßwand, Impfkristall): Ein Teil der Oberfläche muss nicht neu geschaffen werden, die Barriere sinkt.

> Genau deshalb existiert der Ostwald-Miers-Bereich: Dort ist die homogene Barriere viel größer als $k_BT$, der Impfkristall aber schon überkritisch.`,
String.raw`Ableiten und null setzen:

$$n^*=\left(\frac{2a\sigma}{3k_BT\ln S}\right)^3,\qquad \Delta G^*=\frac{4}{27}\,\frac{(a\sigma)^3}{(k_BT\ln S)^2}$$

Die Keimbildungsrate ist $J\propto e^{-\Delta G^*/k_BT}$. Weil $\ln S$ im Exponenten *im Quadrat im Nenner* steht, schaltet die Rate über einen sehr schmalen Bereich von „nie“ auf „überall“. Das wirkt wie eine scharfe Grenze.

**Dieselbe Struktur** taucht oft auf: Regentropfen in Wolken, Siedeverzug, Ausscheidungen in Legierungen. Beim Leerstellengleichgewicht ist es ein verwandter Wettstreit, dort gewinnt aber die Entropie ohne Barriere.

**Ostwald-Reifung:** Kleine Kristalle haben höhere Löslichkeit als große. Schwankt die Temperatur, lösen sich kleine auf und große wachsen weiter.`],
z: [["1.6", "Wettstreit von Termen bei Leerstellen"], ["1.6", "Ausscheidungen entstehen ebenfalls über Keime"]] },
{ id: "3.4", t: "Verfahren aus der Lösung", slides: "c:8-13", k: "Verdunsten, Temperaturdifferenz, Abkühlen: drei Wege, die Übersättigung klein und konstant zu halten.", L: [
String.raw`Alle drei Verfahren halten die Lösung knapp „übervoll“: Man lässt Wasser **verdunsten**, man **kühlt** ganz langsam ab, oder man pumpt die Lösung im Kreis zwischen einem warmen Topf mit Nachschub und einem kühleren Topf, in dem der Kristall wächst.`,
String.raw`- **Verdunsten** [[c:8-9]]: Lösungsmittel entziehen bei konstanter Temperatur. Einfach, funktioniert auch bei flacher Löslichkeitskurve. Übersättigung ist aber schwer genau zu steuern.
- **Temperaturdifferenz** [[c:10-11]]: Im wärmeren Gefäß löst sich Nährmaterial, im kühleren wächst der Kristall. Vorteil: **konstante Bedingungen** über lange Zeit, der Nachschub kommt laufend.
- **Abkühlen** [[c:12]]: Die gesättigte Lösung wird nach Programm langsam gekühlt. Braucht eine steile Löslichkeitskurve. So entstanden die riesigen **KDP-Kristalle** (KH₂PO₄) für die Laserfusionsanlage NIF.

**Anisotropes Wachstum** [[c:13]]: Verschiedene Flächen wachsen verschieden schnell. Am Ende bleiben die **langsam wachsenden** Flächen sichtbar, die schnellen „wachsen sich weg“.`,
String.raw`**Warum gewinnen die langsamen Flächen?** Eine schnell wachsende Fläche schiebt sich nach außen und wird dabei seitlich von den langsamen Nachbarn abgeschnitten, bis sie verschwindet. Langsam sind meist dicht gepackte, glatte Flächen: Ein einzelnes Teilchen ist dort schlecht gebunden, es muss erst eine Stufe entstehen (zweidimensionaler Keim) oder eine Schraubenversetzung vorhanden sein.

**Konstante Bedingungen** sind so wichtig, weil sich mit der Wachstumsgeschwindigkeit auch der Einbau von Verunreinigungen ändert. Schwankungen hinterlassen Schichten (Striations) oder Einschlüsse. Darum wird gerührt oder der Kristall gedreht: So bleibt die Lösung an der Oberfläche gleichmäßig.`],
z: [["1.7", "Schraubenversetzung als ewige Stufe"], ["1.4", "Kristallflächen sind Netzebenen mit kleinen Indizes"], ["4.8", "KDP und Wasserstoffbrücken"]] },
{ id: "3.5", t: "Hydrothermalzüchtung", slides: "c:14-16", k: "Unter Druck bleibt Wasser weit über 100 °C flüssig und löst dann sogar Quarz.", L: [
String.raw`Ein Schnellkochtopf für Steine: In einem dicken Stahlrohr steht heißes Wasser unter hohem Druck. So löst es Stoffe, die sonst als unlöslich gelten. Die Natur kann das auch. Die meterlangen Gipskristalle von Naica in Mexiko wuchsen aus heißem Wasser.`,
String.raw`**Prinzip** [[c:14]]: ein **Autoklav** mit wässriger Lösung bei erhöhter Temperatur und hohem Druck. Zwischen Nährmaterial und Impfkristallen herrscht ein Temperaturunterschied, Konvektion transportiert das gelöste Material.

**Warum Quarz so gezüchtet wird:** Beim Erstarren aus der Schmelze entsteht Quarzglas, und beim Abkühlen wandelt sich die Hochtemperaturform bei 573 °C um. Der piezoelektrische $\alpha$-Quarz muss also *unterhalb* dieser Temperatur wachsen.

**GaPO₄** [[c:15-16]] ist quarzähnlich und bis zu höheren Temperaturen piezoelektrisch einsetzbar. Seine Löslichkeit ist **retrograd**: Der Impfkristall gehört hier in die *wärmere* Zone.`,
String.raw`**Retrograd verstehen:** Ist das Lösen exotherm (es wird Wärme frei), verschiebt Erwärmen das Gleichgewicht nach Le Chatelier zurück zum Feststoff. Die Löslichkeit sinkt mit $T$. Man züchtet dann durch *langsames Erwärmen* oder setzt den Keim an die heiße Stelle.

Quarz und GaPO₄ zeigen gut den Bogen der ersten Kapitel: Die **Symmetrie** (kein Inversionszentrum) ermöglicht Piezoelektrizität, die **Phasenumwandlung** schränkt die Methode ein, und die **Löslichkeitskurve** legt fest, wohin der Impfkristall kommt.`],
z: [["1.3", "Piezoelektrizität braucht fehlendes Inversionszentrum"], ["3.2", "Steigung der Löslichkeitskurve"]] },
{ id: "3.6", t: "Aus der Schmelze: Bridgman und Czochralski", slides: "c:17-19", k: "Ein definierter Temperaturgradient schiebt die Grenze fest–flüssig langsam durch das Material.", L: [
String.raw`**Czochralski** ist wie Kerzenziehen: Ein Keim berührt die Schmelze und wird langsam drehend hochgezogen. Was mitkommt, erstarrt und übernimmt die Ordnung des Keims. So entstehen die Siliziumstäbe, aus denen Computerchips geschnitten werden.`,
String.raw`**Bridgman** [[c:17]]: Der Tiegel mit der Schmelze wird langsam durch einen Temperaturgradienten bewegt. Die Kristallisation beginnt an der kältesten Stelle (Spitze oder Keim) und wandert durch. Einfach, aber der Kristall **berührt den Tiegel**: Spannungen und Verunreinigungen.

**Czochralski** [[c:18]]: Impfkristall eintauchen, drehen, langsam ziehen. Kein Kontakt mit der Wand am wachsenden Ende, **Durchmesser über Ziehgeschwindigkeit und Temperatur regelbar**. Standard für Silizium. Nachteil: Aus dem Quarztiegel gelangt etwas Sauerstoff in die Schmelze.

**Gemeinsam:** Die Kristallisationswärme muss *durch den Kristall* abfließen. Sie begrenzt die Geschwindigkeit.

Voraussetzung ist **kongruentes Schmelzen**: Schmelze und Kristall haben dieselbe Zusammensetzung.`,
String.raw`**Dünnhals (Dash-Technik):** Man zieht den Kristall zuerst sehr dünn. Versetzungen, die schräg zur Achse in ihren Gleitebenen liegen, laufen dabei an die Oberfläche heraus. Danach wächst der Kristall versetzungsfrei in voller Breite weiter. Das nutzt genau die Eigenschaft, dass Versetzungen an Gleitebenen gebunden sind.

**Zonenschmelzen** (tiegelfrei): Eine schmale flüssige Zone wandert durch den Stab. Viele Verunreinigungen lösen sich besser in der Schmelze als im Kristall (Verteilungskoeffizient $k<1$) und werden mitgenommen. So reinigt und züchtet man in einem Schritt.

Auf [[c:17]] wird auch die Hochdrucktechnik (Bridgman, Nobelpreis 1946) erwähnt. Sie machte die Synthese von Diamant möglich, der bei Normaldruck nur metastabil ist.`],
z: [["1.7", "Versetzungen gleiten nur in Gleitebenen"], ["7.8", "wozu man hochreines Silizium braucht"]] },
{ id: "3.7", t: "Epitaxie und die blaue Leuchtdiode", slides: "c:20-22", k: "Epitaxie = geordnetes Aufwachsen auf einem Substrat. Ohne guten GaN-Kristall kein blaues Licht.", L: [
String.raw`Epitaxie ist wie Legosteine auf eine Platte setzen: Die Noppen der Unterlage geben vor, wie die nächste Schicht sitzt. So baut man Halbleiter Atomlage für Atomlage. Der Durchbruch dabei war die blaue LED, und erst mit ihr gibt es sparsames weißes LED-Licht.`,
String.raw`**Epitaxie:** Eine dünne Schicht wächst kristallin auf einem kristallinen Substrat und übernimmt dessen Orientierung.

- **MOVPE** (metallorganische Gasphasenepitaxie): Moleküle zersetzen sich am heißen Substrat. Schnell, industrietauglich.
- **MBE** (Molekularstrahlepitaxie): Atomstrahlen im Ultrahochvakuum. Langsam, atomar genau.
- **MOMBE:** Mischform [[c:22]]

**Nobelpreis Physik 2014** (Akasaki, Amano, Nakamura) für die effiziente blaue LED [[c:20-21]]. Das Problem war ein *Kristallzuchtproblem*: Galliumnitrid hat eine passend große Bandlücke, aber es fehlte ein Substrat mit ähnlicher Gitterkonstante. Die Lösung waren **Pufferschichten** zwischen Saphir und GaN, dazu das gelungene p-Dotieren.`,
String.raw`**Gitterfehlanpassung:** Passen die Gitterkonstanten nicht zusammen, wächst die Schicht zuerst verspannt. Ab einer kritischen Dicke ist es billiger, **Versetzungen** einzubauen. Diese wirken als Fallen, an denen Elektron und Loch ohne Licht rekombinieren.

**Warum ausgerechnet GaN?** Für blaues Licht ($\lambda\approx450$ nm) braucht es $E=hc/\lambda\approx2{,}75$ eV. Die Bandlücke von GaN ist etwa 3,4 eV (UV), durch Beimischen von Indium wird sie auf den blauen Bereich verkleinert. Weißes Licht entsteht dann aus Blau plus einem gelb leuchtenden Farbstoff.

Hier laufen drei Kapitel zusammen: Züchtung (3), Defekte (1) und Bandlücke (6 und 7).`],
z: [["1.7", "Versetzungen durch Fehlanpassung"], ["6.6", "Bandlücke bestimmt die Farbe"], ["7.8", "p- und n-Dotierung"]] }],
summary: ["Gezüchtet wird aus Lösung, Schmelze oder Gasphase. Das Material bestimmt die Methode.", "Ostwald-Miers-Bereich: übersättigt, aber ohne spontane Keime. Impfkristall wächst.", "$\\Delta G(n)=-nk_BT\\ln S+a\\sigma n^{2/3}$: Oberfläche gegen Volumen ergibt den kritischen Keim.", "Steigung der Löslichkeitskurve wählt zwischen Abkühlen, Verdunsten und (retrograd) Erwärmen.", "Quarz hydrothermal (Phasenumwandlung), Silizium nach Czochralski, Schichten per MOVPE oder MBE."],
oral: [
{ q: "Wie züchtet man einen guten Einkristall aus einer Lösung?", f: ["Was passiert, wenn man zu schnell abkühlt?", "Welches Verfahren nehmen Sie für NaCl?"], p: ["Übersättigung als Triebkraft", "Ostwald-Miers-Bereich erklären", "Impfkristall einsetzen", "Verfahren nach Löslichkeitskurve wählen"] },
{ q: "Erklären Sie die Keimbildung energetisch.", f: ["Wie verändert höhere Übersättigung den kritischen Keim?", "Was ist an heterogener Keimbildung anders?"], p: ["Volumenterm ∝ n (Gewinn)", "Oberflächenterm ∝ n^{2/3} (Kosten)", "Maximum = kritischer Keim, Skizze", "Fremdflächen senken die Barriere"] },
{ q: "Beschreiben Sie das Czochralski-Verfahren und vergleichen Sie es mit Bridgman.", f: ["Welche Voraussetzung muss das Material erfüllen?", "Warum züchtet man Quarz nicht so?"], p: ["Keim, Drehen, Ziehen", "Durchmesser über Geschwindigkeit und Temperatur", "Tiegelkontakt als Unterschied", "kongruentes Schmelzen, keine störende Phasenumwandlung"] },
{ q: "Was hat die blaue LED mit Kristallzüchtung zu tun?", f: ["Was ist Epitaxie?", "Warum schaden Versetzungen der LED?"], p: ["GaN hat passende Bandlücke", "Problem: Substrat und Gitterfehlanpassung", "Pufferschichten", "MOVPE oder MBE"] }],
mc: [
{ q: "Was passiert mit einem Keim, der kleiner als die kritische Größe ist?", o: ["Er löst sich mit großer Wahrscheinlichkeit wieder auf", "Er wächst langsam, aber stetig zum Einkristall heran", "Er bleibt unverändert, bis die Lösung verdunstet ist"], c: 0, e: "Links vom Maximum von ΔG(n) sinkt die Energie, wenn der Keim schrumpft." },
{ q: "Warum arbeitet man im Ostwald-Miers-Bereich?", o: ["Weil sich dort Verunreinigungen von selbst auflösen", "Weil dort der Impfkristall wächst, ohne dass neue Keime entstehen", "Weil dort die Löslichkeit nicht von der Temperatur abhängt"], c: 1, e: "Die Barriere für spontane Keime ist dort noch zu hoch, der Impfkristall ist aber schon überkritisch." },
{ q: "Die Löslichkeit eines Stoffs hängt kaum von T ab. Welches Verfahren passt?", o: ["Langsames Abkühlen der gesättigten Lösung", "Temperaturdifferenz zwischen zwei Gefäßen", "Verdunsten des Lösungsmittels bei konstantem T"], c: 2, e: "Ohne Temperaturabhängigkeit erzeugt Abkühlen keine Übersättigung (Beispiel NaCl)." },
{ q: "Warum züchtet man α-Quarz hydrothermal und nicht aus der Schmelze?", o: ["Weil er sich beim Abkühlen umwandelt und die Schmelze glasig erstarrt", "Weil Quarz bei jeder Temperatur in reinem Wasser leicht löslich ist", "Weil er beim Schmelzen seine chemische Zusammensetzung verliert"], c: 0, e: "Unterhalb von 573 °C gezüchtet entsteht direkt die gewünschte α-Form." },
{ q: "Welche Flächen prägen am Ende die Kristallform?", o: ["Die am schnellsten wachsenden Flächen", "Die am langsamsten wachsenden Flächen", "Die Flächen mit den höchsten Miller-Indizes"], c: 1, e: "Schnelle Flächen verschwinden, weil sie seitlich von langsamen begrenzt werden." }] });
