'use client'

import { Upload } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ImportProjectButton() {
  const router = useRouter()
  return <label className="button button-secondary import-button" title="导入项目 ZIP"><Upload size={15} /><span>导入项目</span><input type="file" aria-label="导入项目 ZIP" accept=".zip,application/zip" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; const form = new FormData(); form.set('file', file); const response = await fetch('/api/import', { method: 'POST', body: form }); const body = await response.json(); if (!response.ok) return window.alert(body.error?.message || '导入失败'); router.push(`/projects/${body.data.id}`) }} /></label>
}
