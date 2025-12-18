/**
 * @fileoverview convert relative path to absolute path
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------
const { isPathRelative, getNormalizedCurrentFilePath } = require('./../helpers/index.js');
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'convert relative path to absolute path',
            recommended: false,
            url: null,
        },
        fixable: 'code',
        schema: [
            {
                type: 'object',
                properties: {
                    alias: {
                        type: 'string',
                    },
                    absoluteDir: {
                        type: 'array',
                    },
                },
            },
        ],
        messages: { toAbsolute: 'Можно использовать абсолютный импорт.' },
    },

    create(context) {
        const { alias = '', absoluteDir = [] } = context.options[0] ?? {};
        return {
            ImportDeclaration(node) {
                const importTo = node.source.value;
                let stepsToSrc =
                    getNormalizedCurrentFilePath(context.filename)?.split('/').length - 1;
                if (!isPathRelative(importTo)) {
                    return;
                }
                let segments = importTo?.split('/');
                if (segments[0] === '.') {
                    segments = segments.slice(1);
                }
                if (segments.some((dir, ind) => absoluteDir.includes(dir) && ind === stepsToSrc)) {
                    context.report({
                        node,
                        messageId: 'toAbsolute',
                        fix: (fixer) => {
                            const pathTo = segments.filter((seg) => !seg.startsWith('.')).join('/');
                            return fixer.replaceText(
                                node.source,
                                `'${alias && alias + '/'}${pathTo}'`,
                            );
                        },
                    });
                }
            },
        };
    },
};
