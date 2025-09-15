# Teste Info Tech

## Problema:

Desenvolver um sistema simples de Cadastro de Produtos com operações de CRUD (criar, listar, editar e excluir), composto por backend e frontend, sendo obrigatório ter uma interface visual.

## Requisitos do sistema:

> - Entidade Produto deve ter os seguintes campos:
>   - Código (identificador - implemente como achar melhor);
>   - Nome;
>   - Unidade de medida (uma lista de unidades já previamente cadastrada no banco de dados - não precisa necessariamente do usuário cadastrar novas unidades de medida);
>   - Preço;
>   - Quantidade no estoque.
> - O sistema não precisa obrigatoriamente conter autenticação. O usuário poderá cadastrar um novo produto, editar ou excluir, e visualizar a lista de todos os produtos já cadastrados em uma lista/tabela.

## Funcionalidades:

- [x] Listar todos os produtos
- [x] Listar produto por ID
- [x] Criar produto(Protegido)
- [x] Atualizar produto(Protegido)
- [x] Deletar produto(Protegido)
- [x] Listar Usuarios
- [x] Adicionar usuarios(Protegido)
- [x] Deletar usuarios(Protegido)
- [x] Atualizar nome do usuario(Protegido)

## Tech

- Backend: C++ / Rad Server / SQLite / InterBase
- Frontend: React / React Router / Shadcn / Tailwind

## Pré requisitos:

- RAD Studio 13
- Sqlite
- Interbase
- Node +22

## Como usar:

### Backend

1. Navegue até a pasta Server/
2. Abra com o **Rad Studio C++ Builder** o arquivo **InfoTechGroup.groupproj**
3. Pressione a tecla **Shift + Ctrl + F9** ou escolha **Run** > **Run Without Debugging**
4. O Server de desenvolvimento EMS abrirá, se é sua primeira vez rodando EMS na sua maquina, você precisará rodar o assistente de configuração para gerar o arquivo de configuração pela primeira vez
5. Substitua o arquivo de configuração emsserver.ini pelo o que esta localizado em Server/emsserver.ini e o arquivo presente em Server/EMSSERVER.IB pelo o seu
6. Pare o servidor e rode ele novamente para usar as configurações

### Frontend

1. Navegue até a pasta Client/

2. `npm install`

3. `npm run dev`

- Acesse http://localhost:5132/login e digite admin como usuario e senha para acessar o painel de admin e poder criar usuarios
