/* ════════════════════════════════════════════
   DATA
════════════════════════════════════════════ */
const CATEGORIES = {
    log: ['Quick Sort', 'Merge Sort', 'Heap Sort'],
    quad: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Gnome Sort', 'Shaker Sort', 'Odd-Even Sort', 'Pancake Sort'],
    weird: ['Miracle Sort', 'Bogo Sort', 'Bitonic Sort', 'Radix Sort', 'Shell Sort', 'Comb Sort', 'Stooge Sort']
};

const ALGO_DATA = {
    'Quick Sort': {
        complexity: {
            best: 'O(n log n)',
            avg: 'O(n log n)',
            worst: 'O(n²)',
            space: 'O(log n)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-good',
            worst: 'tc-bad'
        },
        desc: `Quick Sort ist ein hocheffizienter, vergleichsbasierter Divide-and-Conquer-Algorithmus. Er wählt ein <em>Pivot</em>-Element aus und partitioniert das Array in zwei Sub-Arrays: Elemente kleiner als das Pivot links, größere rechts. Anschließend sortiert er jedes Sub-Array rekursiv.\n\nDie Pivot-Wahl (erstes, letztes, zufälliges, Median-of-Three) beeinflusst die Leistung stark. Mit einer guten Pivot-Strategie erreicht er eine durchschnittliche Zeit von O(n log n). Er arbeitet in-place und ist cache-freundlich, was ihn trotz seines Worst-Case von O(n²) zu einem der schnellsten praktischen Sortieralgorithmen macht.`,
        code: `<span class="kw">def</span> <span class="fn">quicksort</span>(arr, low=<span class="num">0</span>, high=<span class="kw">None</span>):
    <span class="kw">if</span> high <span class="kw">is</span> <span class="kw">None</span>:
        high = <span class="bi">len</span>(arr) - <span class="num">1</span>
    <span class="kw">if</span> low < high:
        pivot_idx = partition(arr, low, high)
        quicksort(arr, low, pivot_idx - <span class="num">1</span>)
        quicksort(arr, pivot_idx + <span class="num">1</span>, high)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">partition</span>(arr, low, high):
    pivot = arr[high]
    i = low - <span class="num">1</span>
    <span class="kw">for</span> j <span class="kw">in</span> <span class="bi">range</span>(low, high):
        <span class="kw">if</span> arr[j] <= pivot:
            i += <span class="num">1</span>
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + <span class="num">1</span>], arr[high] = arr[high], arr[i + <span class="num">1</span>]
    <span class="kw">return</span> i + <span class="num">1</span>`
    },
    'Merge Sort': {
        complexity: {
            best: 'O(n log n)',
            avg: 'O(n log n)',
            worst: 'O(n log n)',
            space: 'O(n)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-good',
            worst: 'tc-good'
        },
        desc: `Merge Sort ist ein stabiler, vergleichsbasierter Divide-and-Conquer-Algorithmus. Er teilt das Array rekursiv in Hälften, bis einzelne Elemente übrig bleiben, und fügt die Hälften dann in sortierter Reihenfolge wieder zusammen.\n\nIm Gegensatz zu Quick Sort garantiert Merge Sort in allen Fällen O(n log n). Der Kompromiss ist ein zusätzlicher Speicherplatz von O(n) für den Zusammenführungsschritt. Es ist der Algorithmus der Wahl für das Sortieren von verketteten Listen und wird in Pythons Timsort für eine stabile, vorhersagbare Leistung verwendet.`,
        code: `<span class="kw">def</span> <span class="fn">merge_sort</span>(arr):
    <span class="kw">if</span> <span class="bi">len</span>(arr) <= <span class="num">1</span>:
        <span class="kw">return</span> arr
    mid = <span class="bi">len</span>(arr) // <span class="num">2</span>
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    <span class="kw">return</span> merge(left, right)

<span class="kw">def</span> <span class="fn">merge</span>(left, right):
    result = []
    i = j = <span class="num">0</span>
    <span class="kw">while</span> i < <span class="bi">len</span>(left) <span class="kw">and</span> j < <span class="bi">len</span>(right):
        <span class="kw">if</span> left[i] <= right[j]:
            result.append(left[i]); i += <span class="num">1</span>
        <span class="kw">else</span>:
            result.append(right[j]); j += <span class="num">1</span>
    result.extend(left[i:])
    result.extend(right[j:])
    <span class="kw">return</span> result`
    },
    'Heap Sort': {
        complexity: {
            best: 'O(n log n)',
            avg: 'O(n log n)',
            worst: 'O(n log n)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-good',
            worst: 'tc-good'
        },
        desc: `Heap Sort nutzt die Heap-Datenstruktur, speziell einen Max-Heap. In der ersten Phase baut er in O(n) einen Max-Heap aus dem Array auf. In der zweiten Phase extrahiert er wiederholt das maximale Element (die Wurzel) und platziert es am Ende, woraufhin er die verbleibenden Elemente erneut in einen Heap umwandelt.\n\nEr garantiert O(n log n) in allen Fällen bei O(1) zusätzlichem Speicherplatz, wodurch er das Beste aus Merge Sort (Zeit) und Insertion Sort (Speicher) kombiniert. Seine schlechte Cache-Leistung macht ihn in der Praxis jedoch langsamer als Quick Sort.`,
        code: `<span class="kw">def</span> <span class="fn">heap_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    <span class="cm"># Build max-heap</span>
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n // <span class="num">2</span> - <span class="num">1</span>, -<span class="num">1</span>, -<span class="num">1</span>):
        heapify(arr, n, i)
    <span class="cm"># Extract elements one by one</span>
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n - <span class="num">1</span>, <span class="num">0</span>, -<span class="num">1</span>):
        arr[<span class="num">0</span>], arr[i] = arr[i], arr[<span class="num">0</span>]
        heapify(arr, i, <span class="num">0</span>)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">heapify</span>(arr, n, root):
    largest = root
    l, r = <span class="num">2</span> * root + <span class="num">1</span>, <span class="num">2</span> * root + <span class="num">2</span>
    <span class="kw">if</span> l < n <span class="kw">and</span> arr[l] > arr[largest]: largest = l
    <span class="kw">if</span> r < n <span class="kw">and</span> arr[r] > arr[largest]: largest = r
    <span class="kw">if</span> largest != root:
        arr[root], arr[largest] = arr[largest], arr[root]
        heapify(arr, n, largest)`
    },
    'Bubble Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Bubble Sort ist der einfachste vergleichsbasierte Algorithmus. Er durchläuft die Liste wiederholt, vergleicht benachbarte Elemente und tauscht sie aus, wenn sie in der falschen Reihenfolge sind. Jeder vollständige Durchlauf lässt das nächste größte Element ans Ende aufsteigen.\n\nMit einer Optimierung für bereits sortierte Daten (Abbruch, wenn in einem Durchlauf keine Tausche stattfinden) erreicht er O(n) bei sortierter Eingabe. Trotz seiner Einfachheit ist er aufgrund der durchschnittlichen Leistung von O(n²) für große Datensätze unpraktisch. Sein Hauptwert liegt im Bildungsbereich, um das Konzept des stabilen In-Place-Sortierens zu demonstrieren.`,
        code: `<span class="kw">def</span> <span class="fn">bubble_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n):
        swapped = <span class="kw">False</span>
        <span class="kw">for</span> j <span class="kw">in</span> <span class="bi">range</span>(n - i - <span class="num">1</span>):
            <span class="kw">if</span> arr[j] > arr[j + <span class="num">1</span>]:
                arr[j], arr[j + <span class="num">1</span>] = arr[j + <span class="num">1</span>], arr[j]
                swapped = <span class="kw">True</span>
        <span class="kw">if not</span> swapped:
            <span class="kw">break</span>  <span class="cm"># Already sorted</span>
    <span class="kw">return</span> arr`
    },
    'Selection Sort': {
        complexity: {
            best: 'O(n²)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-bad',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Selection Sort unterteilt das Array in ein sortiertes Präfix und ein unsortiertes Suffix. In jedem Durchlauf sucht er das minimale Element im unsortierten Teil und tauscht es an seine korrekte Position an der Grenze.\n\nEr führt unabhängig von der Eingabe immer exakt n-1 Tausche aus eine nützliche Eigenschaft, wenn Schreibvorgänge teuer sind (z. B. EEPROM). Er ist jedoch nicht adaptiv (immer O(n²)) und in seiner Grundform nicht stabil. Seine Einfachheit macht ihn als Einführungsalgorithmus beliebt.`,
        code: `<span class="kw">def</span> <span class="fn">selection_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n):
        min_idx = i
        <span class="kw">for</span> j <span class="kw">in</span> <span class="bi">range</span>(i + <span class="num">1</span>, n):
            <span class="kw">if</span> arr[j] < arr[min_idx]:
                min_idx = j
        <span class="kw">if</span> min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    <span class="kw">return</span> arr`
    },
    'Insertion Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Insertion Sort baut das sortierte Array Element für Element auf, indem er jedes neue Element nimmt und es an der korrekten Position innerhalb des bereits sortierten Präfixes einfügt ähnlich wie beim Sortieren von Spielkarten auf der Hand.\n\nEr ist bei kleinen oder nahezu sortierten Datensätzen hocheffizient und der Algorithmus der Wahl für Arrays mit weniger als etwa 20 Elementen (wird als Basisfall in Timsort und Introsort verwendet). Er ist stabil, in-place und adaptiv mit einer Leistung von O(n) bei sortierter Eingabe.`,
        code: `<span class="kw">def</span> <span class="fn">insertion_sort</span>(arr):
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="num">1</span>, <span class="bi">len</span>(arr)):
        key = arr[i]
        j = i - <span class="num">1</span>
        <span class="kw">while</span> j >= <span class="num">0</span> <span class="kw">and</span> arr[j] > key:
            arr[j + <span class="num">1</span>] = arr[j]
            j -= <span class="num">1</span>
        arr[j + <span class="num">1</span>] = key
    <span class="kw">return</span> arr`
    },
    'Gnome Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Gnome Sort (auch Stupid Sort genannt) wurde im Jahr 2000 von Dr. Hamid Sarbazi-Azad erfunden und von Dick Grune bekannt gemacht. Er ähnelt Insertion Sort, sucht jedoch nicht nach der Einfügeposition, sondern bewegt sich durch paarweises Tauschen rückwärts durch den sortierten Teil und springt dann nach vorne.\n\nDer Algorithmus ist konzeptionell einfach: Ein Gartenzwerg bewegt sich vorwärts, wenn das aktuelle Paar sortiert ist, und rückwärts tauschend, wenn nicht. Es werden keine zusätzlichen Datenstrukturen benötigt und er ist stabil, aber sein Durchschnittsfall von O(n²) macht ihn nur für Bildungszwecke geeignet.`,
        code: `<span class="kw">def</span> <span class="fn">gnome_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    i = <span class="num">0</span>
    <span class="kw">while</span> i < n:
        <span class="kw">if</span> i == <span class="num">0</span> <span class="kw">or</span> arr[i] >= arr[i - <span class="num">1</span>]:
            i += <span class="num">1</span>  <span class="cm"># Move forward</span>
        <span class="kw">else</span>:
            arr[i], arr[i - <span class="num">1</span>] = arr[i - <span class="num">1</span>], arr[i]
            i -= <span class="num">1</span>  <span class="cm"># Move backward</span>
    <span class="kw">return</span> arr`
    },
    'Shaker Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Shaker Sort (Cocktail Sort oder bidirektionaler Bubble Sort) ist eine Verbesserung gegenüber Bubble Sort, die das Array abwechselnd in beide Richtungen durchläuft. Der Vorwärtsdurchlauf lässt große Elemente nach rechts aufsteigen, der Rückwärtsdurchlauf kleine Elemente nach links.\n\nDieser bidirektionale Ansatz verarbeitet Schildkröten (kleine Werte nahe dem Ende) effizienter als der Standard-Bubble-Sort. Obwohl er im Durchschnitts- und Worst-Case weiterhin O(n²) ist, schneidet er in der Praxis bei teilweise sortierten Daten besser ab und ist etwas cache-freundlicher.`,
        code: `<span class="kw">def</span> <span class="fn">shaker_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    lo, hi = <span class="num">0</span>, n - <span class="num">1</span>
    swapped = <span class="kw">True</span>
    <span class="kw">while</span> swapped <span class="kw">and</span> lo < hi:
        swapped = <span class="kw">False</span>
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(lo, hi):
            <span class="kw">if</span> arr[i] > arr[i + <span class="num">1</span>]:
                arr[i], arr[i + <span class="num">1</span>] = arr[i + <span class="num">1</span>], arr[i]
                swapped = <span class="kw">True</span>
        hi -= <span class="num">1</span>
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(hi, lo, -<span class="num">1</span>):
            <span class="kw">if</span> arr[i] < arr[i - <span class="num">1</span>]:
                arr[i], arr[i - <span class="num">1</span>] = arr[i - <span class="num">1</span>], arr[i]
                swapped = <span class="kw">True</span>
        lo += <span class="num">1</span>
    <span class="kw">return</span> arr`
    },
    'Odd-Even Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Odd-Even Sort (Brick Sort) wechselt zwischen zwei Phasen: In ungeraden Phasen vergleicht und tauscht er Elemente an ungerade-gerade Indexpaaren (1-2, 3-4, 5-6...), in geraden Phasen vergleicht er gerade-ungerade Paare (0-1, 2-3, 4-5...). Dies wird fortgesetzt, bis in einem vollständigen ungerade+gerade Zyklus keine Tausche mehr stattfinden.\n\nEr wurde ursprünglich für das parallele Rechnen entwickelt, bei dem alle ungeraden/geraden Vergleiche gleichzeitig in O(1) Zeit pro Phase stattfinden können, was eine parallele Komplexität von O(n) erreicht. In sequentieller Form entspricht er Bubble Sort, aber seine parallele Natur macht ihn für Hardware-Sortiernetzwerke relevant.`,
        code: `<span class="kw">def</span> <span class="fn">odd_even_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    sorted_ = <span class="kw">False</span>
    <span class="kw">while not</span> sorted_:
        sorted_ = <span class="kw">True</span>
        <span class="cm"># Odd phase</span>
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="num">1</span>, n - <span class="num">1</span>, <span class="num">2</span>):
            <span class="kw">if</span> arr[i] > arr[i + <span class="num">1</span>]:
                arr[i], arr[i + <span class="num">1</span>] = arr[i + <span class="num">1</span>], arr[i]
                sorted_ = <span class="kw">False</span>
        <span class="cm"># Even phase</span>
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="num">0</span>, n - <span class="num">1</span>, <span class="num">2</span>):
            <span class="kw">if</span> arr[i] > arr[i + <span class="num">1</span>]:
                arr[i], arr[i + <span class="num">1</span>] = arr[i + <span class="num">1</span>], arr[i]
                sorted_ = <span class="kw">False</span>
    <span class="kw">return</span> arr`
    },
    'Pancake Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Pancake Sort ist unkonventioneller Algorithmus, der nur eine Operation verwendet: das Wenden eines Präfixes des Arrays (wie das Wenden eines Stapels Pfannkuchen). Bei einem unsortierten Array sucht er das größte unsortierte Element, wendet es nach vorne und wendet dann den gesamten unsortierten Teil, um es am Ende zu platzieren.\n\nAls mathematisches Rätsel erfunden, erfordert er höchstens 2(n-1) Wendungen, um n Elemente zu sortieren. Das Problem, die minimale Anzahl von Wendungen zu finden, steht mit Bill Gates erstem veröffentlichten wissenschaftlichen Papier (1979) in Verbindung. Obwohl er für den allgemeinen Gebrauch unpraktisch ist, ist er für eingeschränkte Sortierszenarien interessant.`,
        code: `<span class="kw">def</span> <span class="fn">pancake_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    <span class="kw">for</span> size <span class="kw">in</span> <span class="bi">range</span>(n, <span class="num">1</span>, -<span class="num">1</span>):
        max_idx = arr.index(<span class="bi">max</span>(arr[:size]))
        <span class="kw">if</span> max_idx != size - <span class="num">1</span>:
            <span class="kw">if</span> max_idx != <span class="num">0</span>:
                flip(arr, max_idx)
            flip(arr, size - <span class="num">1</span>)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">flip</span>(arr, k):
    <span class="cm"># Reverse arr[0..k]</span>
    left, right = <span class="num">0</span>, k
    <span class="kw">while</span> left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += <span class="num">1</span>; right -= <span class="num">1</span>`
    },
    'Miracle Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(∞)',
            worst: 'O(∞)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Miracle Sort ist ein theoretischer Scherz-Algorithmus. Er prüft lediglich, ob das Array sortiert ist. Wenn nicht, wartet er und prüft erneut, in der Hoffnung, dass kosmische Strahlung, die Bits im Speicher umdreht, das Array irgendwann in sortierter Reihenfolge anordnet.\n\nDies ist kein ernsthafter Algorithmus. Er verlässt sich auf zufällige Bit-Flips durch kosmische Strahlung im RAM, um Daten spontan zu sortieren. Die erwartete Laufzeit ist für jedes nicht-triviale Array effektiv unendlich. Er wird hier als extremes Beispiel für probabilistisches Sortieren und als humorvoller Gegenpol zu gut durchdachten Algorithmen aufgeführt. Nicht in der Produktion verwenden (oder jemals).`,
        code: `<span class="kw">import</span> time

<span class="kw">def</span> <span class="fn">miracle_sort</span>(arr):
    <span class="cm"># Wait for cosmic rays to sort the array</span>
    <span class="kw">while not</span> is_sorted(arr):
        <span class="cm"># Just... wait for a miracle</span>
        time.sleep(<span class="num">1</span>)
        <span class="cm"># Cosmic rays *might* flip bits...</span>
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">is_sorted</span>(arr):
    <span class="kw">return</span> <span class="bi">all</span>(
        arr[i] <= arr[i + <span class="num">1</span>]
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="bi">len</span>(arr) - <span class="num">1</span>)
    )

<span class="cm"># Expected runtime: heat death of the universe</span>`
    },
    'Bogo Sort': {
        complexity: {
            best: 'O(n)',
            avg: 'O(n·n!)',
            worst: 'O(∞)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Bogo Sort (auch bekannt als Permutation Sort, Stupid Sort oder Monkey Sort) generiert zufällige Permutationen des Arrays, bis es zufällig sortiert ist. Seine durchschnittliche Komplexität beträgt O(n·n!), was ihn zu einem der ineffizientesten bekannten Sortieralgorithmen macht.\n\nFür n=10 beträgt die erwartete Anzahl an zufälligen Mischvorgängen 10! ≈ 3,6 Millionen. Die probabilistische Variante BogoBogoSort ist noch schlechter. Es ist das klassische Beispiel dafür, was man <em>nicht</em> tun sollte, nützlich nur um das Konzept zu vermitteln, dass ein korrekter Algorithmus nicht effizient sein muss. Er wird manchmal als der Algorithmus des betrunkenen Kartenmischers bezeichnet.`,
        code: `<span class="kw">import</span> random

<span class="kw">def</span> <span class="fn">bogo_sort</span>(arr):
    <span class="kw">while not</span> is_sorted(arr):
        random.shuffle(arr)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">is_sorted</span>(arr):
    <span class="kw">return</span> <span class="bi">all</span>(
        arr[i] <= arr[i + <span class="num">1</span>]
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="bi">len</span>(arr) - <span class="num">1</span>)
    )

<span class="cm"># Average: O(n · n!) — catastrophically slow</span>
<span class="cm"># For n=10: ~3.6 million shuffles expected</span>`
    },
    'Bitonic Sort': {
        complexity: {
            best: 'O(n log² n)',
            avg: 'O(n log² n)',
            worst: 'O(n log² n)',
            space: 'O(n log² n)'
        },
        colors: {
            best: 'tc-ok',
            avg: 'tc-ok',
            worst: 'tc-ok'
        },
        desc: `Bitonic Sort ist ein paralleler Sortieralgorithmus, der auf dem Konzept einer <em>bitonischen Sequenz</em> basiert, einer Sequenz, die zuerst steigt und dann fällt (oder umgekehrt). Der Algorithmus konstruiert rekursiv bitonische Sequenzen und führt sie zusammen, wodurch letztendlich eine sortierte Ausgabe entsteht.\n\nSeine wahre Stärke liegt in seiner Parallelität: Alle Vergleiche innerhalb einer Stufe können gleichzeitig stattfinden, was eine parallele Zeit von O(log² n) bei einer Gesamtarbeit von O(n log² n) ergibt. Dadurch eignet er sich hervorragend für GPU-Sortierung und FPGA-Implementierungen. Sequentiell ist er O(n log² n), was etwas schlechter als optimale Vergleichssortierungen ist.`,
        code: `<span class="kw">def</span> <span class="fn">bitonic_sort</span>(arr, lo=<span class="num">0</span>, n=<span class="kw">None</span>, asc=<span class="kw">True</span>):
    <span class="kw">if</span> n <span class="kw">is</span> <span class="kw">None</span>: n = <span class="bi">len</span>(arr)
    <span class="kw">if</span> n > <span class="num">1</span>:
        mid = n // <span class="num">2</span>
        bitonic_sort(arr, lo, mid, <span class="kw">True</span>)
        bitonic_sort(arr, lo + mid, n - mid, <span class="kw">False</span>)
        bitonic_merge(arr, lo, n, asc)
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">bitonic_merge</span>(arr, lo, n, asc):
    <span class="kw">if</span> n > <span class="num">1</span>:
        mid = n // <span class="num">2</span>
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(lo, lo + mid):
            <span class="kw">if</span> (arr[i] > arr[i + mid]) == asc:
                arr[i], arr[i+mid] = arr[i+mid], arr[i]
        bitonic_merge(arr, lo, mid, asc)
        bitonic_merge(arr, lo + mid, n - mid, asc)`
    },
    'Radix Sort': {
        complexity: {
            best: 'O(nk)',
            avg: 'O(nk)',
            worst: 'O(nk)',
            space: 'O(n+k)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-good',
            worst: 'tc-good'
        },
        desc: `Radix Sort ist ein nicht-vergleichsbasierter Sortieralgorithmus für Ganzzahlen, der Daten durch das Verarbeiten einzelner Ziffern sortiert. LSD (Least Significant Digit) Radix Sort verarbeitet Ziffern von der niederwertigsten zur höherwertigsten Stelle und verwendet eine stabile Sortierung (typischerweise Counting Sort) als Unterprogramm für jede Ziffernposition.\n\nEr läuft in O(nk) Zeit, wobei k die Anzahl der Ziffern (Schlüssellänge) ist. Für Ganzzahlen mit fester Breite (z. B. 32-Bit) ist k konstant, was ihn effektiv zu O(n) macht, schneller als die untere Schranke von Ω(n log n) jeder Vergleichssortierung. Er wird häufig bei der Konstruktion von Suffix-Arrays und in Datenbanksystemen eingesetzt.`,
        code: `<span class="kw">def</span> <span class="fn">radix_sort</span>(arr):
    <span class="kw">if not</span> arr: <span class="kw">return</span> arr
    max_val = <span class="bi">max</span>(arr)
    exp = <span class="num">1</span>
    <span class="kw">while</span> max_val // exp > <span class="num">0</span>:
        counting_sort(arr, exp)
        exp *= <span class="num">10</span>
    <span class="kw">return</span> arr

<span class="kw">def</span> <span class="fn">counting_sort</span>(arr, exp):
    n = <span class="bi">len</span>(arr)
    output = [<span class="num">0</span>] * n
    count = [<span class="num">0</span>] * <span class="num">10</span>
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n):
        idx = (arr[i] // exp) % <span class="num">10</span>
        count[idx] += <span class="num">1</span>
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(<span class="num">1</span>, <span class="num">10</span>):
        count[i] += count[i - <span class="num">1</span>]
    <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(n - <span class="num">1</span>, -<span class="num">1</span>, -<span class="num">1</span>):
        idx = (arr[i] // exp) % <span class="num">10</span>
        output[count[idx] - <span class="num">1</span>] = arr[i]
        count[idx] -= <span class="num">1</span>
    arr[:] = output`
    },
    'Shell Sort': {
        complexity: {
            best: 'O(n log n)',
            avg: 'O(n log² n)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-ok',
            worst: 'tc-bad'
        },
        desc: `Shell Sort ist eine Verallgemeinerung von Insertion Sort, die den Austausch von weit voneinander entfernten Elementen ermöglicht. Er beginnt mit einem großen Abstand zwischen den verglichenen Elementen und reduziert den Abstand schrittweise, bis er 1 beträgt (an diesem Punkt entspricht er dem regulären Insertion Sort).\n\nDie Wahl der Abstandsfolge beeinflusst die Leistung dramatisch. Knuths Folge (1, 4, 13, 40, 121...) liefert in der Praxis O(n^{3/2}). Shell Sort war der erste Algorithmus, der die O(n²)-Barriere für In-Place-Vergleichssortierung durchbrach. Obwohl er asymptotisch nicht optimal ist, machen ihn seine Einfachheit und sein gutes Cache-Verhalten in eingebetteten Systemen wettbewerbsfähig.`,
        code: `<span class="kw">def</span> <span class="fn">shell_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    <span class="cm"># Knuth's gap sequence: 1, 4, 13, 40, ...</span>
    gap = <span class="num">1</span>
    <span class="kw">while</span> gap < n // <span class="num">3</span>:
        gap = gap * <span class="num">3</span> + <span class="num">1</span>
    <span class="kw">while</span> gap > <span class="num">0</span>:
        <span class="kw">for</span> i <span class="kw">in</span> <span class="bi">range</span>(gap, n):
            temp = arr[i]
            j = i
            <span class="kw">while</span> j >= gap <span class="kw">and</span> arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap = (gap - <span class="num">1</span>) // <span class="num">3</span>
    <span class="kw">return</span> arr`
    },
    'Comb Sort': {
        complexity: {
            best: 'O(n log n)',
            avg: 'O(n²/2ᵖ)',
            worst: 'O(n²)',
            space: 'O(1)'
        },
        colors: {
            best: 'tc-good',
            avg: 'tc-ok',
            worst: 'tc-bad'
        },
        desc: `Comb Sort verbessert Bubble Sort auf dieselbe Weise, wie Shell Sort Insertion Sort verbessert: Anstatt immer benachbarte Elemente zu vergleichen, verwendet er einen schrumpfenden Abstand, der groß beginnt und sich um einen Schrumpfungsfaktor (typischerweise 1,3) verringert, bis er 1 erreicht.\n\Der große Anfangsabstand eliminiert Schildkröten schnell, kleine Werte nahe dem Ende des Arrays, die Bubble Sort verlangsamen. Der Schrumpfungsfaktor von 1,3 wurde empirisch als optimal ermittelt. Comb Sort ist schnell und einfach zu implementieren, obwohl er ohne zusätzliche Optimierungen im Worst-Case O(n²) bleibt.`,
        code: `<span class="kw">def</span> <span class="fn">comb_sort</span>(arr):
    n = <span class="bi">len</span>(arr)
    gap = n
    shrink = <span class="num">1.3</span>
    sorted_ = <span class="kw">False</span>
    <span class="kw">while not</span> sorted_:
        gap = <span class="bi">int</span>(gap / shrink)
        <span class="kw">if</span> gap <= <span class="num">1</span>:
            gap = <span class="num">1</span>
            sorted_ = <span class="kw">True</span>
        i = <span class="num">0</span>
        <span class="kw">while</span> i + gap < n:
            <span class="kw">if</span> arr[i] > arr[i + gap]:
                arr[i], arr[i + gap] = arr[i + gap], arr[i]
                sorted_ = <span class="kw">False</span>
            i += <span class="num">1</span>
    <span class="kw">return</span> arr`
    },
    'Stooge Sort': {
        complexity: {
            best: 'O(n^2.71)',
            avg: 'O(n^2.71)',
            worst: 'O(n^2.71)',
            space: 'O(n)'
        },
        colors: {
            best: 'tc-bad',
            avg: 'tc-bad',
            worst: 'tc-bad'
        },
        desc: `Stooge Sort ist ein rekursiver Sortieralgorithmus, der in CLRS (Introduction to Algorithms) als bewusst ineffizientes Beispiel definiert ist. Er funktioniert wie folgt: (1) Vertauschen des ersten und letzten Elements, wenn sie in der falschen Reihenfolge sind, (2) rekursives Sortieren der ersten zwei Drittel des Arrays, (3) rekursives Sortieren der letzten zwei Drittel, dann (4) erneutes rekursives Sortieren der ersten zwei Drittel.\n\nSeine Zeitkomplexität beträgt O(n^{log(3)/log(1.5)}) ≈ O(n^{2.71}), was schlechter als Bubble Sort ist. Er ist nach den Three Stooges benannt und erscheint absichtlich in CLRS als Lehrbuchbeispiel dafür, warum Rekursionsgleichungen wichtig sind. Niemals für echte Daten verwenden.`,
        code: `<span class="kw">import</span> math

<span class="kw">def</span> <span class="fn">stooge_sort</span>(arr, lo=<span class="num">0</span>, hi=<span class="kw">None</span>):
    <span class="kw">if</span> hi <span class="kw">is</span> <span class="kw">None</span>: hi = <span class="bi">len</span>(arr) - <span class="num">1</span>
    <span class="kw">if</span> arr[lo] > arr[hi]:
        arr[lo], arr[hi] = arr[hi], arr[lo]
    <span class="kw">if</span> hi - lo + <span class="num">1</span> > <span class="num">2</span>:
        t = (hi - lo + <span class="num">1</span>) // <span class="num">3</span>
        stooge_sort(arr, lo, hi - t)
        stooge_sort(arr, lo + t, hi)
        stooge_sort(arr, lo, hi - t)
    <span class="kw">return</span> arr

<span class="cm"># Complexity: O(n^(log3/log1.5)) ≈ O(n^2.71)</span>
<span class="cm"># Worse than Bubble Sort — purely educational!</span>`
    }
};

