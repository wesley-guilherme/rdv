document.getElementById('data_desp').addEventListener('change', function (){
    const data = this.value;
    if(data) {
        const partesData = data.split('-'); 

        const dataCorrigida = new Date(parseInt(partesData[0]), parseInt(partesData[1]) -1, parseInt(partesData[2]));


        const dataFormatada = dataCorrigida.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

 
        const diaSemana = dataCorrigida.toLocaleDateString('pt-BR', {weekday:'long'});

        document.getElementById('dia_desp').value = diaSemana; 

    } else { 
        document.getElementById('dia_desp').value = '';  
    }
});

document.getElementById('desp_ok').addEventListener('click', function() {
    atualizarTotalDespesas();

    // 🔹 Captura e formata a data corretamente
    const dataDesp = document.getElementById('data_desp').value;
    const partesData = dataDesp.split('-');
    const dataFormatada = `${partesData[2]}/${partesData[1]}/${partesData[0]}`;

    const diaSemana = document.getElementById('dia_desp').value;

    // 🔹 Captura os valores de despesa corretamente
    let valores = Array.from(document.querySelectorAll('#valor1_desp, #valor2_desp, #valor3_desp, #valor4_desp, #valor5_desp, #valor6_desp, #valor7_desp'))
        .map(campo => parseFloat(campo.value.replace(',', '.')) || 0);

    let totalPorDia = valores.reduce((acc, val) => acc + val, 0);

    if (totalPorDia === 0) { 
        alert('Nenhuma Despesa Inserida');
        return;
    }

    const visuDespdiv = document.querySelector('.visu_desp');  

    if (!document.querySelector('.visu_desp .header')) {
        const header = document.createElement('div');
        header.classList.add('header');  
        header.style.display = 'grid';        
        header.style.gridTemplateColumns = 'repeat(11, 1fr)';  
        header.innerHTML = `  
            <div>Data</div>  
            <div>Dia</div>  
            <div>Almoço</div>  
            <div>Jantar</div>  
            <div>Taxi</div>  
            <div>Combustível</div>  
            <div>Passagem</div>  
            <div>Hotel</div>  
            <div>Outros</div>  
            <div>Observação</div>  
            <div>Total</div>`;
        visuDespdiv.appendChild(header);  
    }

    let novaLinhaDespesa = document.createElement('div');
    novaLinhaDespesa.classList.add('linha_despesa'); 
    novaLinhaDespesa.style.display = 'grid'; 
    novaLinhaDespesa.style.cursor = 'pointer';
    novaLinhaDespesa.style.gridTemplateColumns = 'repeat(11, 1fr)'; 
    novaLinhaDespesa.style.marginBottom = '10px'; 
    novaLinhaDespesa.innerHTML = ` 
        <div>${dataFormatada}</div> 
        <div>${diaSemana}</div>        
        <div>R$${valores[0].toFixed(2)}</div>
        <div>R$${valores[1].toFixed(2)}</div>
        <div>R$${valores[2].toFixed(2)}</div>
        <div>R$${valores[3].toFixed(2)}</div>
        <div>R$${valores[4].toFixed(2)}</div>
        <div>R$${valores[5].toFixed(2)}</div>
        <div>R$${valores[6].toFixed(2)}</div>
        <div>${document.getElementById('observacao_desp').value}</div>
        <div class="total_despesa_por_dia"><strong>R$${totalPorDia.toFixed(2)}</strong></div>
    `;

   document.querySelector('.visu_desp').appendChild(novaLinhaDespesa);
    atualizarTotalDespesas();

    document.getElementById('data_desp').value = "";
    document.getElementById('dia_desp').value = "";
    document.querySelectorAll('#valor1_desp, #valor2_desp, #valor3_desp, #valor4_desp, #valor5_desp, #valor6_desp, #valor7_desp')
        .forEach(campo => campo.value = "");
    document.getElementById('observacao_desp').value = "";
});

