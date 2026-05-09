Aqui tens um README.md direto, focado no essencial para a entrega do projeto:
🍽️ SmartOrder - Gestão de Restaurante

Aplicação React para gestão de pedidos e ementa, com integração de API via JSON Server.
🔑 Utilizadores de Teste
Cargo Username Password
Gestor (Admin) nuno.admin admin
Cozinha (Chef) chef.silva cozinha
Consumidor (Cliente) cliente.vip cliente
🚀 Funcionalidades Principais

    Autenticação: Proteção de rotas por cargos (Admin, Chef e Cliente).

    Gestão de Ementa: CRUD completo (Criar, Ler, Editar e Apagar pratos).

    Pedidos: Cliente realiza o pedido; Cozinha recebe e altera o estado em tempo real.

    Layout: Master Layout com navegação protegida.

🛠️ Métodos API Implementados

    GET: Listagem de ementa e pedidos.

    POST: Criação de pratos e novos pedidos.

    PUT: Edição completa de pratos na ementa.

    PATCH: Atualização de estado dos pedidos (Cozinha).

    DELETE: Remoção de pratos da ementa.

📦 Como Executar

    Instalar dependências:


    npm install

    Iniciar a API (Porta 3000):


    npx json-server --watch db.json --port 3000

    Iniciar a App:


    npm run dev

Desenvolvido por: Nuno Costa | 2026