/* ════════════════════════════════════════════
   STATE
════════════════════════════════════════════ */
let arr = [],
    bars = [];
let sorting = false,
    stopFlag = false;
let comparisons = 0,
    swaps = 0,
    accesses = 0,
    startTime = 0;
let currentCategory = 'log';
let currentAlgo = 'Quick Sort';
const speedSlider = document.getElementById('speed-slider');
const speedVal = document.getElementById('speed-val');
speedSlider.oninput = () => {
    speedVal.textContent = speedSlider.value;
};

/* ════════════════════════════════════════════
   INIT
════════════════════════════════════════════ */
function init() {
    buildNav();
    selectAlgo(currentAlgo);
    generateArray();
}

function setCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.cat-' + cat).classList.add('active');
    buildNav();
    selectAlgo(CATEGORIES[cat][0]);
    generateArray();
}

function buildNav() {
    const nav = document.getElementById('algo-nav');
    nav.innerHTML = '';
    CATEGORIES[currentCategory].forEach(name => {
        const btn = document.createElement('button');
        btn.className = 'algo-btn' + (name === currentAlgo ? ' active' : '');
        btn.textContent = name;
        btn.onclick = () => {
            if (!sorting) {
                selectAlgo(name);
                generateArray();
            }
        };
        nav.appendChild(btn);
    });
}

