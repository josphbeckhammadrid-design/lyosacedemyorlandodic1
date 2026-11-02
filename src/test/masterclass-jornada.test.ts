import { describe, expect, it } from "vitest";
import { jornada } from "@/lib/masterclass-jornada";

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