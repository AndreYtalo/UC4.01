Primeros passos da aula 01.

Configurações básicas:
1- Criar uma pasta que vai guardar os arquivos do projetos (Aula01)
2- Abrir pasta no terminal do vscode
3- Rodar os seguintes scripts/comandos node
   - npm init (inicializar a flag -y para aceitar todas as sugestões)
      -- npm init -y
4- instalar os pacotes do projeto, na aula01 usamos o express
    - npm install express --save
5- Editar o arquivo package.json
   - na chave "main" devemos utilizar o nome do arquivo principal da aplicação (app.js, index.js, main.js,,,)
   - na chave "type" devemos setar o valor para "module", caso não tenha a chave no arquivo package.json devemos criar a pos a chave "main"
   - na chave "scripts" adicionamos a seguinte chave 
     - "start": "node app.js" (comando para inicializar a aplicação/arquivo principal)
6- criar o arquivo principal na raiz do projeto (app.js,)