# eslint-plugin-fsd-layer-import

import rule for fsd architecture

## Installation

You'll first need to install [ESLint](https://eslint.org/):

```sh
npm i eslint --save-dev
```

Next, install `eslint-plugin-fsd-layer-import`:

```sh
npm install eslint-plugin-fsd-layer-import --save-dev
```

## Usage

In your [configuration file](https://eslint.org/docs/latest/use/configure/configuration-files#configuration-file), import the plugin `eslint-plugin-fsd-layer-import` and add `fsd-layer-import` to the `plugins` key:

```js
import fsd-layer-import from "eslint-plugin-fsd-layer-import";

export default [
    {
        plugins: {
            fsd-layer-import
        }
    }
];
```


Then configure the rules you want to use under the `rules` key.

```js
import fsd-layer-import from "eslint-plugin-fsd-layer-import";

export default [
    {
        plugins: {
            fsd-layer-import
        },
        rules: {
            "fsd-layer-import/rule-name": "warn"
        }
    }
];
```



## Configurations

<!-- begin auto-generated configs list -->
TODO: Run eslint-doc-generator to generate the configs list (or delete this section if no configs are offered).
<!-- end auto-generated configs list -->



## Rules

<!-- begin auto-generated rules list -->
TODO: Run eslint-doc-generator to generate the rules list.
<!-- end auto-generated rules list -->


