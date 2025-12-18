/**
 * @fileoverview fsd architecture path checker
 * @author wendsew
 */
'use strict';

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require('../../../lib/rules/path-checker'),
    RuleTester = require('eslint').RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();
ruleTester.run('path-checker', rule, {
    valid: [
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\Article\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '../../model/slices/addCommentFormSlice'",
            errors: [],
        },
    ],

    invalid: [
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\Article\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from '@/entities/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from './model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'preferRelative' }],
            options: [
                {
                    alias: '@',
                },
            ],
        },
        {
            filename:
                'C:\\Users\\tim\\Desktop\\javascript\\production_project\\src\\entities\\Article\\index.ts',
            code: "import { addCommentFormActions, addCommentFormReducer } from 'entities/Article/model/slices/addCommentFormSlice'",
            output: "import { addCommentFormActions, addCommentFormReducer } from './model/slices/addCommentFormSlice'",
            errors: [{ messageId: 'preferRelative' }],
        },
    ],
});
