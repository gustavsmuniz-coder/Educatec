# Educatech VR · Bahia Tech Experience

Site do projeto educacional de realidade virtual EducaTech VR. O modelo interativo do laboratório veio da cena Main VR Scene do Unity e fica em public/modelos/laboratorio.glb.

## Rodar localmente

Use Node.js 22.12 ou mais recente. No PowerShell do Windows, execute os comandos abaixo. Em outros sistemas, use npm no lugar de npm.cmd.

```sh
npm.cmd ci
npm.cmd run dev
```

Abra o endereço local informado pelo Vite. Para testar a compilação de produção, use `npm.cmd run build` e depois `npm.cmd run preview`.

## Atualizar o conteúdo

Edite `src/content.js` e coloque os arquivos em `public/midias/`. Os caminhos em `src` são relativos a `public/`. Exemplos de configuração:

```js
media: { type: 'image', src: 'midias/bancada.webp', alt: 'Descrição da foto da bancada' }
media: { type: 'video', src: 'midias/projeto.mp4', alt: 'Demonstração do projeto Educatech VR', captions: 'midias/projeto.vtt' }
```

- `hero.media` recebe uma foto ou um vídeo real do projeto em funcionamento. A logo oficial fica em `public/marca/`.
- `stations` contém os títulos, as descrições e as mídias das fichas dos três pavimentos, na ordem térreo, primeiro andar e segundo andar. Essa ordem corresponde aos níveis definidos no GLB.
- `activity.media` recebe o vídeo principal da atividade. Preencha os campos `description` em `activity.captions` com as descrições confirmadas. Cada legenda aparece quando seu texto é preenchido.
- `gallery` lista os primeiros exercícios no Blender. Preencha `mesh` e `final` com as imagens da mesma peça para habilitar a transição. Se houver uma única imagem, preencha apenas o campo correspondente. Para alinhar a malha e o render final, exporte ambos com a mesma câmera e proporção.
- `recentWork` recebe as peças mais recentes. Cada entrada segue o formato de `gallery`, com `title`, `category`, `description`, `mesh` e `final`. A seção aparece quando houver pelo menos uma imagem configurada.
- `team` contém os nomes, as descrições e as fotos da equipe.

Use `null` para mídia ainda indisponível e texto vazio para descrições pendentes.

Para acrescentar uma terceira etapa a uma peça da galeria, use o campo `vr` com uma foto ou vídeo do modelo em realidade virtual. O formato do campo é o mesmo de `mesh` e `final`.

## Traduzir conteúdo

Em `src/translations.js`, adicione o texto em português como chave e o texto em inglês americano como valor. Use o mesmo texto que aparece no site ou em `src/content.js`, incluindo as descrições e os textos alternativos das novas mídias. Nomes próprios permanecem como cadastrados.

Para vídeos com fala, use `captions` para o arquivo WebVTT em português e `captionsEn` para o arquivo em inglês. Coloque ambos em `public/midias/` e informe caminhos como `midias/projeto-en.vtt`.

## Privacidade e segurança

Os textos em português e inglês ficam em `src/legal.js`. A preferência de idioma é gravada somente por opção do visitante e pode ser apagada pela política de cookies. A execução atual não usa formulários, login, API, banco de dados, IA, analytics ou embeds externos. A política de privacidade também descreve os dados técnicos recebidos pela hospedagem Netlify.

A Netlify lê `public/_headers` no build de produção. O servidor de desenvolvimento do Vite não aplica esse arquivo. Para auditar dependências, execute `npm.cmd ci` e `npm.cmd audit` com o lockfile do projeto. Three.js roda no navegador e Vite é usado na compilação. As licenças distribuídas ficam em `public/licencas/`.

A função de borda em `netlify/edge-functions/` configura um limite de 300 requisições por minuto por IP e domínio para a página inicial, os modelos 3D e o vídeo da visita. A Netlify aplica a regra após o deploy. O Vite local continua servindo os arquivos estáticos diretamente.

A maquete vem do projeto Unity. O visor e o render vêm do arquivo Blender fornecido para o site. A demonstração e as capturas mostram o trabalho do projeto. Registre as autorizações de publicação da marca, das mídias e dos nomes da equipe com seus titulares. Se houver uma nova coleta de dados, defina a finalidade, a base legal, a retenção e o canal de direitos e atualize os avisos antes de ativá-la.