function selectAlgo(name) {
    currentAlgo = name;
    document.querySelectorAll('.algo-btn').forEach(b => {
        b.classList.toggle('active', b.textContent === name);
    });
    const d = ALGO_DATA[name];
    document.getElementById('algo-title').textContent = name;
    document.getElementById('algo-desc').innerHTML = d.desc.replace(/\n/g, '<br><br>');
    document.getElementById('code-block').innerHTML = d.code;

    // Complexity badge
    document.getElementById('complexity-badge').innerHTML =
        `Avg <b>${d.complexity.avg}</b> &nbsp;|&nbsp; Space <b>${d.complexity.space}</b>`;

    // Complexity table
    const tbody = document.getElementById('complexity-table');
    tbody.innerHTML = `
    <tr><td>Best</td><td class="${d.colors.best}">${d.complexity.best}</td><td>${d.complexity.space}</td></tr>
    <tr><td>Average</td><td class="${d.colors.avg}">${d.complexity.avg}</td><td>${d.complexity.space}</td></tr>
    <tr><td>Worst</td><td class="${d.colors.worst}">${d.complexity.worst}</td><td>${d.complexity.space}</td></tr>
  `;
}

function onSizeChange(v) {
    document.getElementById('size-val').textContent = v;
    if (!sorting) generateArray();
}

