# IPTVnator for Android & Android TV

Aplicativo IPTV híbrido para **smartphones Android** e **Android TV** (como Mi Box), adaptado a partir do projeto open-source [4gray/iptvnator](https://github.com/4gray/iptvnator) utilizando **Angular** e **Capacitor**.

> **Aviso:** Este projeto é um fork em desenvolvimento focado exclusivamente em Android e Android TV, sem suporte para desktop (Electron/Windows/macOS/Linux). Use por sua conta e risco. O aplicativo não fornece listas, canais ou conteúdo de mídia.

---

## Status Atual (Dezembro de 2026)

### O que está funcional
- **APK híbrido unificado:** um único `app-debug.apk` compatível com celulares Android (toque) e Android TV (controle remoto).
- **Build automatizado no GitHub Actions:** workflow compilando o frontend Angular (`pnpm nx build web --configuration=production`) e gerando o APK via Gradle (Node 22, Java 21, `pnpm@10.33.0`).
- **Suporte nativo a Android TV no Manifest:** `LEANBACK_LAUNCHER`, banner `320×180`, `touchscreen` opcional e `usesCleartextTraffic="true"`.
- **Detecção automática de modo TV (`isTvMode`):** diferencia Android TV de smartphone para ativar comportamentos e estilos específicos apenas na TV.
- **Navegação espacial por D-Pad (em validação):** script de navegação nas 4 direções (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`) e disparo de clique em `Enter` / `NumpadEnter` restrito ao modo TV, com destaque visual em `body.tv-mode`.
- **Bypass de CORS via `CapacitorHttp`:** requisições HTTP roteadas pela camada nativa do Android para evitar bloqueios de CORS na validação de listas M3U/Xtream.
- **Player nativo:** integração com `capacitor-video-player` (ExoPlayer) para reprodução de streams.

### O que ainda não está funcional / em ajuste
- **Estabilidade do build após ajustes de D-Pad:** correção final de sintaxe/tipagem em `apps/web/src/app/app.component.ts` em andamento.
- **Validação prática de listas no celular:** confirmar se o `CapacitorHttp` resolveu 100% o erro *"o servidor não devolveu dados válidos"* em diferentes painéis IPTV.
- **Polimento da navegação D-Pad na Mi Box 3:** ajuste fino de foco em menus laterais, modais/dialogs do Angular Material e botão Voltar (`Back`).
- **Assinatura Release:** atualmente apenas `app-debug.apk` é gerado (pode exibir aviso do Play Protect ao instalar).
- **Configuração remota de playlists (planejado):** webserver local (`NanoHTTPD`) ou carregamento de `config.json` restrito exclusivamente à Android TV.

---

## Instalação

1. Baixe o artefato **`iptvnator-android-tv-apk`** na aba **Actions** do repositório no GitHub e extraia o `app-debug.apk`.
2. **No celular Android:** transfira o APK para o aparelho, toque para instalar e permita fontes desconhecidas.
3. **Na Android TV (ex.: Mi Box 3) via ADB:**
   ```bash
   adb connect IP_DA_TV:5555
   adb install -r app-debug.apk

## ⚠️ Aviso Legal e Isenção de Responsabilidade (Use por sua conta e risco)

* **Sem garantia ou responsabilidade:** Este software é fornecido **"NO ESTADO EM QUE SE ENCONTRA" ("AS IS")**, sem qualquer tipo de garantia expressa ou implícita. O autor desta adaptação **não se responsabiliza** por falhas, travamentos, bugs, incompatibilidades, perda de dados, mau funcionamento em dispositivos específicos ou quaisquer danos diretos ou indiretos decorrentes do uso deste aplicativo.
* **Uso por conta e risco:** Ao baixar, compilar ou instalar este projeto, você declara estar ciente de que o utiliza **inteiramente por sua conta e risco**.
* **Apenas um reprodutor (Player):** Este aplicativo **não fornece, não hospeda, não distribui e não inclui** listas de canais, playlists M3U, credenciais Xtream Codes ou qualquer conteúdo protegido por direitos autorais. Ele atua exclusivamente como reprodutor de mídia para listas fornecidas pelo próprio usuário.
* **Projeto independente:** Esta adaptação não possui vínculo, endosso ou afiliação oficial com os criadores originais do IPTVnator.

---

## 📄 Licença

O projeto original **IPTVnator** (© 4gray e colaboradores) e esta adaptação são distribuídos sob os termos da **Licença MIT**.

```text
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
