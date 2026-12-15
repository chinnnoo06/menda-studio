import { CreationAttributes, Transaction } from "sequelize"
import CompanyBranding from "../../models/company/CompanyBranding"

export class CompanyBrandingRepository {

    static async create(data: CreationAttributes<CompanyBranding>, transaction?: Transaction) {
        return CompanyBranding.create(data, { transaction })
    }

}
