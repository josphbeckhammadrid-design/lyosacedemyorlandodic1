import { describe, expect, it } from "vitest";
import { jornada, promocionTresDias } from "@/lib/masterclass-jornada";

describe("Condiciones de la jornada", () => {
  it("incluye cuatro modelos con alopecia: dos hombres y dos mujeres", () => {
    expect(jornada.modelos.hombres).toBe(2);
    expect(jornada.modelos.mujeres).toBe(2);
    expect(jornada.modelos.hombres + jornada.modelos.mujeres).toBe(4);
    expect(jornada.modelos.condicion).toBe("alopecia");
  });
  it("programa el refrigerio a las 10 de la mañana", () => {
    expect(jornada.refrigerio.hora).toBe(10);
    expect(jornada.refrigerio.minuto).toBe(0);
  });
});

describe("Promoción de los tres días", () => {
  it("mantiene el precio full de 1050 USD", () => {
    expect(promocionTresDias.precioUSD).toBe(1050);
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