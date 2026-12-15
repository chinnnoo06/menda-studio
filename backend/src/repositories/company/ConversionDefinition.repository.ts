import { CreationAttributes, Transaction } from "sequelize"
import ConversionDefinition from "../../models/company/ConversionDefinition"
import { ConversionSource } from "../../types/enums/company/conversionDefinition.enums"

export class ConversionDefinitionRepository {

    static async bulkCreate(data: CreationAttributes<ConversionDefinition>[], transaction?: Transaction) {
        return ConversionDefinition.bulkCreate(data, { transaction })
    }

    static async findByIdAndCompany(id: ConversionDefinition['id'], companyId: ConversionDefinition['companyId']) {
        return ConversionDefinition.findOne({ where: { id, companyId } })
    }

    static async findActiveByCompanyAndSource(companyId: ConversionDefinition['companyId'], source: ConversionSource) {
        return ConversionDefinition.findAll({
            where: { companyId, source, isActive: true },
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            order: [['id', 'ASC']]
        })
    }

}
