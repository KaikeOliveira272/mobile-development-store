Mobile Development Store
Este projeto consiste em uma aplicação de e-commerce desenvolvida para a disciplina de desenvolvimento mobile. O foco principal é o consumo de uma API REST para listagem de produtos, navegação entre telas e gerenciamento de estado para autenticação.

Objetivo
Desenvolver um aplicativo leve e funcional que simula a experiência de compra em uma loja virtual, utilizando dados reais fornecidos pela API DummyJSON.

Tecnologias Utilizadas
React Native com Expo: Framework base para o desenvolvimento.
Expo Router / React Navigation: Controle de rotas e transição entre telas.
Axios: Cliente HTTP para comunicação com a API externa.
Redux Toolkit: Gerenciamento do estado global de login e logout.

Estrutura do Projeto
A organização dos arquivos segue o padrão de separação de responsabilidades para facilitar a manutenção:
components: Elementos visuais reutilizáveis como cards de produtos e campos de entrada.
screens: Telas de Login, Listagem por Categorias e Detalhes do Produto.
services: Configuração da base do Axios e funções de busca na API.
store: Lógica do Redux para controle de acesso do usuário.

Fluxo do Aplicativo
Login: Tela inicial onde o usuário informa credenciais. O sistema valida os campos e salva o estado de autenticação via Redux.
Produtos (Abas): Após o login, o usuário acessa duas abas principais. A aba Masculino busca roupas, sapatos e relógios masculinos. A aba Feminino busca bolsas, vestidos, joias, sapatos e relógios femininos.
Detalhes: Ao clicar em um produto, o app navega para uma tela específica que exibe imagem ampliada, descrição completa, preço e percentual de desconto.
Logout: Opção disponível para limpar os dados da sessão e retornar o usuário com segurança para a tela de login.

Como Instalar e Executar
Certifique-se de ter o Node.js instalado.
Na pasta do projeto, execute: npm install para baixar as dependências.
Para iniciar o servidor, use: npx expo start.
Para visualizar no computador, pressione a tecla w para abrir no navegador. e no Celular leia o QR CODE.


