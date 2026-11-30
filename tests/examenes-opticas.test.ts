// Comprueba los exámenes de Comunicaciones Ópticas: que cada dataset es válido y que cada
// enlace a la teoría apunta a un tema y a un apartado que existen de verdad.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { pei202606 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2026-06';
import { pei202601 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2026-01';
import { pei202512 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2025-12';
import { pei202506 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2025-06';
import { pei202501 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2025-01';
import { pei202412 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2024-12';
import { pei202305 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2023-05';
import { pei202206 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2022-06';
import { pei202205 } from '../src/asignaturas/comunicaciones-opticas/examenes/pei-2022-05';
import { cortasPasivosWdm } from '../src/asignaturas/comunicaciones-opticas/examenes/cortas-pasivos-wdm';
import { validarExamen, notaTest, type DatosExamen, type Ref } from '../src/asignaturas/comunicaciones-opticas/examenes/tipos';

const examenes: DatosExamen[] = [pei202606, pei202601, pei202512, pei202506, pei202501, pei202412, pei202305, pei202206, pei202205, cortasPasivosWdm];

function encabezados(tema: string): string[] | null {
  const f = `contenido/comunicaciones-opticas/temas/${tema}.mdx`;
  if (!existsSync(f)) return null;
  return readFileSync(f, 'utf8').split('\n').filter((l) => /^#{2,3} /.test(l)).map((l) => l.replace(/^#{2,3} /, '').trim());
}

function refs(d: DatosExamen): Ref[] {
  return [...d.test.flatMap((q) => q.t), ...d.desarrollo.flatMap((q) => q.t)];
}

describe('exámenes de Ópticas', () => {
  for (const d of examenes) {
    it(`${d.id}: datos válidos`, () => {
      expect(validarExamen(d)).toEqual([]);
    });
    it(`${d.id}: enlaces a la teoría existentes`, () => {
      for (const r of refs(d)) {
        const h = encabezados(r.tema);
        expect(h, `no existe el tema ${r.tema}`).not.toBeNull();
        if (r.sec) expect(h, `«${r.sec}» no es un apartado de ${r.tema}`).toContain(r.sec);
      }
    });
  }
  it('ids únicos', () => {
    expect(new Set(examenes.map((d) => d.id)).size).toBe(examenes.length);
  });
  it('nota del test sobre 10: +1 acierto, −1/3 fallo', () => {
    expect(notaTest(10, 3, 20, 4)).toBeCloseTo(4.5, 5); // (10 − 3/3) / 20 · 10
  });
});
