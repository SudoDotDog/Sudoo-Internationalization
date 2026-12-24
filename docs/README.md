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
