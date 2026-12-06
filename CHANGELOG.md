# Changelog
- 2026-12-06 CSV dedupe: download keeps the input delimiter (tab/semicolon) and extension, and adds a UTF-8 BOM when the data has non-ASCII so Excel shows accents correctly. Reason: cleaned files were silently converted and garbled in Excel.
- 2026-12-06 PDF to text: lines now split on baseline changes and gaps between words get a space (pdftext.js, tested), instead of relying only on pdf.js end-of-line flags; copy button falls back to execCommand when the clipboard API is blocked. Reason: text from invoices/tables ran together.
