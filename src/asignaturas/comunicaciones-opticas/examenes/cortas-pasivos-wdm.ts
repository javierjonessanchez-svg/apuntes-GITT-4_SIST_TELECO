// Preguntas cortas de la parte de pasivos y WDM de tu Word (el profesor las pone «de este estilo»).
// Solo cuestiones, sin test. Las respuestas parten de lo que escribiste, ordenado y completado.
import type { DatosExamen } from './tipos';

export const cortasPasivosWdm: DatosExamen = {
  id: 'cortas-pasivos-wdm',
  test: [],
  desarrollo: [
    {
      tuya: true,
      p: 'Lista los tipos de dispositivos pasivos y describe uno: el aislador óptico, y los moduladores externos para láseres.',
      corta: [
        '**Aislador óptico**: deja pasar la luz en **un solo sentido** (dispositivo no recíproco). Usa la **rotación de Faraday**: un material en un **campo magnético** gira la polarización 45°, y entre dos polarizadores a 45° la luz pasa de ida pero el giro se suma a la vuelta y se bloquea. Evita que las reflexiones vuelvan al láser.',
        '**Moduladores externos** (el láser va en continuo): con **cristales líquidos**, moléculas alargadas dentro de una celda que cambian su índice (efecto electroóptico) al aplicar una tensión y así varían la intensidad.',
        '**Otros pasivos**: atenuadores, acopladores y divisores, circuladores y redes de Bragg.',
      ],
      completa: [
        'Un dibujo útil: polarizador → rotador de Faraday con imán → polarizador a 45°, con una flecha de ida (pasa) y otra de vuelta (se bloquea).',
        'Los cristales líquidos van en MHz; los moduladores con efecto Kerr o Mach-Zehnder llegan a muchos GHz.',
      ],
      puntos: [
        { t: 'Aislador: un solo sentido', k: ['un solo sentido', 'un sentido'] },
        { t: 'Rotación de Faraday y campo magnético', k: ['faraday', 'magnetic'] },
        { t: 'Moduladores externos: cristales líquidos / efecto electroóptico', k: ['cristal', 'electroopt', 'tension'] },
      ],
      t: [{ tema: 'dispositivos-pasivos', sec: 'Controlar la intensidad' }, { tema: 'laser-monomodo', sec: 'Modulación del láser' }],
    },
    {
      tuya: true,
      p: 'Formas de construir filtros espectrales para comunicaciones ópticas.',
      corta: [
        '**Red de Bragg**: el índice del núcleo varía periódicamente y refleja una sola λ; con un circulador se extrae.',
        '**Interferómetro** (Mach-Zehnder): la luz se divide en dos brazos con distinto camino y al recombinarse interfiere constructiva o destructivamente según la λ.',
        '**Fibra de dispersión** (según tus apuntes): aprovecha que la dispersión depende de la λ para separar o retardar longitudes de onda.',
      ],
      completa: [
        'Las redes de Bragg son las más usadas: baratas, selectivas y sintonizables; con apodización se quitan los lóbulos laterales.',
        'También existen filtros de capas dieléctricas (espejos dicroicos) y de difracción.',
      ],
      ojo: 'En tus apuntes pone «fibra de dispersión» como filtro. No he encontrado ese uso en la teoría general; las dos formas habituales son redes de Bragg e interferómetros. Pregúntalo si lo ves raro.',
      puntos: [
        { t: 'Redes de Bragg (con circulador)', k: ['bragg', 'circulador'] },
        { t: 'Interferómetros (Mach-Zehnder)', k: ['interferom', 'mach'] },
        { t: 'Otro: fibra de dispersión / capas dieléctricas', k: ['dispersion', 'capas', 'dicroic'] },
      ],
      t: [{ tema: 'dispositivos-pasivos', sec: 'Filtrar una longitud de onda: redes de Bragg' }],
    },
    {
      tuya: true,
      p: 'Ventajas e inconvenientes de los enlaces CWDM y DWDM, y qué lleva cada uno.',
      corta: [
        '**DWDM** (muchos canales muy juntos): láseres **monomodo** (DFB/DBR), fibra **sin agua** y de **dispersión desplazada pero no nula** (para minimizar los efectos no lineales), **amplificadores ópticos** intermedios (EDFA en la banda de 1550 nm, Raman en todas las bandas) y receptores **APD**.',
        '**Ventajas de DWDM**: muchísima capacidad y largo alcance. **Inconvenientes**: caro y complejo (láseres refrigerados, amplificación, control de temperatura, efectos no lineales como la FWM).',
        '**CWDM** (canales de 20 nm de separación): láseres **Fabry-Pérot**, fibra **normal**, **sin amplificación**; puede ser totalmente **pasivo**, y con fotodetectores **PIN**, más baratos.',
        '**Ventajas de CWDM**: barato y sencillo, tolera derivas de temperatura. **Inconvenientes**: pocos canales (hasta 18) y poco alcance.',
      ],
      completa: [
        'La clave del reparto: DWDM = capacidad y distancia a cambio de coste; CWDM = coste bajo y tramos cortos (metropolitano).',
        'La separación de 20 nm de CWDM absorbe los desplazamientos de λ del láser con la temperatura, por eso no necesita refrigeración.',
      ],
      puntos: [
        { t: 'DWDM: láseres monomodo, fibra sin agua / dispersión no nula', k: ['monomodo', 'sin agua', 'no nula', 'desplazada'] },
        { t: 'DWDM: amplificadores (EDFA 1550, Raman) y APD', k: ['edfa', 'raman', 'apd', 'amplific'] },
        { t: 'CWDM: Fabry-Pérot, fibra normal, sin amplificar, PIN', k: ['fabry', 'normal', 'pasivo', 'pin'] },
        { t: 'Ventaja/inconveniente: coste frente a capacidad', k: ['barato', 'caro', 'coste', 'capacidad'] },
      ],
      t: [{ tema: 'wdm', sec: 'DWDM y CWDM' }, { tema: 'laser-monomodo', sec: 'Por qué WDM necesita láseres tan precisos' }],
    },
    {
      tuya: true,
      p: 'Describe qué son las redes GPON, sus características y su principal uso.',
      corta: [
        '**GPON** es una red óptica **pasiva** (sin electrónica en el camino: solo divisores ópticos) punto–multipunto: una OLT en la central y muchas ONT en las casas.',
        'Velocidad del orden de **1 Gbps** por canal (según tus apuntes), con λ distintas para bajada y subida.',
        '**Uso principal**: el **último km** hasta el hogar (FTTH, fibra hasta casa).',
      ],
      completa: [
        'Estándar ITU-T G.984: ≈ 2,5 Gbps de bajada y ≈ 1,25 Gbps de subida, 1490 nm de bajada y 1310 nm de subida.',
        'Con LED no sirve (poco ancho de banda); la subida usa láseres Fabry-Pérot baratos porque el tramo es corto.',
      ],
      ojo: 'En tus apuntes dices que GPON «usa tecnología CWDM». Es una simplificación: usa dos o tres λ (bajada, subida, vídeo), como un WDM muy básico. En el examen de Jun 2026 (láseres FP en GPON) esa pregunta salió dudosa.',
      puntos: [
        { t: 'Red pasiva punto–multipunto (OLT, divisores, ONT)', k: ['pasiva', 'olt', 'ont', 'divisor'] },
        { t: 'Velocidad del orden del Gbps', k: ['gbps', 'giga'] },
        { t: 'Uso: último km / FTTH', k: ['ultimo km', 'ftth', 'hogar', 'casa'] },
      ],
      t: [{ tema: 'formulas-examen', sec: 'GPON' }],
    },
  ],
};
