/**
 * @fileoverview import from layer only throw public api
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------
const { isPathRelative } = require('../helpers/index');
const micromatch = require('micromatch');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: `problem`, // `problem`, `suggestion`, or `layout`
        docs: {
            description: 'import from layer only throw public api',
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
                    testFilesPatterns: {
                        type: 'array',
                    },
                },
            },
        ], // Add a schema if the rule has options
        messages: {
            publicApi: 'Абсолютный импорт разрешен только из Public API (index.ts)',
            testingPublicApi: 'Тестовые данные необходимо импортировать из publicApi/testing.ts',
        }, // Add messageId and message
    },

    create(context) {
        const { alias = '', testFilesPatterns = [] } = context.options[0] ?? {};

        const checkingLayers = {
            entities: 'entities',
            features: 'features',
            widgets: 'widgets',
            pages: 'pages',
        };

        return {
            ImportDeclaration(node) {
                const value = node.source.value;
                const importTo = alias ? value.replace(`${alias}/`, '') : value;

                if (isPathRelative(importTo)) {
                    return;
                }

                const segments = importTo.split('/');

                const layer = segments[0];
                const slice = segments[1];

                if (!checkingLayers[layer]) {
                    return;
                }
                const isImportNotFromPublicApi = segments.length > 2;
                const isTestingPublicApi = segments[2] === 'testing' && segments.length < 4;

                if (isImportNotFromPublicApi && !isTestingPublicApi) {
                    context.report({
                        node,
                        messageId: 'publicApi',
                        fix: (fixer) => {
                            return fixer.replaceText(
                                node.source,
                                `'${alias && alias + '/'}${layer}/${slice}'`,
                            );
                        },
                    });
                }
                if (isTestingPublicApi) {
                    const currentFilePath = context.filename;
                    const isCurrentFileTesting = testFilesPatterns.some((pattern) =>
                        micromatch.isMatch(currentFilePath, pattern),
                    );
                    if (!isCurrentFileTesting) {
                        context.report({ node, messageId: 'testingPublicApi' });
                    }
                }
            },
        };
    },
};
