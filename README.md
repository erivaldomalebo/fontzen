# fontzen

Sistema de gestão de fontes tipográficas para desktop. Permite visualizar, instalar, desinstalar, apagar e pré-visualizar fontes instaladas no sistema, dando aos designers visibilidade sobre o que têm instalado e quanto espaço/memória cada fonte está a consumir.

## Objetivo do projeto

Este é um projeto de prática, pensado para ir além do básico de CRUD de fontes. A ideia é usar o fontzen como terreno de experimentação: animações, novas métricas de uso, estatísticas de consumo de memória, ou qualquer outra informação relevante sobre fontes no sistema. O scope não é fixo — é para evoluir.

## Funcionalidades

- [ ] Listar fontes instaladas no sistema
- [ ] Pré-visualizar uma fonte (preview com texto customizável)
- [ ] Instalar novas fontes
- [ ] Desinstalar fontes (remover do sistema sem apagar o ficheiro)
- [ ] Apagar fontes (remover definitivamente)
- [ ] Métricas de consumo (memória, número de fontes, tamanho em disco)
- [ ] Animações / UI polida

> Marca os itens à medida que forem implementados.

## Stack

_Por definir._ Preencher aqui a stack escolhida (linguagem, framework, forma de aceder ao sistema de fontes do SO, etc.) assim que estiver decidida.

## Como correr o projeto

```bash
# instruções de setup aqui, assim que existirem
```

## Estrutura do projeto

```
fontzen/
├── src/
├── README.md
└── ...
```

## Notas de desenvolvimento

- Gestão de fontes depende do SO (Windows/macOS/Linux têm APIs e pastas diferentes) — decidir cedo se o projeto vai ser multiplataforma ou focado num SO.
- Ter cuidado com a diferença entre "desinstalar" (remover do sistema/registo) e "apagar" (remover o ficheiro) — são operações distintas e destrutivas de formas diferentes.