function generateArray() {
    const n = parseInt(document.getElementById('size-slider').value);
    arr = Array.from({
        length: n
    }, (_, i) => Math.floor(Math.random() * 90) + 10);
    resetStats();
    renderBars();
}

function resetStats() {
    comparisons = swaps = accesses = 0;
    updateStats();
}

function updateStats() {
    document.getElementById('stat-comp').textContent = comparisons.toLocaleString();
    document.getElementById('stat-swap').textContent = swaps.toLocaleString();
    document.getElementById('stat-access').textContent = accesses.toLocaleString();
    document.getElementById('stat-time').textContent = sorting ? Math.round(performance.now() - startTime) : document.getElementById('stat-time').textContent;
}

/* ════════════════════════════════════════════
   RENDERING
════════════════════════════════════════════ */
function renderBars(highlights = {}) {
    const container = document.getElementById('bar-container');
    const maxVal = Math.max(...arr);
    if (bars.length !== arr.length) {
        container.innerHTML = '';
        bars = arr.map((v, i) => {
            const b = document.createElement('div');
            b.className = 'bar';
            container.appendChild(b);
            return b;
        });
    }
    bars.forEach((b, i) => {
        b.style.height = (arr[i] / maxVal * 95) + '%';
        b.className = 'bar';
        if (highlights.sorted?.has(i)) b.classList.add('sorted');
        else if (highlights.pivot === i) b.classList.add('pivot');
        else if (highlights.active?.has(i)) b.classList.add('active');
        else if (highlights.compare?.has(i)) b.classList.add('compare');
    });
}

