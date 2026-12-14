# EMDUR
Controle de estoque, cautelas e fichas em PHP e MySQL.

Use emdur/schema.sql somente para uma instalação vazia. Os cadastros da EMDUR ficam fora do Git. Nunca reimporte o SQL durante uma atualização.

Mantenha emdur/ fora da raiz pública. Disponibilize somente public_html/emdur/ via HTTPS. Crie emdur/config.php a partir do exemplo no servidor. Agende emdur/backup.php diariamente pelo PHP CLI e confira o painel. Guarde uma cópia externa protegida.

Antes de atualizar, verifique o backup e teste a versão em homologação. Preserve config.php, copias/ e o banco existente. Este repositório não publica automaticamente na hospedagem.
