import Cl_juego from "./Cl_juego.js";

export default class Cl_equipo {
  private contJuegos: number;
  private contGanados: number;

  constructor() {
    this.contJuegos = 0;
    this.contGanados = 0;
  }

  procesarJuego(j: Cl_juego): void {
    this.contJuegos++;
    if (j.resultado === 1) {
      this.contGanados++;
    }
  }

  porcentajeGanados(): number {
    if (this.contJuegos === 0) return 0;
    return (this.contGanados / this.contJuegos) * 100;
  }
}
