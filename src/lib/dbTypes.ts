/**
 * Row types for the Supabase tables the admin and client portal use, written by
 * hand from what the code reads and writes. Anything the database may leave
 * empty is optional. To check them against the real schema:
 * npx supabase gen types typescript --project-id <id>
 */


export interface BaseRow {
  id: string
  created_at: string
  updated_at?: string
}

export interface ProjectChildRow extends BaseRow {
  project_id?: string | null
}

/** A submission from the public website's contact form. */
export interface InquiryRow extends BaseRow {
  first_name?: string
  last_name?: string
  email?: string
  project_type?: string
  description?: string | null
}

export interface ClientRow extends BaseRow {
  company: string
  contact?: string
  email?: string
  phone?: string
  location?: string
  website?: string
  industry?: string
  contract_value?: number
  status: string
  tier?: string
  // Shown when filled in, but no admin form sets these.
  renewal_date?: string
}

export interface ProjectRow extends BaseRow {
  name: string
  client_id?: string | null
  client_name?: string | null
  client_email?: string | null
  description?: string
  status: string
  stage: string
  progress?: number
  health?: string
  due_date?: string | null
  access_code?: string | null
  contract_value?: number
  total_amount?: number
  /** Founder id to percent. */
  revenue_splits?: Record<string, number>
  // Joined relations (present when fetched with nested select)
  clients?: ClientRow | null
  milestones?: MilestoneRow[]
  payments?: PaymentRow[]
  approvals?: ApprovalRow[]
  gallery?: GalleryItemRow[]
  documents?: DocumentRow[]
  meetings?: MeetingRow[]
  deployments?: DeploymentRow[]
  activities?: ActivityRow[]
  announcements?: AnnouncementRow[]
  feedback?: FeedbackRow[]
  project_team?: ProjectTeamRow[]
}

export interface MilestoneRow extends ProjectChildRow {
  name: string
  title?: string
  description?: string
  status: string
  due_date?: string | null
  // Shown when filled in, but no admin form sets these.
  phase?: string
  date_range?: string
  date?: string
  deliverables?: string[]
}

export interface PaymentRow extends ProjectChildRow {
  amount: number
  status: string
  invoice_number?: string
  description?: string
  due_date?: string | null
  paid_at?: string | null
  projects?: ProjectRow | null
  // Shown when filled in, but no admin form sets these.
  for?: string
}

export interface InvoiceRow extends ProjectChildRow {
  invoice_number: string
  client_name: string
  amount: number
  status: string
  reason?: string
  issued_date?: string
  due_date?: string | null
  paid_date?: string | null
  projects?: { id: string; name: string } | null
}

export interface ExpenseRow extends ProjectChildRow {
  label: string
  category: string
  amount: number
  expense_date: string
  notes?: string
  subscription_id?: string | null
  founder_id?: string | null
  subscriptions?: { name: string } | null
  team_members?: TeamMemberRow | null
}

export interface SubscriptionRow extends BaseRow {
  name: string
  category: string
  monthly_cost?: number
  yearly_cost?: number
  billing_cycle: string
  renewal_date?: string | null
  owner?: string
  status: string
  priority: string
  notes?: string
}

export interface ApprovalRow extends ProjectChildRow {
  title: string
  type: string
  description?: string
  status: string
  projects?: { name: string } | null
  // Shown when filled in, but no admin form sets these.
  desc?: string
}

export interface GalleryItemRow extends ProjectChildRow {
  title?: string
  image_url: string
  week_label?: string
}

export interface DocumentRow extends ProjectChildRow {
  title: string
  type: string
  category?: string
  file_url?: string
  is_deliverable?: boolean
  uploaded_at?: string
  // Shown when filled in, but no admin form sets these.
  name?: string
  version?: string
}

export interface MeetingRow extends ProjectChildRow {
  title: string
  medium?: string
  meeting_date: string
  meeting_time?: string
  link?: string
  // Shown when filled in, but no admin form sets these.
  time?: string
  notes?: string
  recording_url?: string
  recording?: string
}

export interface DeploymentRow extends ProjectChildRow {
  environment: string
  version?: string
  status: string
  url?: string
  deployed_at?: string
  // Shown when filled in, but no admin form sets these.
  env?: string
}

export interface ActivityRow extends ProjectChildRow {
  type: string
  actor_name: string
  action_text: string
}

export interface AnnouncementRow extends ProjectChildRow {
  title: string
  body?: string
  tone: string
  is_active?: boolean
}

export interface FeedbackRow extends ProjectChildRow {
  title: string
  type: string
  description?: string
  status: string
  priority?: string
  submitted_at?: string
}

export interface LeadRow extends BaseRow {
  company: string
  contact: string
  stage: string
  source?: string
  owner?: string | null
  value?: number
  probability?: number
  priority?: string
  quality_score?: number
  last_contact?: string | null
  next_followup_at?: string | null
  sla_due_at?: string | null
}

export interface TaskRow extends BaseRow {
  title: string
  description?: string
  type: string
  status: string
  priority?: string
  assignee?: string
  related_client_id?: string | null
  related_lead_id?: string | null
  due_date?: string | null
  sla_due_at?: string | null
}

export interface CampaignRow extends BaseRow {
  name: string
  channel?: string
  status: string
  budget?: number
  leads_generated?: number
  conversion_rate?: number
  start_date?: string | null
  end_date?: string | null
}

export interface MarketingTaskRow extends BaseRow {
  title: string
  platform?: string
  status: string
  owner?: string
  due_date?: string | null
  campaign_id?: string | null
  campaigns?: { name: string } | null
}

export interface RoadmapItemRow extends BaseRow {
  type: string
  title: string
  description?: string
  status: string
  target_quarter?: string
  department?: string
}

export interface AdminUserRow extends BaseRow {
  email: string
  role: string
}

export interface TeamMemberRow extends BaseRow {
  name: string
  initials: string
  email?: string | null
  role: string
  title?: string | null
  department?: string | null
  bio?: string
  skills?: string[]
  avatar_url?: string
  image_url?: string
  accent_color?: string
  monthly_salary?: number
  manager_id?: string | null
  is_active?: boolean
  // Joined relations
  manager?: { id: string; name?: string; initials?: string } | null
  project_team?: ProjectTeamRow[]
  // Shown when filled in, but no admin form sets these.
  expertise?: string[]
  description?: string
}

export interface ProjectTeamRow extends BaseRow {
  project_id?: string
  role_on_project?: string
  team_members?: TeamMemberRow | null
  projects?: ProjectRow | null
}

export type AssignedTeamMember = TeamMemberRow & {
  assignment_id: string
  role_on_project?: string
}
