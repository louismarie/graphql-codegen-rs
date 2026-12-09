import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: 'operations.graphql',
  config: {
    scalars: {
      DateTime: 'string',
    },
  },
  generates: {
    'out/types.ts': {
      plugins: [
        { add: { content: '/* eslint-disable */' } },
        'typescript',
      ],
    },
    'out/operations.ts': {
      plugins: [
        { add: { content: '/* eslint-disable */' } },
        'typescript-operations',
      ],
    },
  },
} satisfies CodegenConfig;

export default config;
