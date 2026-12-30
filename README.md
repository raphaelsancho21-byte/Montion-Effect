# Motion Effects — OpenCut local

Este projeto baixa o OpenCut Classic e aplica o Motion Zoom ao código local.

## Windows
1. Baixe e extraia o ZIP completo deste repositório.
2. Execute `iniciar.bat`.
3. Se Git, Bun ou Docker estiverem ausentes, o instalador perguntará antes de baixar cada um pelo winget.
4. Confirme com S ou recuse com N. Git e Bun são obrigatórios; Docker é opcional para iniciar o frontend, mas recomendado para banco e Redis.
5. Se instalar o Docker, abra o Docker Desktop e aguarde o serviço iniciar.
6. Abra http://localhost:3000.

O winget (App Installer da Microsoft) é necessário para a instalação automática. O Windows pode solicitar autorização administrativa. O instalador não foi testado no Windows.

## Motion Zoom
O efeito aparece na biblioteca de efeitos. Arraste para uma faixa de efeito sobre um vídeo ou imagem. Ajuste direção, intensidade, duração, centro e desfoque. O desfoque é uma aproximação gaussiana, não o Sapphire original. O efeito é aplicado aos vídeos/imagens sobrepostos, não a toda a composição. A miniatura ainda não tem prévia dedicada.

## Estado
Implementação experimental, não testada em navegador nem no Windows. O instalador baixa o código oficial em vez de armazenar uma cópia neste repositório. A compatibilidade pode mudar com atualizações do OpenCut. Licença do OpenCut: MIT.
