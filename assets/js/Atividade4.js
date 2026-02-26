let nomedoFuncionario = window.prompt("Digite o nome do vendedor");
let SalarioAtual = Number(window.prompt("Digite o valor total vendido"));
let percentualAlmento = Number(window.prompt("Digite o percentual da comissão"));


let valorAumento = (Number(SalarioAtual) + Number(percentualAlmento) / 100);

let SalarioAposAumento = SalarioAtual * Number(percentualAlmento);

window.document.writeln(`Nome do funcionario: ${nomedoFuncionario}<br/>`);
window.document.writeln(`Salario Atual: ${SalarioAtual}<br/>`);
window.document.writeln(`Percentual de aumento: ${percentualAumento}<br/>`);
window.document.writeln(`Valor de Aumento: ${valorAumento}<br/>`);
window.document.writeln(`Salario após aumento: ${SalarioAposAumento}<br/>`);