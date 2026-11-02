import { describe, expect, it } from "vitest";
import { jornada, promocionTresDias } from "@/lib/masterclass-jornada";

describe("Condiciones de la jornada", () => {
  it("incluye seis modelos de práctica", () => {
    expect(jornada.modelos.cantidad).toBe(6);
  });
  it("programa el refrigerio a las 10 de la mañana", () => {
    expect(jornada.refrigerio.hora).toBe(10);
    expect(jornada.refrigerio.minuto).toBe(0);
  });
});

describe("Promoción de los tres días", () => {
  it("establece el precio full en 1294 USD", () => {
    expect(promocionTresDias.precioUSD).toBe(1294);
  });
  it("establece la primera preventa en 1050 USD", () => {
    expect(promocionTresDias.preventa.numero).toBe(1);
    expect(promocionTresDias.preventa.precioUSD).toBe(1050);
  });
  it("establece el límite de preventa el 17 de noviembre", () => {
    expect(promocionTresDias.preventa.limite).toEqual({ dia: 17, mes: 11 });
  });
  it("permite separar el cupo con 100 USD", () => {
    expect(promocionTresDias.reservaUSD).toBe(100);
  });
  it("incluye las tres reposiciones del kit de regalo del catálogo", () => {
    expect(promocionTresDias.regalo.productos).toEqual([
      "1 reposición lipídica", "1 reposición proteica", "1 reposición aminoácidos",
    ]);
  });
  it("aplica el 10% a aparatología, no al precio del curso", () => {
    expect(promocionTresDias.descuento).toEqual({ porcentaje: 10, categoria: "aparatología" });
  });
});