function delay() {
    const speed = parseInt(speedSlider.value);
    const ms = Math.max(1, Math.round(120 / speed));
    return new Promise(r => setTimeout(r, ms));
}

async function highlight(h) {
    renderBars(h);
    await delay();
    comparisons += (h.compare?.size || 0) > 0 ? 1 : 0;
    updateStats();
    return !stopFlag;
}

/* ════════════════════════════════════════════
   SORT CONTROL
════════════════════════════════════════════ */
async function startSort() {
    if (sorting) return;
    sorting = true;
    stopFlag = false;
    resetStats();
    startTime = performance.now();
    document.getElementById('btn-sort').disabled = true;
    document.getElementById('btn-stop').style.display = 'inline-block';
    document.querySelectorAll('.algo-btn').forEach(b => b.style.pointerEvents = 'none');

    await runAlgorithm();

    sorting = false;
    document.getElementById('btn-sort').disabled = false;
    document.getElementById('btn-stop').style.display = 'none';
    document.querySelectorAll('.algo-btn').forEach(b => b.style.pointerEvents = '');
    document.getElementById('stat-time').textContent = Math.round(performance.now() - startTime);
    if (!stopFlag) renderBars({
        sorted: new Set(arr.map((_, i) => i))
    });
}

function stopSort() {
    stopFlag = true;
}

