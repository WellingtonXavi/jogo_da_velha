sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("jogovelha.controller.Main", {

        onInit() {

            this.vez = 'X';

            //matriz de possibilidades de vitoria
            this.vitoras_possiveis = [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
                [1, 5, 9],
                [3, 5, 7],
                [1, 4, 7],
                [2, 5, 8],
                [3, 6, 9]

            ];
        },



        onClickCasa: function (oEvent) {
            //obter referenca do objeto que foi clicado
            let casa = oEvent.getSource();

            //obter imagem atual
            let imagem = casa.getSrc();

            //verificar se imagem é branco
            if (imagem == "../img/branco.png") {


                casa.setSrc("../img/" + this.vez + ".png");




                if (this.temVencedor() == true) {

                    //if (this.vez == 'O' ) { this.vez = 'Stella';} else{ this.vez = 'Tio e Stella';}


                   MessageBox.success(this.vez + " GANHOU!");
                   return;
                }




                if (this.vez == 'X') {
                    this.vez = 'O';
                    //chamar função de jogada computador
                    this.jogadaComputador();
                }
                else {
                    this.vez = 'X';
                }






            }

        },






        temVencedor: function () {
            if (this.casasIguais(1, 2, 3) || this.casasIguais(4, 5, 6) || this.casasIguais(7, 8, 9) ||
                this.casasIguais(1, 4, 7) || this.casasIguais(2, 5, 8) || this.casasIguais(3, 6, 9) ||
                this.casasIguais(1, 5, 9) || this.casasIguais(3, 5, 7)) {
                return true;
            }

        },

        casasIguais: function (a, b, c) {
            let casaA = this.byId("casa" + a);
            let casaB = this.byId("casa" + b);
            let casaC = this.byId("casa" + c);

            let imgA = casaA.getSrc();
            let imgB = casaB.getSrc();
            let imgC = casaC.getSrc();

            if ((imgA == imgB) && (imgB == imgC) && (imgA !== "../img/branco.png")) {
                return true;

            }

        },

        jogadaComputador: function () {

            let listaPontosX = [];
            let listaPontoO = [];

            //lista de jogadas possiveis

            let jogadaInicial = [];
            let jogadaVitoria = [];
            let jogadaRisco = [];
            let tenattiva_vitoria = [];

            //calculo da pontuação de cada possibilidade de vitoria

            this.vitoras_possiveis.forEach
                (

                    (combinacao) => {
                        //zera pontos iniciais
                        let pontosX = 0;
                        let pontosO = 0;


                        combinacao.forEach(

                            (posicao) => {

                                let casa = this.byId("casa" + posicao);
                                let img = casa.getSrc();

                                if (img == '../img/X.png') pontosX++;
                                if (img == '../img/O.png') pontosO++;

                            }




                        )

                        listaPontosX.push(pontosX);
                        listaPontoO.push(pontosO);
                    }

                );


            //jogar com base na maior pontuação
            listaPontoO.forEach((posicao, index) => {


                switch (posicao) {
                    case 0:
                        if (listaPontosX[index] == 2) {
                            jogadaRisco.push(this.vitoras_possiveis[index]);

                        } else if (listaPontosX[index] == 1) {
                            jogadaInicial.push(this.vitoras_possiveis[index]);

                        }

                        break;
                    case 1:

                        if (listaPontosX[index] == 1) {
                            jogadaInicial.push(this.vitoras_possiveis[index]);
                        } else if (listaPontosX[index] == 0) {

                            tenattiva_vitoria.push(this.vitoras_possiveis[index]);

                        }

                        break;

                    case 2:
                        if (listaPontosX[index] == 0) {
                            jogadaVitoria.push(this.vitoras_possiveis[index]);

                        }


                }

            });

            //jogar na combinação de maoir prioridade

            if (jogadaVitoria.length > 0) {
                //jogar nas combinações de vitória

                this.jogadaIA(jogadaVitoria);


            } else if (jogadaRisco.length > 0) {
                //jogar onde posso perder
                this.jogadaIA(jogadaRisco);
            } else if (tenattiva_vitoria.length > 0) {
                this.jogadaIA(tenattiva_vitoria);

            } else if (jogadaInicial.length > 0) {
                this.jogadaIA(jogadaInicial);

            }

        },

        jogadaIA: function (dados) {

            //separar numeros das casas que posso jogar
            let numeros = [];

            dados.forEach((combinacao) => {

                //verificar cada casa individual

                combinacao.forEach((num) => {

                    let casa = this.byId("casa" + num);
                    let img = casa.getSrc();

                    if (img == '../img/branco.png') {
                        numeros.push(num);
                    }

                })




            })


            //jogada aleatória dos valores possiveis

            this.jogadaAleatoriaIA(numeros);


        },

        jogadaAleatoriaIA: function (numeros) {

            let numeroAleatorio = Math.random() * numeros.length;
            let numeroInteiro = Math.floor(numeroAleatorio);

            let jogada = numeros[numeroInteiro];

            let casa = this.byId("casa" + jogada);

            casa.setSrc("../img/O.png");


            if (this.temVencedor() == true) {

                //if (this.vez == 'O' ) { this.vez = 'Stella';} else{ this.vez = 'Tio e Stella';}


                 MessageBox.success(this.vez + " GANHOU!");
            } else {
                this.vez = 'X';
            }





        }

    });
});