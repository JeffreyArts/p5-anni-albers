# P5 Anni Albers Reproductie

Dit project genereert een grid-compositie geïnspireerd op het werk van Anni Albers met behulp van de p5.js library. Het canvas toont een raster van vlakken; de meeste vlakken bestaan uit horizontale strepen in twee contrasterende kleuren, een kleiner deel is een effen vlak. De verhoudingen van het gehele werk volgen een vaste ratio die afgeleid is van het originele werk.

## Project Structuur

- `index.html` - HTML-bestand dat de p5.js library laadt, de UI bevat en een container (`div#reproductie`) waar het canvas in wordt geplaatst
- `sketch.js` - Hoofdbestand met alle JavaScript code voor de compositiegenerator
- `libraries/p5.min.js` - De p5.js library
- `style.css` - Stijlen voor layout, typografie en figuren

## Variabelen Uitleg

### Canvas & Grid Variabelen
- `horizontaleVlakken` - Aantal kolommen in het raster (12)
- `verticaleVlakken` - Aantal rijen in het raster (7)
- `vlakRatio` - Verhouding tussen hoogte en breedte van het totale werk als tekst "breedte:hoogte" (hier "1:2"). Wordt gebruikt om `canvasHeight` te bepalen uit `canvasWidth`.
- `canvasWidth` - De breedte van het canvas in pixels (300)
- `canvasHeight` - De hoogte van het canvas in pixels, berekend als tweede deel van `vlakRatio` × `canvasWidth`
- `vlakWidth` - De breedte per vlak: `canvasWidth / horizontaleVlakken`
- `vlakHeight` - De hoogte per vlak: `canvasHeight / verticaleVlakken`

### Kleurcollecties
- Strepen-kleuren: `['#010812', '#8e872c', '#626c6e']` — donkere/blikmetaal-achtige tinten voor contrasterende strepen
- Vlak-kleuren: `['#fbedd2', '#f9f366', '#626c6e']` — effen achtergrondtinten met een accentkleur

## Functies Uitleg

### generateStrepenVlak(startX, startY)
Genereert een vlak dat uit horizontale strepen bestaat:

1. **Configuratie**: Gebruikt `aantalStrepen = 6` en twee verschillende kleuren uit de strepen-kleurenlijst
2. **Kleurkeuze**: Kiest twee willekeurige, verschillende indexen zodat de strepen afwisselen tussen twee kleuren
3. **Loop**: Itereert 6 keer; voor elke index berekent het de y-positie binnen het vlak en tekent een horizontale `rect`
4. **Tekenen**: Elke streep heeft breedte `vlakWidth` en hoogte `vlakHeight / aantalStrepen (+1 voor overlap)` zodat het vlak visueel gesloten is

### generateVlak(startX, startY)
Genereert een effen vlak in één kleur:

1. **Kleurkeuze**: Kiest een willekeurige kleur uit de vlak-kleurenlijst (via `random` en `Math.floor`)
2. **Posities**: Gebruikt `startX` en `startY` als linkerbovenhoek
3. **Tekenen**: Tekt een `rect` met breedte `vlakWidth` en hoogte `vlakHeight (+1)` om randgaten te vermijden

### generateVlakken()
Vult het volledige canvas met vlakken rij-voor-rij:

1. **Raster**: Dubbele loop over `x` in `horizontaleVlakken` en `y` in `verticaleVlakken`
2. **Kansverdeling**: Kiest `Math.ceil(random(0, 5))` — bij waarden 1-4 tekent het een strepenvlak (4/5 kans), bij 5 een effen vlak (1/5 kans)
3. **Plaatsing**: Berekent `xPos = x * vlakWidth` en `yPos = y * vlakHeight` en roept de juiste generatiefunctie aan

### P5.js Lifecycle & Interactie

#### setup()
Wordt één keer uitgevoerd bij start:
- Maakt een canvas met afmetingen `canvasWidth × canvasHeight` en hangt dit onder `div#reproductie`
- Stelt een witte achtergrond in en schakelt lijntjes uit met `noStroke()`
- Roept `generateVlakken()` aan om de initiële compositie te tekenen

#### regenerate()
Wordt aangeroepen wanneer de gebruiker op de "Regenerate"-knop klikt (zie `index.html`):
- Leegt het canvas met `clear()`
- Roept `generateVlakken()` opnieuw aan om een nieuwe, willekeurige compositie te genereren

## Technische Details

### Ratio-gebaseerde hoogte
`canvasHeight` wordt afgeleid uit `vlakRatio` en `canvasWidth`. De ratio-string "1:2" wordt gesplitst en het tweede deel (2) wordt vermenigvuldigd met `canvasWidth` om de hoogte te bepalen. Zo blijft de globale compositie in de gewenste verhoudingen.

### Anti-gapping bij randen
Er wordt `+1` pixel toegevoegd aan de hoogte van strepen en vlakken om minieme reken- en rasterafwijkingen te maskeren, zodat er geen zichtbare naden tussen stroken/vlakken ontstaan.

### Willekeur en contrast
- Strepen wisselen altijd tussen twee verschillende kleuren voor zichtbaar ritme
- De kansverdeling 4:1 zorgt voor overwegend strepen, met af en toe wat vlakken zonder strepen

## Gebruik

1. Open `index.html` in een webbrowser
2. Klik op "Regenerate" om een nieuwe compositie te genereren
3. De originele referentie-afbeelding en de p5-reproductie staan naast elkaar

## Inspiratie

Deze schets is een digitale reproductie in de geest van Anni Albers’ textiel- en weefpatronen: rationele rasters met ritmische variatie in kleur en stroken. Het maakt deel uit van een [bredere serie digitale reproducties](https://github.com/search?q=owner%3AJeffreyArts+p5&type=repositories) die gemaakt zijn met P5.js.