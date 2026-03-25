const db = require('./db')

const Post = db.sequelize.define('postagens', {
    titulo: {
        type: db.Sequelize.STRING
    },
    conteudo: {
        type: db.Sequelize.TEXT
    }
});

// Lembre-se de remover o comentário se for a primeira vez criando a tabela
//Post.sync({alter: true})

module.exports = Post; // Aqui termina o arquivo