import type { Strings } from './en';

export const pt = {
  appName: 'Lang Reader',
  addText: 'Adicionar texto',
  editText: 'Editar texto',
  reset: 'Redefinir',
  settings: 'Configurações',
  version: 'Versão 0.1',
  apiKey: 'Chave de API do Gemini',
  apiKeyPlaceholder: 'Cole sua chave de API do Gemini (salva ao colar)',
  missingApiKey: 'Adicione uma chave de API do Gemini em Configurações.',
  resetCache: 'Limpar o cache de traduções',
  resetCacheHint:
    'Isto limpa o cache de traduções de todos os textos. Sua chave de API não é afetada.',
  resetConfirm: 'Redefinir este texto?',
  cancel: 'Cancelar',
  emptyHint:
    'Toque no ícone de adicionar para incluir um texto no seu idioma. Toque em qualquer parte para ver o significado literal, o significado no contexto e um exemplo.\n\nPara usar este aplicativo, informe uma chave de API do Gemini em Configurações. Se não tiver uma, pesquise no Google como obtê-la.',
  passagePlaceholder: 'Digite ou cole um texto',
  save: 'Salvar',
  enterYourText: 'Digite seu texto aqui.',
  emptyPassage: 'Digite um texto primeiro.',
  passageError: 'Não foi possível ler esse texto. Tente de novo.',
  literalMeaning: 'Literal',
  contextualMeaning: 'No contexto',
  example: 'Exemplo em português',
  targetExample: 'Exemplo no idioma do texto',
  completeTranslation: 'Tradução completa',
} satisfies Strings;
