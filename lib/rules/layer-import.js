/**
 * @fileoverview Import only from bottom to top
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------
const micromatch = require('micromatch');
const { isPathRelative, getNormalizedCurrentFilePath } = require('../helpers/index');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: `problem`, // `problem`, `suggestion`, or `layout`
        docs: {
            description: 'Import only from bottom to top',
            recommended: false,
            url: null, // URL to the documentation page for this rule
        },
        fixable: null, // Or `code` or `whitespace`
        schema: [
            {
                type: 'object',
                properties: {
                    alias: {
                        type: 'string',
                    },
                    ignoreImportPatterns: {
                        type: 'array',
                    },
                },
            },
        ], // Add a schema if the rule has options
        messages: {
            layerImport:
                'Слой может импортировать в себя только нижележащие слои (shared, entities, features, widgets, pages, app)',
        }, // Add messageId and message
    },

    create(context) {
        const layers = {
            app: ['pages', 'widgets', 'features', 'shared', 'entities'],
            pages: ['widgets', 'features', 'shared', 'entities'],
            widgets: ['features', 'shared', 'entities'],
            features: ['shared', 'entities'],
            entities: ['shared', 'entities'],
            shared: ['shared'],
        };

        const availableLayers = {
            app: 'app',
            entities: 'entities',
            features: 'features',
            shared: 'shared',
            pages: 'pages',
            widgets: 'widgets',
        };

        const { alias = '', ignoreImportPatterns = [] } = context.options[0] ?? {};

        const getCurrentFileLayer = () => {
            const currentFilePath = context.filename;

            const segments = getNormalizedCurrentFilePath(currentFilePath)?.split('/');

            return segments?.[0];
        };

        const getImportLayer = (value) => {
            const importPath = alias ? value.replace(`${alias}/`, '') : value;
            const segments = importPath?.split('/');

            return segments?.[0];
        };

        return {
            ImportDeclaration(node) {
                const importPath = node.source.value;
                const currentFileLayer = getCurrentFileLayer();
                const importLayer = getImportLayer(importPath);

                if (isPathRelative(importPath)) {
                    return;
                }

                if (!availableLayers[importLayer] || !availableLayers[currentFileLayer]) {
                    return;
                }

                const isIgnored = ignoreImportPatterns.some((pattern) => {
                    return micromatch.isMatch(importPath, pattern);
                });

                if (isIgnored) {
                    return;
                }
                if (!layers[currentFileLayer]?.includes(importLayer)) {
                    context.report({ node, messageId: 'layerImport' });
                }
            },
        };
    },
};
