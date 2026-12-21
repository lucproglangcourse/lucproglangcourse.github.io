I'd recommend **automatic detection in both environments**, with an optional override.

### Locally

By default, the Node.js scripts derive `BOOK` from their containing directory name.

For your existing checkout:

```text
/Users/laufer/Work/writing/lucproglangcourse
                           ↓
                        proglang
```

You simply run:

```sh
make pdf
```

For a nonstandard checkout directory, you can override it explicitly:

```sh
BOOK=proglang make pdf
```

Or for the entire terminal session in fish:

```fish
set -gx BOOK proglang
```

### GitHub Actions

In `/Users/laufer/Work/writing/lucproglangcourse/.github/workflows/pdf.yml`, add an early step that derives `BOOK` from `GITHUB_REPOSITORY` and exports it through `$GITHUB_ENV`, following the existing pattern for `TYPST_FONT_PATHS`.

| `GITHUB_REPOSITORY` | Derived `BOOK` |
|---|---|
| `lucproglangcourse/lucproglangcourse.github.io` | `proglang` |
| `lucformalmethodscourse/lucformalmethodscourse.github.io` | `formalmethods` |

All subsequent steps inherit `BOOK`, including `make pdf`, PDF validation, and release publication.

### Summary

| | Local | CI |
|---|---|---|
| Default source | Project directory name | GitHub repository name |
| Explicit override | Shell environment variable | Optional GitHub Actions repository variable |
| Manual configuration required | None | None |
| Additional files required | None | None |

**I would avoid setting `BOOK` permanently in your shell configuration**, since you work on both books. Automatic detection lets you switch between repositories without changing anything.