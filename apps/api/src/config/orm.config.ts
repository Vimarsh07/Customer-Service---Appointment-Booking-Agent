import { DataSourceOptions } from 'typeorm';
import { User } from '../entities/user.entity';
import { Package } from '../entities/package.entity';
import { Entitlement } from '../entities/entitlement.entity';
import { Appointment } from '../entities/appointment.entity';

const cfg: DataSourceOptions = {
  type: 'mssql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 1433),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: { encrypt: process.env.DB_ENCRYPT === 'true' },
  synchronize: true, // for dev only
  entities: [User, Package, Entitlement, Appointment],
  migrations: [],
};
export default cfg;
