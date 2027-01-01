---
"editkit": patch
---

Apply multi-line SEARCH/REPLACE blocks that lost their indentation. They failed with `search-not-found` unless a blank line followed the matched code. Re-indented edits also keep a blank first line and the file's final newline.
