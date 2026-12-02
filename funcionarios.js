class Funcionario {
    constructor(nome, idade, sexo, cpf, endereco, telefone, email, cargo, salario) {
        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
        this.cpf = cpf;
        this.endereco = endereco;
        this.telefone = telefone;
        this.email = email;
        this.cargo = cargo;

        let _salario = salario;
        const _salarioInicial = salario;

        this.getSalario = function() {
            return _salario;
        }

        this.setSalario = function(valor) {
            if (typeof valor === 'number') {
                _salario = valor;
            }
        }

        this.aumento = function() {
            const novoSalario = _salario * 1.10;
            _salario = novoSalario;
        }

        this.getSalarioInicial = function() {
            return _salarioInicial;
        }

        this.recebeuAumento = function() {
            return _salario > _salarioInicial;
        }
    }
}

class Arquiteto extends Funcionario {
    constructor(nome, idade, sexo, cpf, endereco, telefone, email) {
        super(nome, idade, sexo, cpf, endereco, telefone, email, 'Arquiteto', 8000);
    }
}

class Engenheiro extends Funcionario {
    constructor(nome, idade, sexo, cpf, endereco, telefone, email) {
        super(nome, idade, sexo, cpf, endereco, telefone, email, 'Engenheiro', 9000);

        this.aumento = function() {
            const novoSalario = this.getSalario() * 1.07;
            this.setSalario(novoSalario);
        }
    }
}


// function Estagiario(nome, idade, sexo, cpf, endereco, telefone, email) {
//     Funcionario.call(this, nome, idade, sexo, cpf, endereco, telefone, email, 'Estagiário', 2000);
//
//     this.aumento = function() {
//         let salarioAtual = this.getSalario();
//         let novoSalario = salarioAtual * 1.05;
//         this.setSalario(novoSalario);
//     }
// }

const funcionario1 = new Arquiteto('João', 30, 'Masculino', '123.456.789-00', 'Rua A, 123', '(11) 98765-4321', 'joao@email.com');
const funcionario2 = new Arquiteto('Ana', 30, 'Feminino', '123.456.789-01', 'Rua A, 123', '(11) 98765-4321', 'ana@email.com');
const funcionario3 = new Engenheiro('Maria', 28, 'Feminino', '987.654.321-00', 'Rua B, 456', '(11) 91234-5678', 'maria@email.com');
//const funcionario4 = new Estagiario('Pedro', 22, 'Masculino', '456.789.123-00', 'Rua C, 789', '(11) 92345-6789', 'pedro@email.com');

const funcionarios = [funcionario1, funcionario2, funcionario3];

funcionario1.aumento();
funcionario3.aumento();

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

listarFuncionarios(funcionarios);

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

listarResumoFuncionarios(funcionarios);

console.log(funcionario1 instanceof Funcionario);
console.log(funcionario2 instanceof Funcionario);
console.log(funcionario3 instanceof Funcionario);

console.log(funcionario1 instanceof Arquiteto);
console.log(funcionario2 instanceof Arquiteto);
console.log(funcionario3 instanceof Engenheiro);