# Dados fictícios de desenvolvimento

Esta pasta **não entra** na base publicada. Contém 3 registros claramente marcados com `[FAKE]` (`fake-alpha`, `fake-beta`, `fake-gamma`) e séries de preço sintéticas, só para desenvolver e testar a interface quando `data/raw/` estiver vazia.

```bash
cd site
npm run build:sample   # usa data/sample em vez de data/raw
npm run preview
```

O site construído com esses dados exibe um banner amarelo avisando que nada é real. Nunca misture estes arquivos com `data/raw/` ou `data/prices/`.
