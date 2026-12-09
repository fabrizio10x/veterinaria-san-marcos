import { describe, expect, it } from "vitest";
import { isUnavailableSunday, isValidName, isValidPhone } from "@/lib/booking-utils";

describe("validación local de citas", () => {
  it("requiere un nombre de al menos tres caracteres", () => {
    expect(isValidName("Ana")).toBe(true);
    expect(isValidName("Al")).toBe(false);
  });

  it("acepta únicamente celulares con al menos nueve dígitos", () => {
    expect(isValidPhone("987654321")).toBe(true);
    expect(isValidPhone("98765432")).toBe(false);
    expect(isValidPhone("98765a321")).toBe(false);
  });

  it("reserva los domingos para urgencias dentales", () => {
    const sunday = new Date(2026, 10, 29);
    expect(isUnavailableSunday(sunday, "Ortodoncia")).toBe(true);
    expect(isUnavailableSunday(sunday, "Urgencia dental")).toBe(false);
  });
});