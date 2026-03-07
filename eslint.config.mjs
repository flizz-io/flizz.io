import js from '@eslint/js';
import globals from 'globals';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import nextPlugin from '@next/eslint-plugin-next';

export default [
	// Base config
	{
		files: ['**/*.{js,mjs,cjs,ts,tsx,jsx}'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				ecmaVersion: 2023,
				sourceType: 'module',
				ecmaFeatures: {
					jsx: true
				},
				project: './tsconfig.json'
			},
			globals: {
				...globals.browser,
				...globals.node
			}
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
			react: reactPlugin,
			'react-hooks': reactHooksPlugin,
			'jsx-a11y': jsxA11yPlugin,
			import: importPlugin,
			'@next/next': nextPlugin
		},
		rules: {
			...js.configs.recommended.rules,
			...tsPlugin.configs.recommended.rules,
			...reactPlugin.configs.recommended.rules,
			...reactHooksPlugin.configs.recommended.rules,
			...jsxA11yPlugin.configs.recommended.rules,
			...importPlugin.configs.recommended.rules,
			...importPlugin.configs.typescript.rules,

			// Custom rules
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
			'react/no-unescaped-entities': 'warn',
			'@next/next/no-img-element': 'warn',
			'@next/next/no-html-link-for-pages': 'error',
			'@next/next/no-sync-scripts': 'error',
			'jsx-a11y/anchor-is-valid': 'off',
			'jsx-a11y/click-events-have-key-events': 'off',
			'jsx-a11y/no-static-element-interactions': 'off',
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/explicit-module-boundary-types': 'off',
			'@typescript-eslint/no-non-null-assertion': 'off',
			'@typescript-eslint/no-duplicate-enum-values': 'error',
			'@typescript-eslint/explicit-function-return-type': 'off',
			'@typescript-eslint/no-require-imports': 'error',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_' }
			],
			'@typescript-eslint/no-this-alias': [
				'error',
				{
					allowDestructuring: false,
					allowedNames: ['scope', 'self']
				}
			],
			'no-console': [
				2,
				{
					allow: ['warn', 'error']
				}
			],
			'import/no-unresolved': 'error',
			'import/order': [
				'warn',
				{
					groups: [
						['builtin', 'external'],
						'internal',
						['parent', 'sibling', 'index']
					],
					'newlines-between': 'always'
				}
			],
			'import/newline-after-import': 'warn',
			'import/no-duplicates': 'warn',
			'import/no-anonymous-default-export': [
				'error',
				{
					allowArray: false,
					allowArrowFunction: false,
					allowAnonymousClass: false,
					allowAnonymousFunction: false,
					allowCallExpression: true,
					allowNew: false,
					allowLiteral: false,
					allowObject: true
				}
			]
		},
		settings: {
			react: {
				version: 'detect'
			},
			'import/resolver': {
				typescript: {
					project: './tsconfig.json'
				}
			}
		}
	},
	{
		ignores: [
			'**/temp.js',
			'config/*',
			'**/*.config.{js,mjs,cjs}',
			'node_modules/',
			'.next/',
			'public/',
			'pnpm-lock.yaml',
			'package-lock.json',
			'dist/',
			'coverage/',
			'cache/',
			'.husky/'
		]
	}
];
