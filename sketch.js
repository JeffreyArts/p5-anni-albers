// Declareer de variabelen (zie de README.md voor meer uitleg)
const horizontaleVlakken = 12
const verticaleVlakken = 7
const vlakRatio = "1:2" 
const canvasWidth = 300
const canvasHeight = vlakRatio.split(":")[1] * canvasWidth  // Bereken de hoogte van het canvas op basis van het vlak ratio en de breedte van het canvas
const vlakWidth = canvasWidth / horizontaleVlakken
const vlakHeight = canvasHeight / verticaleVlakken


// Functie om een vlak met strepen te genereren
const generateStrepenVlak = function(startX, startY) {
    // Aantal strepen per vlak
    const aantalStrepen = 6

    // Kleuren voor de strepen
    const kleuren = ["#010812", "#8e872c", "#626c6e"]

    // Kies een willekeurige kleur index
    let willekeurigGetal1 = Math.floor(random(0, kleuren.length))
    let willekeurigGetal2 = Math.floor(random(0, kleuren.length))

    // Zolang beide indexen gelijk zijn, kies een andere willekeurige kleur index
    while (willekeurigGetal1 === willekeurigGetal2) {
        willekeurigGetal2 = Math.floor(random(0, kleuren.length))
    }

    // Voer de volgende code zesmaal uit (aantalStrepen == 6)
    for (let i = 0; i < aantalStrepen; i++) {

        // Alle even indexen krijgen de eerste kleur, alle oneven indexen krijgen de tweede kleur
        // Lees hier meer over hoe de modulus precies werkt (%): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
        if (i % 2 === 0) {
            fill(kleuren[willekeurigGetal1])
        } else {
            fill(kleuren[willekeurigGetal2])
        }
        
        // Bereken de x & y posities van de streep
        const xPos = startX
        const yPos = startY + i * vlakHeight / aantalStrepen
        
        // Teken de streep
        rect(xPos, yPos, vlakWidth, vlakHeight / aantalStrepen + 1)
    }
}

// Functie om een vlak te genereren
const generateVlak = function(startX, startY) {
    // Kleuren voor de vlak
    const kleuren = ["#fbedd2", "#f9f366", "#626c6e"]

    // Kies een willekeurige kleur index
    // Eerst kiezen we een willekeurig getal tussen 0 en de lengte van de kleuren array
    let willekeurigGetal = random(0, Math.floor(kleuren.length))
    // Daarna ronden we dit getal naar beneden af met floor. Dit omdat we geen 1.32154, of 2.789432 willen, we willen alleen maar gehele getallen
    willekeurigGetal = Math.floor(willekeurigGetal)

    // Vul het vlak met de gekozen kleur
    fill(kleuren[willekeurigGetal])
    
    // Bereken de x & y posities van het vlak
    const xPos = startX
    const yPos = startY

    // Teken het vlak
    rect(xPos, yPos, vlakWidth, vlakHeight+1)
}

// Functie om het canvas te vullen met verschillende vlakken
const generateVlakken = function() {
    // Loop door alle x en y posities
    for (let x = 0; x < horizontaleVlakken; x++) {
        for (let y = 0; y < verticaleVlakken; y++) {

            // Kies een willekeurige getal tussen 0 en 5, en rond dit getal naar boven af (ceil staat voor "ceiling")
            const willekeurigGetal = Math.ceil(random(0, 5))

            // Bereken de start posities voor het vlak
            const xPos = x * vlakWidth
            const yPos = y * vlakHeight

            // Teken het vlak met strepen of het vlak zonder strepen
            // 4/5 kans op een vlak met strepen, 1/5 kans op een vlak zonder strepen
            if (willekeurigGetal <= 4) {
                generateStrepenVlak(xPos, yPos)
            } else {
                generateVlak(xPos, yPos)
            } 
        }
    }
}

// P5 functies voor het initialiseren en tekenen
function setup() {
    createCanvas(canvasWidth, canvasHeight).parent("reproductie")
    background("white");
    noStroke()
    generateVlakken()
}

// Functie om het canvas te wissen en de vlakken opnieuw te genereren, wordt aangeroepen wanneer de gebruiker op de "Regenerate" knop klikt
function regenerate() {
    clear()
    generateVlakken()
}