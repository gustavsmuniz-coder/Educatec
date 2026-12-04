const sections = [
  {
    id: 'privacidade',
    title: ['Política de privacidade', 'Privacy policy'],
    paragraphs: [
      ['O EducaTech VR apresenta um projeto educacional de realidade virtual. O site não pede cadastro, nome, e-mail ou data de nascimento e não envia suas ações no laboratório para um banco de dados do projeto.', 'EducaTech VR presents an educational virtual reality project. The site asks for no account, name, email address, or date of birth, and does not send your actions in the lab to a project database.'],
      ['A seção Equipe identifica os participantes do projeto nos créditos. O site não publica contatos pessoais da equipe.', 'The Team section names project participants in the credits. The site does not publish team members’ personal contact information.'],
      ['Ao entregar as páginas e os arquivos, a hospedagem Netlify recebe dados técnicos da conexão, como o endereço IP, o horário, o navegador e o recurso solicitado. A hospedagem pode registrar esses dados para operar e proteger o serviço, inclusive fora do Brasil.', 'To deliver pages and files, the hosting provider Netlify receives technical connection data such as IP address, time, browser, and the requested resource. The provider may log this data to operate and protect its service, including outside Brazil.'],
      ['Crianças e adolescentes podem consultar o conteúdo sem informar idade. Peça ajuda a um responsável antes de compartilhar dados pessoais fora deste site.', 'Children and teenagers can view the content without providing their age. Ask a parent or guardian for help before sharing personal information outside this site.'],
      ['A LGPD prevê direitos como confirmar se seus dados são tratados, acessá-los, corrigi-los e solicitar sua eliminação quando aplicável. A remoção da preferência de idioma é feita na seção de cookies. Ela atua apenas no navegador e não apaga registros da hospedagem.', 'Under Brazil’s LGPD, you can confirm whether your data is processed, access and correct it, and request deletion where applicable. You can clear your language preference in the cookies section. This affects only your browser and does not erase hosting logs.'],
    ],
    links: [
      ['https://www.netlify.com/privacy/', 'Política de privacidade da Netlify', 'Netlify privacy policy'],
      ['https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares', 'Direitos dos titulares na ANPD', 'Data subject rights at the ANPD'],
    ],
  },
  {
    id: 'termos-de-uso',
    title: ['Termos de uso', 'Terms of use'],
    paragraphs: [
      ['A visita e os materiais de demonstração do EducaTech VR são gratuitos. O laboratório é uma maquete educacional interativa.', 'The EducaTech VR tour and demonstration materials are free. The lab is an interactive educational model.'],
      ['Marcas, imagens, vídeos e modelos podem ter titulares e condições de uso distintos. Consulte as permissões aplicáveis antes de reutilizar esses materiais. O site usa as fontes do sistema do visitante e não distribui arquivos de fonte.', 'Brands, images, videos, and models may have different owners and terms of use. Check the applicable permissions before reusing these materials. The site uses the visitor’s system fonts and does not distribute font files.'],
    ],
    links: [[`${import.meta.env.BASE_URL}licencas/three.txt`, 'Licença MIT do Three.js', 'Three.js MIT license'],
      [`${import.meta.env.BASE_URL}licencas/vite.txt`, 'Avisos de licença do Vite', 'Vite license notices']],
  },
  {
    id: 'cookies',
    title: ['Política de cookies', 'Cookie policy'],
    paragraphs: [
      ['O site não instala cookies de publicidade ou análise. Por padrão, a escolha de idioma dura apenas até fechar ou recarregar a página.', 'The site sets no advertising or analytics cookies. By default, your language choice lasts until you close or reload the page.'],
      ['Se você autorizar, este navegador salva apenas o idioma escolhido no armazenamento local. Você pode desativar ou apagar a preferência abaixo a qualquer momento. A visita funciona sem essa autorização.', 'If you opt in, this browser saves only your chosen language in local storage. You can switch off or clear the preference below at any time. The tour works without this permission.'],
    ],
    controls: true,
  },
]

const preferenceControls = [
  ['Lembrar idioma neste navegador', 'Remember language in this browser'],
  ['Apagar preferência salva', 'Clear saved preference'],
]

export const preferenceStatus = {
  saved: ['Idioma salvo neste navegador.', 'Language saved in this browser.'],
  cleared: ['Nenhuma preferência de idioma está salva neste navegador.', 'No language preference is saved in this browser.'],
  unavailable: ['Não foi possível acessar a preferência salva neste navegador.', 'Could not access the saved preference in this browser.'],
}

export const legalEnglish = Object.fromEntries([
  ['Informações legais', 'Legal information'],
  ...preferenceControls,
  ...sections.flatMap(({ title, paragraphs, links = [] }) => [
    title, ...paragraphs, ...links.map(([, pt, en]) => [pt, en]),
  ]),
])

export const legalNavigation = `<nav class="legal-nav" aria-label="Informações legais">${sections.map(({ id, title }) =>
  `<a href="#${id}">${title[0]}</a>`).join('')}</nav>`

export const legalSection = `<section class="wrap section legal" aria-labelledby="legal-title">
  <h2 id="legal-title">Informações legais</h2>
  ${sections.map(({ id, title, paragraphs, links = [], controls }) => `<details id="${id}">
    <summary>${title[0]}</summary>
    ${paragraphs.map(([pt]) => `<p>${pt}</p>`).join('')}
    ${links.length ? `<ul>${links.map(([url, pt]) => `<li><a href="${url}">${pt}</a></li>`).join('')}</ul>` : ''}
    ${controls ? `<div class="preferences">
      <label><input type="checkbox" id="remember-language"> ${preferenceControls[0][0]}</label>
      <button type="button" id="clear-language" class="quiet">${preferenceControls[1][0]}</button>
      <p id="preference-status" role="status"></p>
    </div>` : ''}
  </details>`).join('')}
</section>`
