import { Router } from 'express'
import { postLead, getLeads, patchLeadStatus } from '../controllers/leadsController.js'
import requireAuth from '../middleware/requireAuth.js'

const router = Router()

router.post('/', postLead)
router.get('/', requireAuth, getLeads)
router.patch('/:id/status', requireAuth, patchLeadStatus)

export default router
