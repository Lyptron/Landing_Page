'use client'
import { useState } from 'react'
import { insertClient, insertProject } from '@/lib/db'
import type { ClientRow, ProjectRow } from '@/lib/dbTypes'
import { accessCodeProblem, newAccessCode, normalizeAccessCode } from '@/lib/accessCode'
import { PROJECT_STAGES } from '@/lib/options'
import Modal, { ModalInput, ModalSelect } from '@/components/ui/Modal'

interface FormProps {
  /** The stage picked when the form opens. */
  stage?: string
  clients: ClientRow[]
  onClientAdded: (client: ClientRow) => void
  onCreated: (project: ProjectRow) => void
  onClose: () => void
}

/** Creates a project for an existing client, or registers the client on the way. */
export default function NewProjectModal({ open, ...form }: FormProps & { open: boolean }) {
  return (
    <Modal open={open} onClose={form.onClose} title="New Project" subtitle="Create a project, link its client, and set the portal access code.">
      {/* Unmounts when the modal closes, so it always opens empty. */}
      <NewProjectForm {...form} />
    </Modal>
  )
}

const EMPTY_CLIENT = { company: '', contact: '', email: '' }

function NewProjectForm({ stage: firstStage = PROJECT_STAGES[0], clients, onClientAdded, onCreated, onClose }: FormProps) {
  const [name, setName] = useState('')
  const [clientId, setClientId] = useState('')
  const [isNewClient, setIsNewClient] = useState(false)
  const [newClient, setNewClient] = useState(EMPTY_CLIENT)
  const [code, setCode] = useState(() => normalizeAccessCode(newAccessCode()))
  const [description, setDescription] = useState('')
  const [stage, setStage] = useState(firstStage)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const ready = name.trim() && (isNewClient ? newClient.company.trim() && newClient.contact.trim() : clientId)

  async function create() {
    const codeProblem = accessCodeProblem(code)
    if (codeProblem) return setError(codeProblem)
    setSaving(true)
    setError('')

    let client = clients.find((c) => c.id === clientId)
    if (isNewClient) {
      const added = await insertClient(newClient)
      if (added.error) {
        setError(`Could not create the client: ${added.error.message}`)
        return setSaving(false)
      }
      client = added.data as ClientRow
      onClientAdded(client)
      // If the project fails below, trying again must not register the client twice.
      setClientId(client.id)
      setIsNewClient(false)
    }

    const { data, error: projectError } = await insertProject({
      name,
      client_id: client?.id,
      client_name: client?.company,
      client_email: client?.email || undefined,
      status: 'starting',
      progress: 0,
      description: description || undefined,
      access_code: code || newAccessCode(),
      stage,
    })
    setSaving(false)
    if (projectError) return setError(`Could not create the project: ${projectError.message}`)
    onCreated(data)
    onClose()
  }

  const linkStyle = { color: 'var(--cp-cyan)', background: 'transparent', border: 'none' }

  return (
    <div className="flex flex-col gap-4">
      <ModalInput label="Project Name" value={name} onChange={setName} placeholder="e.g. Nirman" required />

      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label htmlFor="new-project-client" className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cp-text-muted)' }}>
            Client <span style={{ color: 'var(--cp-red)' }}>*</span>
          </label>
          <button
            type="button"
            onClick={() => { setIsNewClient(!isNewClient); setClientId(''); setNewClient(EMPTY_CLIENT) }}
            className="text-[11px] cursor-pointer"
            style={linkStyle}
          >
            {isNewClient ? '— Select Existing' : '+ Register New Client'}
          </button>
        </div>

        {isNewClient ? (
          <div className="flex flex-col gap-3 p-3.5 rounded-xl border border-(--cp-border-soft)" style={{ background: 'var(--cp-bg-soft)' }}>
            <ModalInput label="Client Company" value={newClient.company} onChange={(company) => setNewClient({ ...newClient, company })} placeholder="Acme Corp" required />
            <ModalInput label="Contact Person" value={newClient.contact} onChange={(contact) => setNewClient({ ...newClient, contact })} placeholder="John Doe" required />
            <ModalInput label="Client Email" value={newClient.email} onChange={(email) => setNewClient({ ...newClient, email })} placeholder="contact@acme.com" type="email" />
          </div>
        ) : clients.length === 0 ? (
          <div className="px-4 py-3 rounded-xl text-[12.5px]" style={{ background: 'var(--cp-bg-soft)', border: '1px solid var(--cp-border)', color: 'var(--cp-text-muted)' }}>
            No clients yet —{' '}
            <button type="button" onClick={() => setIsNewClient(true)} className="underline cursor-pointer" style={{ ...linkStyle, padding: 0 }}>register a client first</button>.
          </div>
        ) : (
          <select
            id="new-project-client"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="px-4 py-3 rounded-xl text-[13px] outline-none appearance-none cursor-pointer [&>option]:bg-(--cp-bg-elevated) [&>option]:text-(--cp-text) w-full"
            style={{ background: 'var(--cp-bg-soft)', border: '1px solid var(--cp-border)', color: 'var(--cp-text)' }}
          >
            <option value="">— Select a client —</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.company}{c.email ? ` · ${c.email}` : ''}</option>)}
          </select>
        )}
      </div>

      <ModalInput label="Access Code" value={code} onChange={(v) => setCode(normalizeAccessCode(v))} placeholder="Leave empty for a random code" />
      <ModalInput label="Description" value={description} onChange={setDescription} placeholder="Brief project description…" />
      <ModalSelect label="Initial Stage" value={stage} onChange={setStage} options={PROJECT_STAGES.map((s) => ({ value: s, label: s }))} />

      {error && <p role="alert" className="text-[12px]" style={{ color: 'var(--cp-red)' }}>{error}</p>}

      <div className="flex justify-end gap-3 pt-4" style={{ borderTop: '1px solid var(--cp-border-soft)' }}>
        <button onClick={onClose} className="px-4 py-2 rounded-xl text-[12px] font-medium transition-colors text-(--cp-text-muted) hover:text-(--cp-text)">Cancel</button>
        <button
          onClick={create}
          disabled={saving || !ready}
          className="px-5 py-2 font-medium text-[12px] rounded-xl transition-colors disabled:opacity-30 cursor-pointer"
          style={{ background: 'var(--cp-cyan-soft)', color: 'var(--cp-cyan)', border: '1px solid var(--cp-cyan-border)' }}
        >
          {saving ? 'Creating…' : 'Create Project'}
        </button>
      </div>
    </div>
  )
}
