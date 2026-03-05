import React from 'react'
import { Certification } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'

interface CertificationEntryProps {
  cert: Certification
}

export const CertificationEntry = ({ cert }: CertificationEntryProps) => {
  return (
    <div className="p-6 hover:border-green-400 transition-colors bg-card border rounded-lg">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-green-400 mb-1">{cert.title}</h3>
          <p className="text-orange-400 font-medium text-sm">{cert.issuer}</p>
        </div>
        <Badge
          variant="outline"
          className={`${
            cert.active ? 'border-green-400 text-green-400' : 'border-gray-400'
          } text-xs`}
        >
          {cert.active ? 'Active' : 'Inactive'}
        </Badge>
      </div>
      <div className="space-y-1 mt-4">
        <p className="text-xs">
          Issued: {format(cert.issued ? new Date(cert.issued) : new Date(), 'MMM yyyy')}
        </p>
        <p className="text-xs font-mono">ID: {cert.issuerId}</p>
      </div>
    </div>
  )
}
