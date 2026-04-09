# Gerenciador de Tarefas - Tasks App Expo

Aplicativo mobile de gerenciamento de tarefas desenvolvido com React Native, Expo e TypeScript.

## Funcionalidades

- Listagem de tarefas com agrupamento por status (Concluidas / Pendentes)
- Filtros de visualizacao (Todas, Concluidas, Pendentes)
- Modal de classificacao de prioridade (Alta, Media, Baixa)
- Tela "Sobre o App" com informacoes do projeto
- Renderizacao condicional de prazos (Vencido / No prazo)

## Tecnologias

- React Native
- Expo
- TypeScript
- EAS (Expo Application Services)

## Como executar

```bash
npm install
npx expo start
```

## Deploy com EAS

O EAS (Expo Application Services) e um conjunto de servicos oferecidos pela Expo que facilita o processo de build, deploy e distribuicao de aplicativos React Native. Com o EAS, nao e necessario configurar ambientes nativos locais (como Android Studio ou Xcode) para gerar builds do aplicativo, pois todo o processo de compilacao acontece na nuvem.

Existem tres perfis de build configurados no arquivo `eas.json`:

- **development**: Gera um build de desenvolvimento com o Development Client habilitado. E utilizado durante o processo de desenvolvimento para testar funcionalidades nativas com hot reload. A distribuicao e interna, ou seja, apenas para desenvolvedores.
- **preview**: Gera um build de preview (APK no Android) para distribuicao interna. E ideal para testar o aplicativo em dispositivos reais antes de publicar na loja, permitindo que testadores e stakeholders validem funcionalidades sem precisar acessar a loja oficial.
- **production**: Gera o build final otimizado para publicacao nas lojas (Google Play e App Store). Possui auto-incremento de versao habilitado para facilitar o gerenciamento de releases.

Para executar um build de preview para Android, utilize o seguinte comando:

```bash
eas build --profile preview --platform android
```
