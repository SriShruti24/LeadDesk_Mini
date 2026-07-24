import AppError from '../utils/AppError.js'
import { validateLeadInput, validateStatusInput } from '../utils/validators.js'
import * as leadsService from '../services/leadsService.js'

export async function postLead(req, res) {
  const { valid, errors, data } = validateLeadInput(req.body ?? {})
  if (!valid) {
    throw new AppError(400, 'Validation failed.', errors)
  }

  const lead = await leadsService.createLead(data)
  res.status(201).json({ data: lead })
}

export async function getLeads(req, res) {
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : ''
  const leads = await leadsService.listLeads({ search })
  res.json({ data: leads })
}

export async function patchLeadStatus(req, res) {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'Invalid lead id.')
  }

  const { valid, errors, data } = validateStatusInput(req.body ?? {})
  if (!valid) {
    throw new AppError(400, 'Validation failed.', errors)
  }

  const lead = await leadsService.updateLeadStatus(id, data.status)
  if (!lead) {
    throw new AppError(404, 'Lead not found.')
  }

  res.json({ data: lead })
}