async function runAlgorithm() {
    const sorted = new Set();
    switch (currentAlgo) {
        case 'Quick Sort':
            await quickSort(0, arr.length - 1, sorted);
            break;
        case 'Merge Sort':
            await mergeSortViz(0, arr.length - 1, sorted);
            break;
        case 'Heap Sort':
            await heapSort(sorted);
            break;
        case 'Bubble Sort':
            await bubbleSort(sorted);
            break;
        case 'Selection Sort':
            await selectionSort(sorted);
            break;
        case 'Insertion Sort':
            await insertionSort(sorted);
            break;
        case 'Gnome Sort':
            await gnomeSort(sorted);
            break;
        case 'Shaker Sort':
            await shakerSort(sorted);
            break;
        case 'Odd-Even Sort':
            await oddEvenSort(sorted);
            break;
        case 'Pancake Sort':
            await pancakeSort(sorted);
            break;
        case 'Miracle Sort':
            await miracleSort(sorted);
            break;
        case 'Bogo Sort':
            await bogoSort(sorted);
            break;
        case 'Bitonic Sort':
            await bitonicSort(0, arr.length, true, sorted);
            break;
        case 'Radix Sort':
            await radixSortViz(sorted);
            break;
        case 'Shell Sort':
            await shellSort(sorted);
            break;
        case 'Comb Sort':
            await combSort(sorted);
            break;
        case 'Stooge Sort':
            await stoogeSort(0, arr.length - 1, sorted);
            break;
    }
}

