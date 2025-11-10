const OFF = 'off', WARN = 'warn', ERROR = 'error';
const ALL = 'all', NONE = 'none', MULTILINE = 'only-multiline';

module.exports = {
  overrides: [
    {
      files: ['*.ts'],
      parserOptions: {
        project: ['./tsconfig.json'],
        ecmaVersion: 6,
        sourceType: 'module',
        ecmaFeatures: {
          modules: true,
        },
      },
    }
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint/eslint-plugin'],
  extends: [
    'plugin:@typescript-eslint/eslint-recommended',
    'prettier',
  ],
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: [
    'ecosystem.config.*.js',
  ],
  rules: {
    '@typescript-eslint/interface-name-prefix': OFF,
    '@typescript-eslint/explicit-function-return-type': OFF,
    '@typescript-eslint/explicit-module-boundary-types': OFF,
    '@typescript-eslint/no-explicit-any': OFF,
    '@typescript-eslint/ban-types': OFF,
    '@typescript-eslint/no-inferrable-types': OFF,
    '@typescript-eslint/no-unused-vars': [OFF, { 'vars': ALL, 'args': NONE }],
    '@typescript-eslint/semi': [ERROR],
    '@typescript-eslint/quotes': [ERROR,
      'single',
      {
        'allowTemplateLiterals': true,
      }
    ],
    'eqeqeq': [ERROR, 'smart'],
    'no-multi-spaces': ERROR,
    'no-var': ERROR,
    'ordered-imports': OFF,
    'object-literal-sort-keys': OFF,
    'no-console': OFF,
    'arrow-parens': OFF,
    'max-line-length': OFF,
    'object-literal-key-quotes': OFF,
    'interface-over-type-literal': OFF,
    'align': OFF,
    'no-multiple-empty-lines': WARN,
    'prefer-const': WARN,
    'no-use-before-define': OFF,
    'no-unexpected-multiline': ERROR,
    'dot-location': [WARN, 'property'],
    'dot-notation': OFF,
    'no-alert': ERROR,
    'no-self-compare': ERROR,
    'no-unsafe-argument': OFF,
    'no-unsafe-member-access': OFF,
    'no-unsafe-call': OFF,
    'no-unsafe-assignment': OFF,
    'no-unused-expressions': ERROR,
    'yoda': ERROR,
    'init-declarations': [OFF, 'always'],
    'no-trailing-spaces': ERROR,
    'no-plusplus': OFF,
    'comma-dangle': [ERROR, {
      'arrays': MULTILINE,
      'objects': MULTILINE,
      'imports': MULTILINE,
      'exports': MULTILINE,
      'functions': MULTILINE
    }],
    'valid-jsdoc': [ERROR, {
      'requireReturn': false,
      'requireReturnDescription': false,
      'requireParamDescription': true,
      'prefer': {
        'return': 'returns'
      }
    }],
    'accessor-pairs': [ERROR, {
      'getWithoutSet': false,
      'setWithoutGet': true
    }],
    'no-warning-comments': [WARN, {
      'terms': ['FIXME'],
      'location': 'start'
    }],
  },
};