//primeira parte acima     


    document.querySelector('.visu_desp').addEventListener('click', function(event)  {
            const linhaClicada = event.target.closest('.linha_despesa');
            if (linhaClicada) {
                document.querySelectorAll('.linha_despesa').forEach(linha => linha.classList.remove('selecionada'))
                linhaClicada.classList.add('selecionada');
            }
    });

    document.getElementById('excluir_desp_dia').addEventListener('click', function() {
        const linhaSelecionada = document.querySelector('.linha_despesa.selecionada')
        if (linhaSelecionada ) {
            linhaSelecionada.remove();
            
            atualizarTotalDespesas();
        } else {
            alert("Selecione uma despesa antes de excluir!")
        }
    });     
    
    document.getElementById('corrigir_desp_dia').addEventListener('click', function() {
        const linhaSelecionada = document.querySelector('.linha_despesa.selecionada');
        if (linhaSelecionada) {
            let campos = linhaSelecionada.querySelectorAll('div');
            campos.forEach((campo,index) => {
                if(index > 1 && index < 9 ) {
                    if (!campo.querySelector('input')) {                
                    let valorAtual = campo.innerText.replace('R$', '').trim();
                    campo.innerHTML = `<input type="text" value="${valorAtual}" class="campo_editavel">`;
                    let inputCampo = campo.querySelector('.campo_editavel');
                    inputCampo.addEventListener('input', function(){
                        let valorDigitado = this.value.replace(/\D/g,'');

                        if(valorDigitado.length > 0) {
                            let valorConvertido = (parseFloat(valorDigitado) / 100).toFixed(2);
                            this.value = valorConvertido.replace('.', ',')
                        }
                    });
                    inputCampo.addEventListener('keydown', function(event) {
                        if(event.key === "Enter") {
                            event.preventDefault();
                            let proximoCampo = campos[index + 1]?.querySelector('input');
                            if(proximoCampo) {
                                proximoCampo.focus();
                            } else {
                                document.getElementById('salvar_desp_dia').focus();
                            }
                        }
                    })                    
                }
            }
            
        });
            document.getElementById('salvar_desp_dia').style.display = "block";
        } else {
            alert("Selecione uma despesa antes de corrigir!")
        }
    });

    document.getElementById('salvar_desp_dia').addEventListener('click', function() {
        const linhaSelecionada = document.querySelector('.linha_despesa.selecionada');
        
        if(linhaSelecionada) {
            let valoresNumericos = []
            let campos = linhaSelecionada.querySelectorAll('div')

            campos.forEach((campo, index) => {
                let input = campo.querySelector('input.campo_editavel');
                if (input) {
                    let valorDigitado = input.value.replace(',','.');
                    let valorNumerico = parseFloat(valorDigitado) || 0;
                    valoresNumericos.push(valorNumerico);
                    campo.innerText = valorNumerico.toLocaleString('pt-br', {minimumFractionDigits: 2, maximumFractionDigits: 2});
                }
            });
            let totalPorDia = valoresNumericos.reduce((acc, val ) => acc + val, 0);
            let totalDespesaPorDiaDiv = linhaSelecionada.querySelector('.total_despesa_por_dia');
            if (totalDespesaPorDiaDiv) {
                totalDespesaPorDiaDiv.innerHTML = `<strong>R$${totalPorDia.toFixed(2)}</strong>`;
            }

            let inputTotalDia = linhaSelecionada.querySelector('.total_despesa_dia');
            if (inputTotalDia) {
                inputTotalDia.value = totalPorDia.toFixed(2);
            }

            atualizarTotalDespesas();
         } else {
            alert("Selecione uma despesa antes de salvar")
        }
    });

 
    const camposValores = Array.from(document.querySelectorAll('#valor1_desp, #valor2_desp, #valor3_desp, #valor4_desp, #valor5_desp, #valor6_desp, #valor7_desp'))      
    
 
    //segunda parte acima


    const todosCampos =[
        document.getElementById('data_desp'), 
        document.getElementById('dia_desp'),
        ...document.querySelectorAll('#valor1_desp, #valor2_desp, #valor3_desp, #valor4_desp, #valor5_desp, #valor6_desp, #valor7_desp'),
        document.getElementById('observacao_desp'),
        document.getElementById('desp_ok')
    ];

    todosCampos.forEach((campo, index) => {
 
        campo.addEventListener('input', function(){
 
         if (camposValores.includes(campo)) {
 
             let valorDigitado = this.value.replace(/\D/g, '');
 
             if(valorDigitado.length > 0) {
                let valorNumerico = Number(valorDigitado) /100
                 let valorConvertido = valorNumerico.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            
                 this.value = valorConvertido;
             } else {
                this.value = "0,00";
             }
            }
        });
        

    
 
        campo.addEventListener('keypress', function(event) {
            if(event.key == "Enter") {

                event.preventDefault();
 
                if (campo.id == 'data_desp' && this.value.length < 10) {
                    return;
                }
 
                let proximoCampo = todosCampos[index + 1];
 
                if (proximoCampo && proximoCampo.classList.contains('total_despesa_dia')) {
                    proximoCampo = todosCampos[index + 2] || null;
                }
 
                 if (proximoCampo && proximoCampo.id == 'desp_ok') {
                    proximoCampo.click();
                 } else if (proximoCampo) {
                    proximoCampo.focus();
                 }                
            }
        });
    });
 
 
    //terceira parte acima  


