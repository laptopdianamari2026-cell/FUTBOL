export default class Cl_equipo {
    constructor() {
        this.contJuegos = 0;
        this.contGanados = 0;
    }
    procesarJuego(j) {
        this.contJuegos++;
        if (j.resultado === 1) {
            this.contGanados++;
        }
    }
    porcentajeGanados() {
        if (this.contJuegos === 0)
            return 0;
        return (this.contGanados / this.contJuegos) * 100;
    }
}
