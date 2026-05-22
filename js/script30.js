// 30. Simulador de Contexto (O problema do 'this')

// Em Arrows, o 'this' é definido pelo escopo onde a função foi criada (Lexical This).

class ContadorTempo {

    constructor() {

        this.segundos = 0;

    }

    iniciar() {

        // Se usássemos 'function()', o 'this' seria o objeto global ou undefined.

        // A Arrow Function "prende" o 'this' à nossa classe ContadorTempo.

        this.timer = setInterval(() => {

            this.segundos++;

            console.log(`30. Tempo decorrido: ${this.segundos}s`);

            if(this.segundos >= 3) clearInterval(this.timer); // Para após 3s para não poluir o console

        }, 1000);

    }

}

const meuRelogio = new ContadorTempo();

meuRelogio.iniciar();