function atualizarTotalDespesaDia(event) {
    let linhaDespesa = event.target.closest('.linha_despesa');
    let totalDia = 0;

    linhaDespesa.querySelectorAll('input[type="text"]').forEach(item => {
        let valor = parseFloat(item.value.replace(',', '.')) || 0;          
        if (!isNaN(valor)) {
            totalDia += valor;
        }
    });

    let inputTotalDia = linhaDespesa.querySelector('.total_despesa_dia');
    if (inputTotalDia) {
        inputTotalDia.value = totalDia.toFixed(2);
    }

    atualizarTotalDespesas();
}

function atualizarTotalDespesas() {
    let total = 0;

    document.querySelectorAll('.linha_despesa').forEach(linha => {
        let valorTotalDia = linha.querySelector('.total_despesa_por_dia strong');
        if (valorTotalDia) {
            let valorDespesa = parseFloat(valorTotalDia.innerText.replace('R$', '').replace     (',', '.') || 0);
            if (!isNaN(valorDespesa)) {
                total += valorDespesa;
            }
        }
    });

    document.getElementById('total_despesa').value = total.toFixed(2);
    
}
        
    document.querySelectorAll('.total_despesa_dia').forEach(item => {
        if(item.closest('.linha_despesa')) {
            item.value = totalPorDia.toFixed(2);
        }
    });

function atualizarValorTroco() {
    let adiantamentoField = document.getElementById('info_adiantamento');
    let totalDespesasField = document.getElementById('total_despesa');
    let checkboxVale = document.querySelector('input[name="vale"]');
    let campoVale = document.getElementById('valor_vale');

    let adiantamento = parseFloat(adiantamentoField.value.replace(',', '.')) || 0;
    let totalDespesas = parseFloat(totalDespesasField.value.replace(',', '.')) || 0;

    if (isNaN(adiantamento)) adiantamento = 0;
    if (isNaN(totalDespesas)) totalDespesas = 0;

    atualizarTotalDespesas();

    let valorTroco = adiantamento - totalDespesas;
    let valorReembolso = valorTroco < 0 ? Math.abs(valorTroco) : 0;

    // 🔹 Corrigido: `valor_troco` agora mostra corretamente a diferença, podendo ser negativo
    document.getElementById('valor_troco').value = (valorTroco > 0 ? valorTroco : 0).toFixed(2);
    document.getElementById('valor_reembolso').value = valorReembolso.toFixed(2);

    // 🔹 Correta ativação e desativação do checkbox `vale`
    checkboxVale.disabled = valorTroco <= 0;
    campoVale.disabled = valorTroco <= 0;

    if (checkboxVale.checked && valorTroco > 0) {
        campoVale.value = valorTroco.toFixed(2);
        document.getElementById('valor_troco').value = "0.00";
    } else {
        campoVale.value = "";
    }
}

