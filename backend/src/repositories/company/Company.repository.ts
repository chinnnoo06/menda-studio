import { CreationAttributes, Op, Transaction, WhereOptions } from "sequelize"
import Company from "../../models/company/Company"
import CompanyBranding from "../../models/company/CompanyBranding"
import DataSource from "../../models/company/DataSource"
import ConversionDefinition from "../../models/company/ConversionDefinition"
import SiteSection from "../../models/company/SiteSection"
import { TCompanyForAdminQuery, TCompanyInListQuery } from "../../types/company/company.types"

const getSuspendedWhere = (isSuspended?: boolean): WhereOptions<Company> =>
    isSuspended === undefined ? {} : { isSuspended }

export class CompanyRepository {

    static async create(data: CreationAttributes<Company>, transaction?: Transaction) {
        return Company.create(data, { transaction })
    }

    static async findById(id: Company['id']) {
        return Company.findByPk(id)
    }

    static async getCompaniesQuery(limit: number, cursor?: number, isSuspended?: boolean): Promise<TCompanyInListQuery[]> {
        const companies = await Company.findAll({
            where: {
                ...getSuspendedWhere(isSuspended),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'name', 'domain', 'plan', 'hasBlog', 'isSuspended', 'createdAt'],
            order: [['id', 'DESC']],
            limit
        })

        return companies.map(company => company.get({ plain: true })) as unknown as TCompanyInListQuery[]
    }

    static async countCompanies(isSuspended?: boolean) {
        return Company.count({ where: getSuspendedWhere(isSuspended) })
    }

    static async getCompanyForAdminQuery(id: Company['id']): Promise<TCompanyForAdminQuery | null> {
        const company = await Company.findByPk(id, {
            attributes: ['id', 'name', 'domain', 'plan', 'hasBlog', 'isSuspended', 'suspensionReason', 'createdAt'],
            include: [{
                model: CompanyBranding,
                as: 'branding',
                attributes: ['logoLight', 'logoDark', 'primaryColor', 'secondaryColor', 'accentColor']
            }, {
                model: DataSource,
                as: 'dataSources',
                attributes: ['id', 'type', 'identifier', 'status', 'lastError', 'lastTestedAt']
            }, {
                model: ConversionDefinition,
                as: 'conversionDefinitions',
                attributes: ['id', 'channel', 'label', 'source', 'rule', 'isActive']
            }, {
                model: SiteSection,
                as: 'siteSections',
                attributes: ['id', 'name', 'pathPrefix', 'sortOrder', 'countsAsInterest']
            }],
            order: [[{ model: SiteSection, as: 'siteSections' }, 'sortOrder', 'ASC']]
        })

        return company ? company.get({ plain: true }) as unknown as TCompanyForAdminQuery : null
    }

    static async suspend(id: Company['id'], reason: Company['suspensionReason']) {
        const [affectedRows] = await Company.update(
            { isSuspended: true, suspensionReason: reason },
            { where: { id, isSuspended: false } }
        )
        return affectedRows
    }

    static async reactivate(id: Company['id']) {
        const [affectedRows] = await Company.update(
            { isSuspended: false, suspensionReason: null },
            { where: { id, isSuspended: true } }
        )
        return affectedRows
    }

}
