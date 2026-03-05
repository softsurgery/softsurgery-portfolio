import { cn } from '@/lib/utils'

interface KPIEntryProps {
  className?: string
  title: string
  icon?: React.ReactNode
  value?: string | number
  unit: string
  textColor?: string
}

export const KPIEntry = ({ className, title, icon, value, unit, textColor }: KPIEntryProps) => {
  return (
    <div
      className={cn(
        'flex flex-row justify-between items-center p-6 bg-muted rounded-lg border',
        className,
      )}
    >
      <div>
        <div className="flex items-center gap-3 mb-2">
          {icon}
          <p className={cn('text-lg font-semibold', textColor)}>{title}</p>
        </div>
        <p className="text-sm">{unit}</p>
      </div>
      <p className={cn('text-3xl font-bold', textColor)}>{value}</p>
    </div>
  )
}
