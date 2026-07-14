const express = require('express')
const date = require(__dirname + '/date.js')
//const bodyParser = Não é necessário usar o body-parser, pois o Express já possui esse recurso integrado.
const app = express()
const port = 3000

app.set('view engine', 'ejs')

app.use(express.urlencoded({extended: true})) //usar esse metodo por ser interno e mais atual,forma nativa e substitiu o body-parser
app.use(express.static('public'))

const items = [] // Array que armazena os itens da lista.
//Foi declarado fora das rotas para que possa ser acessado por todas elas.
const workItems = []// array para armazenar os itens do post da area trabalho

app.get('/', (req, res) =>{

    const day = date.getDate()// chama a function de forma ativa
  // A data saiu daqui

    res.render('list', {
        listTitle: day,
        newListItems: items //newListItems é o nome enviado para a pasta view
        //items é a variavel de aplicacao
    })
})

app.post('/', function(req, res){
    const item = req.body.newItem //variavel criada para receber o valor digitado no formulário através do req.body.
    
    if(req.body.list === 'Trabalho'){
        workItems.push(item)
        res.redirect('/Trabalho')
    }else{
        items.push(item)// adiciona no array items o que  foi digitado no input
        res.redirect('/') //mandar de volta para o front-end o que foi recebido do input ou
        //Redireciona o usuário para a rota principal para atualizar a lista.
    }
})

app.post('/delete', (req, res)=>{
    const index = req.body.index
    items.splice(index, 1)
    res.redirect('/')
})

app.post('/edit', (req,res)=>{
    const index = req.body.editIndex

    res.render('edit', {
        item: items[index],
        index: index
    })
})

app.post('/save-edit', (req, res)=>{
    console.log(req.body)
    const index = req.body.index
    const newItem = req.body.newItem

    items[index] = newItem

    res.redirect('/')
})

app.get('/Trabalho', (req, res)=>{
    res.render('list', {
        listTitle: 'Trabalho',
        newListItems: workItems
    })
})

app.post('/Trabalho', function(req, res){
    const item = req.body.newItem

    workItems.push(item)

    res.redirect('/Trabalho')
})

app.get('/sobre', (req,res)=>{
    res.render('about')
})

app.listen(port,()=>{
    console.log(`Server rodando na porta ${port}`)
} )