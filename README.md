# Teste Applay — Cadastro de Candidatos

Aplicação web desenvolvida para cadastro, edição, consulta, filtragem e remoção de candidatos com validações, máscaras, alertas customizados e persistência em `localStorage`.


## Funcionalidades Implementadas
 - **Cadastro e Edição via Modal:** campos para Nome, E-mail, CPF, Celular, Data de Nascimento, Sexo (`Masculino` e `Feminino`) e Habilidades (`HTML`, `Bootstrap`, `JS` e `CSS`).

 - **Limpeza Automática do Modal:** reset dos campos ao abrir para um novo cadastro ou ao fechar o modal.

 - **Validações:**

  - Preenchimento de todos os campos obrigatórios
  - CPF com 11 dígitos e único entre os candidatos cadastrados
  - Nome completo (mínimo de nome e sobrenome)
  - Celular válido (11 dígitos)
  - E-mail válido
  - Data de nascimento válida e idade maior que 16 anos
  - Seleção de pelo menos uma habilidade

 - **Máscaras:** formatação de CPF e Celular com jQuery Mask Plugin. 

 - **Remoção e Alertas Customizados:** confirmação de exclusão e avisos com SweetAlert2.

 - **Persistência:** dados salvos e carregados automaticamente no `localStorage`.


## Tecnologias e Recursos
- HTML5 e CSS3 (Bootstrap 5 + `styles.css`)
- JavaScript e jQuery (+ jQuery Mask Plugin)
- Font Awesome para ícones
- SweetAlert2 para alertas e confirmações


## Telas do Projeto
![Tela 1](assets/tela1.png)
![Tela 2](assets/tela2.png)
![Tela 3](assets/tela3.png)
![Tela 4](assets/tela4.png)
![Tela 5](assets/tela5.png)

## Como Executar
1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` no navegador (ou utilize o Live Server no VS Code).