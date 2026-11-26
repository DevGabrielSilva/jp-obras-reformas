# JP Obras e Reformas — Front-End

Site institucional e plataforma da **JP Obras e Reformas** (Zona Sul — São Paulo, SP).
Projeto Integrador — Equipe Beta.

Front-end estático em **HTML + CSS + JavaScript puro**, sem etapa de build:
é só abrir os arquivos ou servir a pasta com qualquer servidor.

## Páginas

| Arquivo | Página |
|---|---|
| `index.html` | Início |
| `vagas.html` | Vagas de ajudante / pedreiro (com filtros) |
| `orcamento.html` | Solicitar orçamento |
| `propostas.html` | Propostas recebidas e contratação (demo interativa) |
| `obras.html` | Portfólio de obras realizadas (com filtros) |
| `sobre.html` | História, missão, visão e valores |
| `whatsapp.html` | Atendimento direto pelo WhatsApp |
| `login.html` | Entrar / Criar conta (cliente e prestador) |

## Como abrir

Abra `index.html` no navegador, ou rode um servidor local, por exemplo:

```bash
npx serve .
# ou
python -m http.server 8080
```

## Integração com o back-end (Express + MySQL)

O back-end do projeto (API Express com rotas `GET/POST /usuario`, banco
`jp_obras_reformas`) serve esta pasta como arquivos estáticos:

1. Copie todo o conteúdo deste repositório para a pasta `public/` do projeto do back-end.
2. No `servidor.js`, garanta que os estáticos estão habilitados:

```js
app.use(express.static('public'));
```

3. Suba o servidor (`node servidor.js`) e acesse `http://localhost:3000/`.

### Cadastro já ligado na API

O formulário **"Criar conta"** de `login.html` envia `POST /usuario` em JSON com:

```json
{ "nome": "...", "email": "...", "senha": "...", "telefone": "...", "data_cadastro": "AAAA-MM-DD" }
```

É o mesmo formato que a rota do back-end espera. Funciona quando as páginas
são servidas pelo Express (mesma origem). Aberto pelo `file://` ou por outro
servidor, o envio falha com uma mensagem amigável na tela (sem quebrar a página).

## Pendências para trocar antes de publicar

- **Número do WhatsApp**: em `js/main.js`, troque `5511999999999` pelo número comercial real.
- **Fotos**: os blocos com a classe `.photo-ph` são espaços reservados
  (obra 1, obra 2, obra 3 e foto do fundador). Substitua cada um por uma tag
  `<img src="img/sua-foto.jpg" alt="...">` dentro do mesmo lugar.
- **Login/Entrar**: a aba "Entrar" tem o formulário pronto, mas falta a rota de
  autenticação no back-end — quando existir, apontar o `<form>` para ela.
- **Orçamento e Propostas**: hoje são telas de demonstração (dados de exemplo no HTML).
  Quando a API tiver rotas de solicitações/propostas, ligar os formulários nelas
  (há comentários `TODO(backend)` no código marcando os pontos).

## Estrutura

```
├── index.html, vagas.html, orcamento.html, propostas.html,
│   obras.html, sobre.html, whatsapp.html, login.html
├── css/
│   └── style.css      # design system completo (cores, cards, formulários, responsivo)
└── js/
    └── main.js        # menu mobile, abas, filtros, formulário WhatsApp, propostas (demo)
```

Paleta: laranja `#ff5a00`, âmbar `#ffbd0a`, preto `#0b0b0b`, fundo `#f8f8f9`, verde `#15803d`.
Fonte: Inter (Google Fonts).
