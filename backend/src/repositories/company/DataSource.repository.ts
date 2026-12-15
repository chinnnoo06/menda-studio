import { CreationAttributes, Transaction } from "sequelize"
import DataSource from "../../models/company/DataSource"
import { DataSourceType } from "../../types/enums/company/dataSource.enums"

export class DataSourceRepository {

    static async bulkCreate(data: CreationAttributes<DataSource>[], transaction?: Transaction) {
        return DataSource.bulkCreate(data, { transaction })
    }

    static async findByCompanyId(companyId: DataSource['companyId']) {
        return DataSource.findAll({ where: { companyId } })
    }

    static async findByCompanyAndType(companyId: DataSource['companyId'], type: DataSourceType) {
        return DataSource.findOne({ where: { companyId, type } })
    }

}
