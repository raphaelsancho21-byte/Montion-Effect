# Motion Effects — OpenCut local

Este projeto baixa o OpenCut Classic e aplica o Motion Zoom ao código local.

## Windows
1. Instale Git e Bun.
2. Baixe e extraia o ZIP completo deste repositório.
3. Execute `iniciar.bat`.
4. Abra http://localhost:3000.

## Motion Zoom
O efeito aparece na biblioteca de efeitos. Arraste para uma faixa de efeito sobre um vídeo ou imagem. Ajuste direção, intensidade, duração, centro e desfoque. O desfoque é uma aproximação gaussiana, não o Sapphire original. O efeito é aplicado aos vídeos/imagens sobrepostos, não a toda a composição. A miniatura ainda não tem prévia dedicada.

## Estado
Implementação experimental, não testada em navegador nem no Windows. O instalador baixa o código oficial em vez de armazenar uma cópia neste repositório. A compatibilidade pode mudar com atualizações do OpenCut. Docker é opcional para o frontend, mas necessário para banco e Redis. Licença do OpenCut: MIT.
