// Pruebas unitarias del núcleo de jornada (funciones puras, sin base de datos).
// @swc/jest compila con el mismo .swcrc que usa `pnpm dev` (decoradores incluidos); no revisa tipos (eso lo hace tsc)
/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    testMatch: ['**/*.test.ts'],
    transform: {
        '^.+\.ts$': '@swc/jest'
    }
}
