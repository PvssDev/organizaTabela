# Tabelas de Rotina

Estrutura automática de acompanhamento:
- `diario/YYYY-MM-DD.md`: você marca suas caixas do dia a dia.
- `semanal/YYYY-Www.md`: gerado/atualizado automaticamente a partir dos diários.
- `mensal/YYYY-MM.md`: gerado/atualizado automaticamente a partir dos semanais.

Para atualizar os resumos semanal e mensal após marcar os diários, rode:
```powershell
python scripts/sync.py
```
