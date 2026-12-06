# Changelog
- 2026-12-06 CSV dedupe: download keeps the input delimiter (tab/semicolon) and extension, and adds a UTF-8 BOM when the data has non-ASCII so Excel shows accents correctly. Reason: cleaned files were silently converted and garbled in Excel.
