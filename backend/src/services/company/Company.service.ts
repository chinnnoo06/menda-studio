import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import Company from "../../models/company/Company";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import { HttpError } from "../../utils/error";
import { CompanyBrandingRepository } from "../../repositories/company/CompanyBranding.repository";
import { TCreateCompanyDto, TSuspendCompanyDto } from "../../types/company/company.dtos";
import { DataSourceRepository } from "../../repositories/company/DataSource.repository";
import { ConversionDefinitionRepository } from "../../repositories/company/ConversionDefinition.repository";
import { SiteSectionRepository } from "../../repositories/company/SiteSection.repository";
import db from "../../config/db";
import { TMulterFiles } from "../../types/multer/multer.types";
import { deleteAllUploadedFiles } from "../../utils/deleteFiles";

export class CompanyService {

    // --- Admin ---

    static async getCompanies(limit: number, cursor?: number, isSuspended?: boolean) {
        const [companiesList, totalCount] = await Promise.all([
            CompanyRepository.getCompaniesQuery(limit + 1, cursor, isSuspended),
            CompanyRepository.countCompanies(isSuspended)
        ])

        const hasMore = companiesList.length > limit

        const companies = companiesList.slice(0, limit)

        const nextCursor: number | null = hasMore ? companies[companies.length - 1].id : null

        return {
            companies,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getCompanyForAdmin(companyId: Company['id']) {
        const company = await CompanyRepository.getCompanyForAdminQuery(companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        return company
    }

    static async createCompany(data: TCreateCompanyDto, files?: TMulterFiles) {
        const t = await db.transaction()

        try {
            const company = await CompanyRepository.create({
                name: data.name,
                domain: data.domain,
                plan: data.plan,
                hasBlog: data.hasBlog
            }, t)

            await CompanyBrandingRepository.create({
                companyId: company.id,
                logoLight: files?.logoLight?.[0]?.filename ?? null,
                logoDark: files?.logoDark?.[0]?.filename ?? null,
                ...(data.branding?.primaryColor && { primaryColor: data.branding.primaryColor }),
                ...(data.branding?.secondaryColor && { secondaryColor: data.branding.secondaryColor }),
                ...(data.branding?.accentColor && { accentColor: data.branding.accentColor })
            }, t)

            await DataSourceRepository.bulkCreate((data.dataSources ?? []).map(dataSource => ({
                companyId: company.id,
                type: dataSource.type,
                identifier: dataSource.identifier
            })), t)

            await ConversionDefinitionRepository.bulkCreate((data.conversionDefinitions ?? []).map(conversion => ({
                companyId: company.id,
                channel: conversion.channel,
                label: conversion.label,
                source: conversion.source,
                rule: conversion.rule,
                isActive: conversion.isActive
            })), t)

            await SiteSectionRepository.bulkCreate((data.siteSections ?? []).map(section => ({
                companyId: company.id,
                name: section.name,
                pathPrefix: section.pathPrefix,
                sortOrder: section.sortOrder,
                countsAsInterest: section.countsAsInterest
            })), t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Ya existe una empresa con este dominio")
            throw error
        }
    }

    static async suspendCompany(company: Company, data: TSuspendCompanyDto) {
        if (company.isSuspended) throw new HttpError(409, "La empresa ya está suspendida")

        const affectedRows = await CompanyRepository.suspend(company.id, data.reason)

        if (affectedRows === 0) throw new HttpError(409, "La empresa ya está suspendida")
    }

    static async reactivateCompany(company: Company) {
        if (!company.isSuspended) throw new HttpError(409, "La empresa no está suspendida")

        const affectedRows = await CompanyRepository.reactivate(company.id)

        if (affectedRows === 0) throw new HttpError(409, "La empresa no está suspendida")
    }

}
