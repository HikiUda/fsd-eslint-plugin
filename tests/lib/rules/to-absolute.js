/**
 * @fileoverview convert relative path to absolute path
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require('../../../lib/rules/to-absolute'),
    RuleTester = require('eslint').RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();
ruleTester.run('to-absolute', rule, {
    valid: [
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from 'shared/Article/model/slices/addCommentFormSlice'",
        },
        {
            code: "import { addCommentFormActions, addCommentFormReducer } from '@model/shared/Article/model/slices/addCommentFormSlice'",
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\config\\router\\const\\const.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '../types/types.ts'",
            options: [
                {
                    absoluteDir: ['types', 'const'],
                },
            ],
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\config\\router\\const.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from './types/types.ts'",
            options: [
                {
                    absoluteDir: ['types', 'const'],
                },
            ],
        },
    ],

    invalid: [
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\ui\\ui\\ui\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '../../../../shared/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from 'shared/Article/model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'toAbsolute' }],
            options: [
                {
                    absoluteDir: ['shared'],
                },
            ],
        },
        {
            filename: 'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from './shared/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from 'shared/Article/model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'toAbsolute' }],
            options: [{ absoluteDir: ['shared'] }],
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\ui\\ui\\ui\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '../../../../shared/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from '@model/shared/Article/model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'toAbsolute' }],
            options: [
                {
                    alias: '@model',
                    absoluteDir: ['shared'],
                },
            ],
        },
        {
            filename: 'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from './shared/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from '@model/shared/Article/model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'toAbsolute' }],
            options: [
                {
                    alias: '@model',
                    absoluteDir: ['shared'],
                },
            ],
        },
    ],
});
