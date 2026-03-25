const Sequelize = require('sequelize');
const sequelize = new Sequelize('test', 'root', '', {
    host: "localhost",
    dialect: 'mysql'
})

sequelize.authenticate().then(function(){
    console.log("Conexão feita com sucesso!")
}).catch(function(erro){
    console.error("Erro ao conectar: ", erro)
})

//Model de Postagem

const Postagem = sequelize.define('postagens', {
    titulo: {
        type: Sequelize.STRING
    },
    conteudo: {
        type: Sequelize.TEXT
    }
})

/*Postagem.create({
    titulo: "Por que aprender NodeJS?",
    conteudo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor."
})*/

const usuario = sequelize.define('usuarios', {
    nome: {
        type: Sequelize.STRING
    },
    sobrenome: {
        type: Sequelize.STRING
    },
    idade: {
        type: Sequelize.INTEGER
    },
    email: {
        type: Sequelize.STRING
    }
})

usuario.create({
    nome: "Marieli",
    sobrenome: "Buri",
    idade: 19,
    email: "marieli@email.com"

})

//usuario.sync({force: true})

