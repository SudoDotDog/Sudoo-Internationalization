# Sudoo-Internationalization

[![Continuous Integration](https://github.com/SudoDotDog/Sudoo-Internationalization/actions/workflows/ci.yml/badge.svg)](https://github.com/SudoDotDog/Sudoo-Internationalization/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/SudoDotDog/Sudoo-Internationalization/branch/master/graph/badge.svg)](https://codecov.io/gh/SudoDotDog/Sudoo-Internationalization)
[![npm version](https://badge.fury.io/js/%40sudoo%2Finternationalization.svg)](https://badge.fury.io/js/%40sudoo%2Finternationalization)
[![downloads](https://img.shields.io/npm/dm/@sudoo/internationalization.svg)](https://www.npmjs.com/package/@sudoo/internationalization)

I18n

## Install

```sh
yarn add @sudoo/internationalization
# Or
npm install @sudoo/internationalization --save
```

## Usage

```ts
import { SudooFormat, SudooInternationalization } from "@sudoo/internationalization";
import { IETF_LOCALE } from "@sudoo/locale";

const i18n: SudooInternationalization = SudooInternationalization.create(IETF_LOCALE.ENGLISH_UNITED_STATES);
i18n.set(IETF_LOCALE.ENGLISH_UNITED_STATES, {
    simple: 'foo bar {}',
    named: 'foo bar {value}',
});

const formatter: SudooFormat = i18n.format(IETF_LOCALE.ENGLISH_UNITED_STATES);

console.log(formatter.get('simple', 2000)); // foo bar 2000
console.log(formatter.get('named', {
    value: 2000,
})); // foo bar 2000
```

## Locale matching

`getLanguageLocale` matches an exact tag from the installed `@sudoo/locale`
peer dependency before applying the language default. Matching ignores case
and accepts underscores as separators. The function preserves the region in
browser preferences with scripts or extensions. For example, `zh-Hant-HK`
selects `zh-HK` and `en-IN-u-nu-latn` selects `en-IN` when available.

Install `@sudoo/locale` 2.1.0 or later for `zh-HK`, `zh-SG`, `en-AU`, `en-IN`,
`de-DE`, `it-IT`, `pt-BR`, `pt-PT` and `es-419`. The new language defaults are
`de-DE` for `de`, `it-IT` for `it` and `pt-BR` for `pt`. Bare `es` keeps the
existing default of `es-ES`.

## Placeholder values

Each `{}` consumes the next positional value. Each `{name}` uses the named
value at every occurrence, in the order chosen by the translation. You can
mix positional values and records. When records share a key, the last record
supplies its value.

The formatter inserts values as literal text. It preserves dollar signs and
braces in the input values and leaves missing placeholders in the message.

```ts
import { fillMessage } from "@sudoo/internationalization";

fillMessage("{} {name} / {name}", 1, { name: "A $& {B}" });
// "1 A $& {B} / A $& {B}"
```

## Publish to npm

The [publish workflow](../.github/workflows/publish.yml) runs on `master`
when `package.json` changes. To retry a release, select **Publish npm package**
in GitHub Actions and run it on `master`. An existing npm version is skipped.
A registry failure stops the workflow.

After the workflow is on GitHub, configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
in the settings for `@sudoo/internationalization`. Choose GitHub Actions, owner
`SudoDotDog`, repository `Sudoo-Internationalization` and filename `publish.yml`.
Leave the environment blank and enable direct publishing with `npm publish`.
No npm token or separate dist-tag permission is needed.

The [CI workflow](../.github/workflows/ci.yml) checks the project and packs
the compiled `app/` directory. Only the publish job can request an OIDC token.
It publishes the tested archive without running package scripts.
