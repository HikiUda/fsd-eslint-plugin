/**
 * @fileoverview import from layer only throw public api
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require('../../../lib/rules/public-api-import'),
    RuleTester = require('eslint').RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();
const aliasOptions = [
    {
        alias: '@',
    },
];

ruleTester.run('public-api-imports', rule, {
    valid: [
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from '../../model/slices/addCommentFormSlice'",
            errors: [],
        },
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article'",
            errors: [],
            options: aliasOptions,
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\file.test.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article/testing'",
            errors: [],
            options: [
                {
                    alias: '@',
                    testFilesPatterns: ['**/*.test.ts', '**/*.test.tsx', '**/StoreDecorator.tsx'],
                },
            ],
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\StoreDecorator.tsx',
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article/testing'",
            errors: [],
            options: [
                {
                    alias: '@',
                    testFilesPatterns: ['**/*.test.ts', '**/*.test.tsx', '**/StoreDecorator.tsx'],
                },
            ],
        },
    ],

    invalid: [
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article/model/file.ts'",
            output: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article'",
            errors: [{ messageId: 'publicApi' }],
            options: aliasOptions,
        },
        {
            code: "import { Header } from '@/widgets/Header/ui/Header/Header'",
            output: "import { Header } from '@/widgets/Header'",
            errors: [{ messageId: 'publicApi' }],
            options: aliasOptions,
        },
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from 'widgets/Article/model/file.ts'",
            output: "import { addCommentFormActions, addCommentFormReducer } from 'widgets/Article'",
            errors: [{ messageId: 'publicApi' }],
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\forbidden.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article/testing'",
            errors: [{ messageId: 'testingPublicApi' }],
            options: [
                {
                    alias: '@',
                    testFilesPatterns: ['**/*.test.ts', '**/*.test.tsx', '**/StoreDecorator.tsx'],
                },
            ],
        },
    ],
});
