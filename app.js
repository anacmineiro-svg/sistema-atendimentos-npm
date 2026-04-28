const fs = require('fs');
const path = require('path');
const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const aluno = args.aluno;
const servico = args.servico;


if (!aluno || !servico) {
    console.log(' Erro: informe --aluno e --servico');
    return;
}

const pastaRegistros = path.join(__dirname, 'registros');

if (!fs.existsSync(pastaRegistros)) {
    fs.mkdirSync(pastaRegistros);
}

const arquivo = path.join(pastaRegistros, 'atendimentos.txt');
const registro = `Aluno: ${aluno} | Serviço: \n${servico}\n\n`;

fs.appendFileSync(arquivo, registro);
console.log(' Atendimento registrado com sucesso!\n');

const historico = fs.readFileSync(arquivo, 'utf-8');

console.log(' Histórico de atendimentos:\n');
console.log(historico);




// 01. Preparando o projeto Node.js 

// Para que você acha que serve esse arquivo?  Serve para guardar informações do projeto (nome, versão, dependências, scripts). 

// Qual é o nome do projeto? sistema-atendimentos-npm 

// Onde aparece a versão do projeto? Version: 1.0.0 

// O que significa ter um projeto “gerenciado pelo npm”? Significa que o npm controla dependências, scripts e organização do projeto. 

 
// 02. Instalando um módulo externo 

// O que apareceu de novo? A pasta node, o arquivo packge-lock e atualização no package 

// O que é a pasta node_modules? Onde ficam todas as bibliotecas instaladas. 

// O que é o arquivo package-lock.json? Arquivo que trava versões exatas das dependências.

// O package.json foi alterado? Sim, foi adicionada a dependência minimist. 

// Onde aparece o nome minimist?  Dentro de “dependencies” 

 

// 03. Descobrindo o que o minimist faz 


//O que apareceu dentro do objeto? Um objeto com { _: [], cliente: 'Ana', servico: 'Teclado' } 

// O que aconteceu com --cliente? Virou uma propriedade: cliente: 'Ana' 

// O que aconteceu com --servico? Virou: servico: 'Teclado' 

// Por que usamos process.argv.slice(2)? Para ignorar os dois primeiros itens (node e arquivo). 

// O que aconteceria se usássemos apenas process.argv? Viria informação desnecessária junto, atrapalhando. 

 

// 04. Testando valores com espaços 

// O serviço apareceu completo?  Sim, porque usamos aspas. 

// Por que usamos aspas? Para o terminal entender como um único valor. 

// O que aconteceria se escrevêssemos sem aspas? Ele separa Troca de teclado 

// 05. Usando os dados recebidos 

// De onde vieram os valores de cliente e servico? Do terminal. 

// Esses dados estavam escritos diretamente no código? Não. 

// Qual a vantagem de receber informações pelo terminal? Mais flexível, não precisa alterar o código, pode usar várias vezes com dados diferentes. 

 

// 06. Juntando minimist com fs e path 

// O arquivo foi criado? Sim  

// O atendimento foi salvo? Sim  

// O conteúdo veio do código ou do terminal? Do terminal. 

// Qual método foi usado para não apagar os registros anteriores? fs.appendFileSync() 

 

 

// 07. Registrando vários atendimentos 

// Os registros anteriores foram mantidos? Sim. 

// Cada atendimento ficou em uma nova linha? Sim. 

// O sistema já funciona como um pequeno histórico? Sim. 

 

// 08. Criando a pasta automaticamente 

// A pasta foi criada automaticamente? Sim. 

// Qual comando verificou se a pasta existia? fs.existsSync() 

// Qual comando criou a pasta? fs.mkdirSync() 

// Por que isso deixa o sistema mais seguro? Evita erro se a pasta não existir. 

 

// 09. Exibindo o histórico após salvar 

// O programa salvou e leu o arquivo? Sim. 

// O histórico apareceu no terminal? Sim. 

// Qual parte do código salva? fs.appendFileSync() 

// Qual parte do código lê? fs.readFileSync() 

 

 

// 10. Validando dados obrigatórios 

// O que acontece quando falta o cliente? Mostra erro e para o programa. 

// O que acontece quando falta o serviço? Mesma coisa. 

// Para que serve process.exit()? Para encerrar o programa imediatamente. 

// Por que sistemas reais precisam validar dados? Sistemas reais validam dados para garantir que as informações estejam corretas, completas e seguras. 