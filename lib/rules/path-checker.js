/**
 * @fileoverview fsd architecture path checker
 * @author wendsew
 */
'use strict';
//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------
const { isPathRelative, getNormalizedCurrentFilePath } = require('../helpers/index');
const path = require('path');
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: 'problem', // `problem`, `suggestion`, or `layout`
        docs: {
            description: 'fsd architecture path checker',
            recommended: false,
            url: null, // URL to the documentation page for this rule
        },
        fixable: 'code', // Or `code` or `whitespace`
        schema: [
            {
                type: 'object',
                properties: {
                    alias: {
                        type: 'string',
                    },
                },
            },
        ], // Add a schema if the rule has options
        messages: { preferRelative: 'В рамках одного слайса пути дожны быть относительными!' }, // Add messageId and message
    },

    create(context) {
        const alias = context.options[0]?.alias ?? '';
        return {
            ImportDeclaration(node) {
                const value = node.source.value;
                // example src/entities/Article
                const importTo = alias ? value.replace(`${alias}/`, '') : value;
                //example C:/Users/wendsew/project/src/entities/Article
                const fromFilename = context.filename;

                if (shouldBeRelative(fromFilename, importTo)) {
                    context.report({
                        node,
                        messageId: 'preferRelative',
                        fix: (fixer) => {
                            const normalizedPath = getNormalizedCurrentFilePath(fromFilename)
                                .split('/')
                                .slice(0, -1)
                                .join('/');
                            let relativePath = path
                                .relative(normalizedPath, importTo)
                                .split(/\\|\//)
                                .join('/');

                            if (!relativePath.startsWith('.')) {
                                relativePath = './' + relativePath;
                            }
                            return fixer.replaceText(node.source, `'${relativePath}'`);
                        },
                    });
                }
            },
        };
    },
};

const layers = {
    shared: 'shared',
    entities: 'entities',
    features: 'features',
    widgets: 'widgets',
    pages: 'pages',
};

function shouldBeRelative(from, to) {
    if (isPathRelative(to)) {
        return false;
    }
    const toArray = to.split('/');
    const toLayer = toArray[0];
    const toSlice = toArray[1];

    if (!toLayer || !toSlice || !layers[toLayer]) {
        return false;
    }
    const fromArray = getNormalizedCurrentFilePath(from).split('/');
    const fromLayer = fromArray[0];
    const fromSlice = fromArray[1];

    if (!fromLayer || !fromSlice || !layers[fromLayer]) {
        return false;
    }

    return fromLayer === toLayer && fromSlice === toSlice;
}
