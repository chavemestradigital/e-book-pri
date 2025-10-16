 // JavaScript para o Contador Regressivo (Gatilho de Urgência)
        function iniciarContador() {
            // Defina o tempo de expiração da oferta (Exemplo: 12 horas a partir de agora para aumentar a urgência)
            const tempoDeExpiracao = new Date().getTime() + (60 * 60 * 1000); // 12 horas em milissegundos
            const elementoContador = document.getElementById('contador');

            const x = setInterval(function () {
                const agora = new Date().getTime();
                const diferenca = tempoDeExpiracao - agora;

                // Cálculos de tempo para horas, minutos e segundos
                const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
                const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

                // Formatação para exibir sempre 2 dígitos
                const formatoHoras = horas.toString().padStart(2, '0');
                const formatoMinutos = minutos.toString().padStart(2, '0');
                const formatoSegundos = segundos.toString().padStart(2, '0');

                // Exibe o resultado
                elementoContador.innerHTML = formatoHoras + "h " + formatoMinutos + "m " + formatoSegundos + "s";

                // Quando o contador terminar
                if (diferenca < 0) {
                    clearInterval(x);
                    elementoContador.innerHTML = "OFERTA ENCERRADA! Preço volta ao normal.";
                    // Aumenta o destaque visual se a oferta acabar
                    elementoContador.style.backgroundColor = '#FF4500'; // Vermelho de alerta
                }
            }, 1000);
        }

        document.addEventListener('DOMContentLoaded', iniciarContador);