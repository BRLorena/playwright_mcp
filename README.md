## Setup Inicial para Playwright MCP

Playwright MCP (Model Context Protocol) é a integração do framework Playwright (usado para automação e testes de aplicações web) com o MCP, um protocolo aberto criado pela OpenAI para conectar ferramentas externas a modelos de IA.

➡️ Em poucas palavras: permite que o Playwright seja controlado diretamente por modelos de IA, possibilitando que o próprio modelo execute testes, navegue em páginas, colete dados e valide comportamentos em tempo real.

### Pre requisitos

- NodeJS: [NodeJs](https://nodejs.org/pt/download)
- VsCode: [VsCode](https://code.visualstudio.com/download)
- Playwright MCP server: [playwright-mcp](https://github.com/mcp/microsoft/playwright-mcp)

### Iniciar um projeto Playwright

- Criar um folder e depois dentro do folder executar o comando abaixo
```cmd
npm init playwright@latest
```

### Adicionar o Playwright MCP Server

- Abrir as extensoes do VsCode, no canto inferior esquerdo deve ver a opcao **MCP SERVERS**
<br>
![mcp_route](img/mcp.png)

- Clicar no icone de um globo, para abrir todos os MCP servers

- Selecionar Playwright e instalar

#### Configurações do MCP + VsCode

- Criar um novo diretorio na raiz do projeto com o nome **.vscode**
- Dentro desta pasta criar o arquivo **settingsjson**
<br>
![vscode_conf.](img/vscode_conf.png)


#### Consultar MCP instalado

- Pode consultar o MCP no chat da AI que estiver a utilizar. 

- Exemplo com o Github Copilot  
[🎥 Watch the demo video](img/demo_mcp.mov)
