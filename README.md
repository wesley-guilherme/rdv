# RDV — Relatório de Despesas e Viagens

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![jsPDF](https://img.shields.io/badge/jsPDF-PDF-555555?style=flat-square)

Aplicação web para lançamento de despesas de viagens corporativas e geração de uma prévia de relatório para impressão.

## Sobre o projeto

O RDV foi meu primeiro projeto de desenvolvimento de software. Surgiu de uma necessidade prática do trabalho: organizar despesas de viagens e facilitar a elaboração de relatórios de prestação de contas.

A aplicação foi desenvolvida com JavaScript Vanilla, HTML e CSS, sem frameworks ou backend. Esta versão preserva a implementação original como registro da minha evolução profissional.

## Funcionalidades

- Identificação do colaborador e informações da viagem.
- Lançamento, edição e exclusão de despesas diárias.
- Categorias de alimentação, transporte, hospedagem e outros gastos.
- Identificação automática do dia da semana e totalização das despesas.
- Cálculos de adiantamento, reembolso, troco e vale (com limitações na versão original).
- Prévia de relatório com campos de assinatura e recurso de geração de PDF via jsPDF.

## Demonstração

As capturas utilizam dados fictícios.

### Interface principal

![Interface principal do RDV](docs/demonstracao/rdv_index.png)

### Prévia do relatório

![Prévia do relatório de despesas](docs/demonstracao/rel_rdv.png)

## Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| HTML5 | Estrutura das páginas e formulários |
| CSS3 | Estilização da interface e do relatório |
| JavaScript Vanilla | Eventos, manipulação do DOM e cálculos |
| LocalStorage | Transferência de dados entre as páginas |
| Font Awesome | Ícones da interface |
| jsPDF | Geração de PDF no navegador |

## Como executar

Clone o repositório:

```bash
git clone https://github.com/wesley-guilherme/rdv.git
cd rdv
```

Com Python 3 instalado, inicie um servidor HTTP local a partir da pasta `rdv`:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8000/`. Não é necessário instalar dependências via npm. A conexão com a internet é necessária para carregar as bibliotecas externas via CDN.

Preencha os dados fictícios da viagem, adicione as despesas, informe o adiantamento e clique em **Salvar** para abrir a prévia do relatório.

## Limitações

Projeto histórico e demonstrativo, não destinado ao uso financeiro em produção. Alguns botões da interface não estão implementados; a validação de entradas, a formatação de valores elevados, a atualização de totalizadores e a segurança do armazenamento local precisam de melhorias. Os dados permanecem no navegador e a aplicação deve ser utilizada apenas com informações fictícias. A geração de PDF não foi validada nesta revisão.

---

Desenvolvido por [Wesley Guilherme](https://github.com/wesley-guilherme).
