// Construtor pai - funcionario
function Funcionario(nome, idade, sexo, cpf, endereco, telefone, email, cargo, salario) {
    this.nome = nome;
    this.idade = idade;
    this.sexo = sexo;
    this.cpf = cpf;
    this.endereco = endereco;
    this.telefone = telefone;
    this.email = email;
    this.cargo = cargo;

     // Encapsulamento
    let _salario = salario;
    const _salarioInicial = salario;

    // Getter
    this.getSalario = function() {
        return _salario;
    }

    // Setter
    this.setSalario = function(valor) {
        if (typeof valor === 'number' && valor > 0) {
            _salario = valor;
        }
    }

    this.dizCargo = function() {
        return `O funcionário ${this.nome} ocupa o cargo de ${this.cargo}.`;
    }

    // Método padrão de aumento
    this.aumento = function() {
        let salarioAtual = this.getSalario();
        let novoSalario = salarioAtual * 1.10;
        this.setSalario(novoSalario);
    }

    // Getter do salário inicial
    this.getSalarioInicial = function() {
        return _salarioInicial;
    }

    // Verifica se o funcionário recebeu aumento
    this.recebeuAumento = function() {
        return _salario > _salarioInicial;
    }
}

// Herança - Arquiteto
function Arquiteto(nome, idade, sexo, cpf, endereco, telefone, email) {
    Funcionario.call(this, nome, idade, sexo, cpf, endereco, telefone, email, 'Arquiteto', 8000);

    // Polimorfismo - aumento de 10%
    this.aumento = function() {
        let salarioAtual = this.getSalario();
        let novoSalario = salarioAtual * 1.10;
        this.setSalario(novoSalario);
    }
}

// Herança - Engenheiro
function Engenheiro(nome, idade, sexo, cpf, endereco, telefone, email) {
    Funcionario.call(this, nome, idade, sexo, cpf, endereco, telefone, email, 'Engenheiro', 9000);

    // Polimorfismo - aumento de 7%
    this.aumento = function() {
        let salarioAtual = this.getSalario();
        let novoSalario = salarioAtual * 1.07;
        this.setSalario(novoSalario);
    }
}

// Herança - Estagiário
function Estagiario(nome, idade, sexo, cpf, endereco, telefone, email) {
    Funcionario.call(this, nome, idade, sexo, cpf, endereco, telefone, email, 'Estagiário', 2000);

    // Polimorfismo - aumento de 5%
    this.aumento = function() {
        let salarioAtual = this.getSalario();
        let novoSalario = salarioAtual * 1.05;
        this.setSalario(novoSalario);
    }
}

// Instanciação dos objetos
const funcionario1 = new Arquiteto('João', 30, 'Masculino', '123.456.789-00', 'Rua A, 123', '(11) 98765-4321', 'joao@email.com');
const funcionario2 = new Arquiteto('Ana', 30, 'Feminino', '123.456.789-01', 'Rua A, 123', '(11) 98765-4321', 'ana@email.com');
const funcionario3 = new Engenheiro('Maria', 28, 'Feminino', '987.654.321-00', 'Rua B, 456', '(11) 91234-5678', 'maria@email.com');
const funcionario4 = new Estagiario('Pedro', 22, 'Masculino', '456.789.123-00', 'Rua C, 789', '(11) 92345-6789', 'pedro@email.com');

//Array de funcionários
const funcionarios = [funcionario1, funcionario2, funcionario3, funcionario4];

//Funções de listagem'
// Listagem de todos os funcionários
function listarFuncionarios(lista) {
    lista.forEach(function(funcionario) {
        console.log({
            Nome: funcionario.nome,
            Idade: funcionario.idade,
            Sexo: funcionario.sexo,
            CPF: funcionario.cpf,
            Endereco: funcionario.endereco,
            Telefone: funcionario.telefone,
            Email: funcionario.email,
            Cargo: funcionario.cargo,
            SalarioInicial: funcionario.getSalarioInicial(),
            SalarioAtual: funcionario.getSalario(),
            RecebeuAumento: funcionario.recebeuAumento() ? 'Sim' : 'Não'
        });
    });
}

// Listagem resumida em tabela
function listarResumoFuncionarios(lista) {
    const dados = lista.map(function(funcionario) {
        return {
            Nome: funcionario.nome,
            Cargo: funcionario.cargo,
            SalarioInicial: funcionario.getSalarioInicial(),
            SalarioAtual: funcionario.getSalario(),
            RecebeuAumento: funcionario.recebeuAumento() ? 'Sim' : 'Não'
        };
    });

    console.table(dados);
}

// // Filtragem dos funcionários por cargo
// function listarPorCargo(lista, cargo) {
//     const filtrados = lista.filter(function(funcionario) {
//         return funcionario.cargo === cargo;
//     });

//     listarResumoFuncionarios(filtrados);
// }

// Aplicação dos salários aumentados
funcionario1.aumento();
funcionario3.aumento();

// Funcionários que não receberam aumento
// funcionario2
// funcionario4

// Exibir resultados
// Dados completos dos funcionários
console.log('\nLISTA COMPLETA DE FUNCIONÁRIOS');
listarFuncionarios(funcionarios);

// Resumo salarial
console.log('\nRESUMO SALARIAL');
listarResumoFuncionarios(funcionarios);

// // Lista de arquitetos
// console.log('\nLISTA DE ARQUITETOS');
// listarPorCargo(funcionarios, 'Arquiteto');