/* ════════════════════════════════════════════
   ALGORITHM IMPLEMENTATIONS (animated)
════════════════════════════════════════════ */

async function quickSort(lo, hi, sorted) {
    if (stopFlag || lo >= hi) return;
    let pivot = arr[hi],
        i = lo - 1;
    accesses++;
    for (let j = lo; j < hi; j++) {
        if (stopFlag) return;
        comparisons++;
        accesses += 2;
        await highlight({
            compare: new Set([j, hi]),
            pivot: hi,
            sorted
        });
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            await highlight({
                active: new Set([i, j]),
                pivot: hi,
                sorted
            });
        }
    }
    [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
    swaps++;
    const p = i + 1;
    sorted.add(p);
    await highlight({
        pivot: p,
        sorted
    });
    await quickSort(lo, p - 1, sorted);
    await quickSort(p + 1, hi, sorted);
}

async function mergeSortViz(lo, hi, sorted) {
    if (stopFlag || lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    await mergeSortViz(lo, mid, sorted);
    await mergeSortViz(mid + 1, hi, sorted);
    await mergeViz(lo, mid, hi, sorted);
}

async function mergeViz(lo, mid, hi, sorted) {
    const left = arr.slice(lo, mid + 1);
    const right = arr.slice(mid + 1, hi + 1);
    let i = 0,
        j = 0,
        k = lo;
    while (i < left.length && j < right.length) {
        if (stopFlag) return;
        comparisons++;
        accesses += 2;
        await highlight({
            compare: new Set([lo + i, mid + 1 + j]),
            sorted
        });
        if (left[i] <= right[j]) {
            arr[k++] = left[i++];
        } else {
            arr[k++] = right[j++];
        }
        await highlight({
            active: new Set([k - 1]),
            sorted
        });
    }
    while (i < left.length) {
        arr[k++] = left[i++];
        accesses++;
    }
    while (j < right.length) {
        arr[k++] = right[j++];
        accesses++;
    }
    for (let x = lo; x <= hi; x++) sorted.add(x);
}

async function heapSort(sorted) {
    const n = arr.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i, sorted);
    for (let i = n - 1; i > 0; i--) {
        if (stopFlag) return;
        [arr[0], arr[i]] = [arr[i], arr[0]];
        swaps++;
        sorted.add(i);
        await highlight({
            active: new Set([0, i]),
            sorted
        });
        await heapify(i, 0, sorted);
    }
    sorted.add(0);
}

async function heapify(n, root, sorted) {
    let largest = root,
        l = 2 * root + 1,
        r = 2 * root + 2;
    if (l < n) {
        comparisons++;
        accesses += 2;
        if (arr[l] > arr[largest]) largest = l;
    }
    if (r < n) {
        comparisons++;
        accesses += 2;
        if (arr[r] > arr[largest]) largest = r;
    }
    if (largest !== root) {
        [arr[root], arr[largest]] = [arr[largest], arr[root]];
        swaps++;
        await highlight({
            active: new Set([root, largest]),
            sorted
        });
        await heapify(n, largest, sorted);
    }
}

async function bubbleSort(sorted) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([j, j + 1]),
                sorted
            });
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swaps++;
                swapped = true;
                await highlight({
                    active: new Set([j, j + 1]),
                    sorted
                });
            }
        }
        sorted.add(n - i - 1);
        if (!swapped) {
            for (let k = 0; k < n - i - 1; k++) sorted.add(k);
            break;
        }
    }
}

async function selectionSort(sorted) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([j, minIdx]),
                active: new Set([i]),
                sorted
            });
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            swaps++;
        }
        sorted.add(i);
        await highlight({
            sorted
        });
    }
}

async function insertionSort(sorted) {
    sorted.add(0);
    for (let i = 1; i < arr.length; i++) {
        if (stopFlag) return;
        let key = arr[i],
            j = i - 1;
        await highlight({
            active: new Set([i]),
            sorted
        });
        while (j >= 0 && arr[j] > key) {
            if (stopFlag) return;
            comparisons++;
            accesses++;
            arr[j + 1] = arr[j];
            swaps++;
            j--;
            await highlight({
                active: new Set([j + 1, j + 2]),
                sorted
            });
        }
        arr[j + 1] = key;
        sorted.add(i);
    }
}

async function gnomeSort(sorted) {
    let i = 0,
        n = arr.length;
    while (i < n) {
        if (stopFlag) return;
        if (i === 0 || arr[i] >= arr[i - 1]) {
            comparisons++;
            accesses += 2;
            sorted.add(i === n - 1 ? i : -1);
            await highlight({
                active: new Set([i]),
                sorted
            });
            i++;
        } else {
            [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
            swaps++;
            await highlight({
                active: new Set([i, i - 1]),
                sorted
            });
            i--;
        }
    }
}

async function shakerSort(sorted) {
    let lo = 0,
        hi = arr.length - 1,
        swapped = true;
    while (swapped && lo < hi) {
        swapped = false;
        for (let i = lo; i < hi; i++) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i + 1]),
                sorted
            });
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swaps++;
                swapped = true;
            }
        }
        sorted.add(hi--);
        for (let i = hi; i > lo; i--) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i - 1]),
                sorted
            });
            if (arr[i] < arr[i - 1]) {
                [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
                swaps++;
                swapped = true;
            }
        }
        sorted.add(lo++);
    }
}

async function oddEvenSort(sorted) {
    let s = false;
    const n = arr.length;
    while (!s) {
        s = true;
        for (let i = 1; i < n - 1; i += 2) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i + 1]),
                sorted
            });
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swaps++;
                s = false;
            }
        }
        for (let i = 0; i < n - 1; i += 2) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i + 1]),
                sorted
            });
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swaps++;
                s = false;
            }
        }
    }
}

