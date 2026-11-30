// Datos de un examen de Ópticas: preguntas tipo test con una razón por opción y
// cuestiones de desarrollo con una respuesta corta (estilo de los apuntes) y otra completa.
// Los enunciados están reescritos con palabras propias: no se copia el documento del profesor.
// ExamenInteractivo.astro valida estos datos al compilar (validarExamen) y los pinta.

/** Enlace a un apartado de la teoría: tema (nombre del archivo) y, si se quiere, el título del «## apartado». */
export type Ref = { tema: string; sec?: string };

/**
 * De dónde sale la respuesta correcta:
 * - marcada: la marcaste tú en tu Word (con «SI»).
 * - deducida: la he resuelto yo con la teoría o con la cuenta.
 * - dudosa: el enunciado o las opciones no cuadran del todo; la «clave» es la más probable.
 */
export type Clave = 'marcada' | 'deducida' | 'dudosa';

export type PreguntaTest = {
  /** Enunciado (admite $…$, **negrita** y *cursiva*). */
  p: string;
  /** Opciones, en el orden del examen. */
  o: string[];
  /** Índice de la correcta. */
  c: number;
  /** Razón de cada opción (una por opción): por qué es cierta o por qué falla. */
  r: string[];
  /** La teoría que hay detrás, en pocas líneas. */
  e: string;
  /** Apartados de la teoría donde repasarlo. */
  t: Ref[];
  clave: Clave;
  /** Aviso sobre el enunciado, la clave o una trampa. */
  ojo?: string;
};

/** Una idea que debe aparecer en la respuesta; «k» son raíces para detectarla en lo que escribes. */
export type Punto = { t: string; k: string[] };

export type Cuestion = {
  p: string;
  /** Punto de partida de la respuesta, en el estilo de tus apuntes (breve, con tus palabras). */
  corta: string[];
  /** Lo que añade una respuesta de nota máxima. */
  completa: string[];
  puntos: Punto[];
  t: Ref[];
  ojo?: string;
  /** Si la corta parte de lo que escribiste en tu Word. */
  tuya?: boolean;
};

export type DatosExamen = {
  /** Identificador estable (clave del almacén del navegador). */
  id: string;
  test: PreguntaTest[];
  desarrollo: Cuestion[];
};

const LETRAS = 'ABCD';
export const letra = (i: number) => LETRAS[i] ?? '?';

/** Sin tildes, en minúsculas: para buscar raíces en lo que escribe el estudiante. */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Qué puntos de una cuestión aparecen en un texto (por raíces). */
export function puntosCubiertos(texto: string, puntos: Punto[]): boolean[] {
  const t = normalizar(texto);
  return puntos.map((p) => p.k.some((k) => t.includes(normalizar(k))));
}

/** Nota sobre 10 de un test: +1 acierto, −1/3 fallo (con 4 opciones), en blanco 0, sin bajar de 0. */
export function notaTest(aciertos: number, fallos: number, total: number, opciones = 4): number {
  if (!total) return 0;
  const pts = aciertos - fallos / (opciones - 1);
  return Math.max(0, Math.round((pts / total) * 100) / 10);
}

/** Ancla de un «## título» como la genera Astro (minúsculas, sin signos, espacios a guiones, tildes conservadas). */
export function ancla(titulo: string): string {
  return titulo
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

/** Errores de un examen (vacío si todo cuadra). */
export function validarExamen(d: DatosExamen): string[] {
  const e: string[] = [];
  d.test.forEach((q, i) => {
    const n = `${d.id} test ${i + 1}`;
    if (q.o.length < 2 || q.o.length > 4) e.push(`${n}: debe tener entre 2 y 4 opciones`);
    if (!Number.isInteger(q.c) || q.c < 0 || q.c >= q.o.length) e.push(`${n}: «c» se sale de las opciones`);
    if (q.r.length !== q.o.length) e.push(`${n}: hay ${q.o.length} opciones y ${q.r.length} razones`);
    if (!q.e.trim()) e.push(`${n}: falta la teoría («e»)`);
    if (!q.t.length) e.push(`${n}: falta el enlace a la teoría («t»)`);
  });
  d.desarrollo.forEach((c, i) => {
    const n = `${d.id} cuestión ${i + 1}`;
    if (!c.corta.length) e.push(`${n}: falta la respuesta corta`);
    if (!c.completa.length) e.push(`${n}: falta la respuesta completa`);
    if (!c.puntos.length) e.push(`${n}: faltan puntos clave`);
    if (!c.t.length) e.push(`${n}: falta el enlace a la teoría`);
    for (const p of c.puntos) if (!p.k.length) e.push(`${n}: el punto «${p.t}» no tiene raíces para detectarlo`);
  });
  return e;
}
