import { Sequelize } from 'sequelize-typescript';
import { DATABASE_URL, IS_PROD } from './env';

if (!DATABASE_URL) {
    throw new Error("DATABASE_URL no definida");
}

// Neon (y cualquier base remota) exige SSL; una base local no lo trae
const IS_LOCAL_DB = /@(localhost|127\.0\.0\.1)(:|\/)/.test(DATABASE_URL)

const db = new Sequelize(DATABASE_URL, {
    logging: false,
    ...(!IS_LOCAL_DB && { dialectOptions: { ssl: { require: true, rejectUnauthorized: true } } }),
    models: [
        IS_PROD
            ? __dirname + '/../models/**/*.js'
            : __dirname + '/../models/**/*.ts'
    ]
});

export const fn = Sequelize.fn.bind(Sequelize) as typeof Sequelize.fn;
export const literal = Sequelize.literal.bind(Sequelize) as typeof Sequelize.literal;
export const col = Sequelize.col.bind(Sequelize) as typeof Sequelize.col;
export { Sequelize };
export default db;
