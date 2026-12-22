import type { Strings } from './types';

export const strings = {
  subscribePlaceholder: 'seu@email.com',
  subscribeButton: 'me avise',
  successMsg: 'Verifique seu email para confirmar.',
  errorMsg: 'Tente novamente em instantes.',
  privacyConsent: 'Ao inscrever-se, você concorda com nossa política de privacidade',
  privacyLinkLabel: 'privacidade',
  languageToggleLabel: 'pt-BR',
  footerCopyright: 'feito à mão, código-fonte primeiro · © 2026 obentoo.org',
  privacyPageTitle: 'Privacidade',
  privacyPageBody: `A Bentoo respeita sua privacidade e coleta apenas o mínimo de dados necessário para anunciar o lançamento.

O que coletamos. Se você enviar seu email pelo formulário de inscrição, esse email vai diretamente para o Buttondown, nosso provedor de lista. Também recebemos contagens anônimas e agregadas de pageviews do Cloudflare Web Analytics (sem armazenamento de IP, sem rastreamento entre sites, sem cookies).

Finalidade. Seu email serve apenas para notificá-lo do lançamento da Bentoo. As contagens anônimas nos ajudam a entender quais variantes funcionam melhor.

Retenção. O Buttondown mantém seu email até você se descadastrar pelo link de um clique presente em todo email enviado. O Cloudflare Web Analytics mantém apenas contadores agregados, nunca dados pessoais.

localStorage. Este site usa duas chaves de localStorage no seu dispositivo, nunca sincronizadas com um servidor: "bentoo-variant" (a variante visual atribuída à sua sessão, com TTL de 24 horas) e "bentoo-lang" (sua preferência de idioma, com TTL de 24 horas). Você pode limpar ambas a qualquer momento pelos controles de dados de site do seu navegador.

Contato. Para solicitações de acesso, exclusão ou qualquer questão de privacidade, escreva para contact@obentoo.org.`,
  notFoundTitle: 'Página não encontrada',
  notFoundBody: 'Esta página não existe — volte para a página inicial.',
  notFoundBackLabel: '← voltar para a página inicial',
  shuffleAria: 'trocar versão da home',
  shuffleTip: 'trocar visual',
  languageMenuLabel: 'trocar idioma',
  noscriptVariantsHint: 'JavaScript desativado. Visite uma das variantes:',
  loaderAriaLabel: 'carregando',
  indexTitle: 'bentoo — carregando',
  indexDescription:
    'Bentoo é um Stage5 amigável do Gentoo Linux.',
  privacyPageDescription:
    'Como a Bentoo trata seus dados no site de pré-lançamento.',
  backLink: '← voltar',
  noticesTitle: 'Avisos',
  noticesIntro:
    'Alertas de segurança, lançamentos e novidades da Bentoo, dos atualizados mais recentemente aos mais antigos. O texto dos avisos é publicado em inglês.',
  noticeType_security: 'Segurança',
  noticeType_release: 'Lançamento',
  noticeType_news: 'Notícia',
  noticeType_announcement: 'Anúncio',
  noticeSeverity_info: 'Informativo',
  noticeSeverity_warning: 'Alerta',
  noticeSeverity_critical: 'Crítico',
  noticeAffects: 'Pacotes afetados',
  noticePublished: 'Publicado',
  noticeUpdated: 'Atualizado',
  noticesEmpty: 'Nenhum aviso por enquanto.',
  noticesFeedLinks: 'Acompanhe os avisos pelo feed:',
  downloadTitle: 'Baixar',
  downloadIntro: 'Imagens live da Bentoo: iniciam por um pendrive e rodam sem instalar nada.',
  downloadRelease: 'Versão',
  downloadButton: 'Baixar',
  downloadFlavor_minimal: 'Somente console de texto, para servidores, recuperação e instalações manuais.',
  downloadFlavor_kde: 'Um desktop completo com KDE Plasma em Wayland.',
  downloadFlavor_gnome: 'Um desktop completo com GNOME em Wayland.',
  downloadFlavor_wm: 'Gerenciadores de janelas leves em Wayland.',
  downloadRequirements: 'Requer um processador de 64 bits x86-64-v3 (Intel Haswell, AMD Zen ou mais novo). Inicia em BIOS e UEFI.',
  downloadResumeTitle: 'Se o download parar',
  downloadResumeBody: 'As imagens são grandes. Este comando continua de onde parou:',
  downloadVerifyTitle: 'Verifique o download',
  downloadVerifyBody: 'Execute estes comandos na pasta da imagem. A assinatura deve ser válida e a imagem deve aparecer como OK:',
  downloadFingerprint: 'A chave de assinatura deve ter esta impressão digital:',
  downloadWriteTitle: 'Grave em um pendrive',
  downloadWriteBody: 'Troque /dev/sdX pelo seu pendrive. Tudo nele será apagado, então confira o nome antes com lsblk:',
} as const satisfies Strings;