// 🔹 Atualizando `valor_troco` sempre que `info_adiantamento` ou `total_despesa` mudar
document.getElementById('info_adiantamento').addEventListener('input', atualizarValorTroco);
document.getElementById('total_despesa').addEventListener('input', atualizarValorTroco);
document.querySelector('input[name="vale"]').addEventListener('change', atualizarValorTroco);

const campos = [
    document.getElementById('info_adiantamento'),
    document.querySelector('input[name="vale"]'),
    document.getElementById('valor_vale'),
    document.getElementById('valor_reembolso'),
    document.getElementById('total_despesa'),
    document.getElementById('valor_troco')
];

campos.forEach((campo, index) => {
    campo.addEventListener('keypress', function(event) {
        if (event.key === "Enter") {
            event.preventDefault();

            if (campo.type === "checkbox") {
                campo.checked = !campo.checked;
            }

            let proximoCampo = campos[index + 1];
            if (proximoCampo) {
                proximoCampo.focus();
            }
        }
    });
});

// Substitua este conteúdo no seu script.js

// ... mantém todo o código anterior até o botão 'salvar' ...

document.getElementById('salvar').addEventListener('click', function() {
    let desejaimprimir = confirm("Deseja gerar um relatório e imprimir as despesas?");
    if (desejaimprimir) {
        let despesas = [];

        document.querySelectorAll('.linha_despesa').forEach(linha => {
            let campos = linha.querySelectorAll('div');
            let despesa = {
                data: campos[0].innerText,
                dia: campos[1].innerText,
                almoco: campos[2].innerText.replace('R$', '').replace(',', '.').trim(),
                jantar: campos[3].innerText.replace('R$', '').replace(',', '.').trim(),
                taxi: campos[4].innerText.replace('R$', '').replace(',', '.').trim(),
                combustivel: campos[5].innerText.replace('R$', '').replace(',', '.').trim(),
                passagem: campos[6].innerText.replace('R$', '').replace(',', '.').trim(),
                hotel: campos[7].innerText.replace('R$', '').replace(',', '.').trim(),
                outros: campos[8].innerText.replace('R$', '').replace(',', '.').trim(),
                observacao: campos[9].innerText.trim(),
                total: campos[10].innerText.replace('R$', '').replace(',', '.').trim()
            };
            despesas.push(despesa);
        });

        localStorage.setItem("codigo_colaborador", document.getElementById('codigo_colaborador').value);
        localStorage.setItem("nome_colaborador", document.getElementById('nome_colaborador').value);
        localStorage.setItem("setor_colaborador", document.getElementById('setor_colaborador').value);
        localStorage.setItem("objetivo_viagem", document.getElementById('objetivo_viagem').value);
        localStorage.setItem("cidades", document.getElementById('cidades').value);
        localStorage.setItem("dt_ini_via", document.getElementById('dt_ini_via').value);
        localStorage.setItem("dt_fin_via", document.getElementById('dt_fin_via').value);
        localStorage.setItem("despesas", JSON.stringify(despesas));
        localStorage.setItem("total_despesa", document.getElementById('total_despesa').value);
        localStorage.setItem("valor_reembolso", document.getElementById('valor_reembolso').value);
        localStorage.setItem("info_adiantamento", document.getElementById('info_adiantamento').value);
        localStorage.setItem("valor_vale", document.getElementById('valor_vale').value);
        localStorage.setItem("valor_troco", document.getElementById('valor_troco').value);

        window.open("relatorio.html", "_blank");
    }
});
