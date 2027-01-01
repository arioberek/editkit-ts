---
"editkit": patch
---

Insert replacement code literally. Sequences such as `$&`, `$$` and `$'` in a REPLACE body were expanded as `String.replace` patterns and corrupted the result.