async function pancakeSort(sorted) {
    for (let size = arr.length; size > 1; size--) {
        if (stopFlag) return;
        let maxIdx = 0;
        for (let i = 1; i < size; i++) {
            comparisons++;
            accesses += 2;
            if (arr[i] > arr[maxIdx]) maxIdx = i;
        }
        if (maxIdx !== size - 1) {
            if (maxIdx !== 0) await flipViz(maxIdx, sorted);
            await flipViz(size - 1, sorted);
        }
        sorted.add(size - 1);
    }
    sorted.add(0);
}

async function flipViz(k, sorted) {
    let l = 0,
        r = k;
    while (l < r) {
        if (stopFlag) return;
        [arr[l], arr[r]] = [arr[r], arr[l]];
        swaps++;
        await highlight({
            active: new Set([l, r]),
            sorted
        });
        l++;
        r--;
    }
}

async function miracleSort(sorted) {
    let isSorted = false,
        attempts = 0;
    while (!isSorted && !stopFlag) {
        isSorted = true;
        for (let i = 0; i < arr.length - 1; i++) {
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i + 1]),
                sorted
            });
            if (arr[i] > arr[i + 1]) {
                isSorted = false;
                break;
            }
            sorted.add(i);
        }
        attempts++;
        if (!isSorted) {
            sorted.clear();
            await new Promise(r => setTimeout(r, 300));
        }
    }
}

async function bogoSort(sorted) {
    const isSorted = () => {
        for (let i = 0; i < arr.length - 1; i++)
            if (arr[i] > arr[i + 1]) return false;
        return true;
    };
    let shuffles = 0;
    while (!isSorted() && !stopFlag && shuffles < 500) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
        }
        shuffles++;
        renderBars({
            active: new Set(Array.from({
                length: arr.length
            }, (_, i) => i))
        });
        await delay();
        comparisons += arr.length;
    }
    if (isSorted())
        for (let i = 0; i < arr.length; i++) sorted.add(i);
}

async function bitonicSort(lo, n, asc, sorted) {
    if (n <= 1 || stopFlag) return;
    const mid = Math.floor(n / 2);
    await bitonicSort(lo, mid, true, sorted);
    await bitonicSort(lo + mid, n - mid, false, sorted);
    await bitonicMerge(lo, n, asc, sorted);
}

async function bitonicMerge(lo, n, asc, sorted) {
    if (n <= 1 || stopFlag) return;
    const mid = Math.floor(n / 2);
    for (let i = lo; i < lo + mid; i++) {
        if (stopFlag) return;
        comparisons++;
        accesses += 2;
        await highlight({
            compare: new Set([i, i + mid]),
            sorted
        });
        if ((arr[i] > arr[i + mid]) === asc) {
            [arr[i], arr[i + mid]] = [arr[i + mid], arr[i]];
            swaps++;
        }
    }
    await bitonicMerge(lo, mid, asc, sorted);
    await bitonicMerge(lo + mid, n - mid, asc, sorted);
}

async function radixSortViz(sorted) {
    const max = Math.max(...arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        if (stopFlag) return;
        await countingSortViz(exp, sorted);
    }
    for (let i = 0; i < arr.length; i++) sorted.add(i);
}

async function countingSortViz(exp, sorted) {
    const n = arr.length,
        output = new Array(n),
        count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
        count[Math.floor(arr[i] / exp) % 10]++;
        accesses++;
    }
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = n - 1; i >= 0; i--) {
        const idx = Math.floor(arr[i] / exp) % 10;
        output[count[idx] - 1] = arr[i];
        count[idx]--;
        accesses++;
    }
    for (let i = 0; i < n; i++) {
        if (stopFlag) return;
        arr[i] = output[i];
        swaps++;
        await highlight({
            active: new Set([i]),
            sorted
        });
    }
}

async function shellSort(sorted) {
    const n = arr.length;
    let gap = 1;
    while (gap < n / 3) gap = gap * 3 + 1;
    while (gap > 0) {
        for (let i = gap; i < n; i++) {
            if (stopFlag) return;
            let temp = arr[i],
                j = i;
            accesses++;
            while (j >= gap && arr[j - gap] > temp) {
                if (stopFlag) return;
                comparisons++;
                accesses++;
                arr[j] = arr[j - gap];
                swaps++;
                await highlight({
                    active: new Set([j, j - gap]),
                    sorted
                });
                j -= gap;
            }
            arr[j] = temp;
        }
        gap = Math.floor((gap - 1) / 3);
    }
    for (let i = 0; i < n; i++) sorted.add(i);
}

async function combSort(sorted) {
    const n = arr.length;
    let gap = n,
        s = false;
    while (!s) {
        gap = Math.max(1, Math.floor(gap / 1.3));
        if (gap === 1) s = true;
        for (let i = 0; i + gap < n; i++) {
            if (stopFlag) return;
            comparisons++;
            accesses += 2;
            await highlight({
                compare: new Set([i, i + gap]),
                sorted
            });
            if (arr[i] > arr[i + gap]) {
                [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
                swaps++;
                s = false;
            }
        }
    }
    for (let i = 0; i < n; i++) sorted.add(i);
}

async function stoogeSort(lo, hi, sorted) {
    if (stopFlag || lo >= hi) return;
    comparisons++;
    accesses += 2;
    await highlight({
        compare: new Set([lo, hi]),
        sorted
    });
    if (arr[lo] > arr[hi]) {
        [arr[lo], arr[hi]] = [arr[hi], arr[lo]];
        swaps++;
    }
    if (hi - lo + 1 > 2) {
        const t = Math.floor((hi - lo + 1) / 3);
        await stoogeSort(lo, hi - t, sorted);
        await stoogeSort(lo + t, hi, sorted);
        await stoogeSort(lo, hi - t, sorted);
    }
}

/* ════════════════════════════════════════════
   COPY CODE
════════════════════════════════════════════ */
function copyCode() {
    const text = document.getElementById('code-block').textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector('.copy-btn');
        btn.textContent = 'kopiert!';
        setTimeout(() => btn.textContent = 'kopieren', 1500);
    });
}

/* ════════════════════════════════════════════
   START
════════════════════════════════════════════ */
window.addEventListener('load', init);