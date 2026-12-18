import { cn } from '@/lib/utils'

type Availability = 'available' | 'reserved' | 'sold'

const LABELS: Record<Availability, string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
}

export function AvailabilityMark({
  value,
  className,
}: {
  value: Availability
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-2 rounded-full',
          value === 'available' && 'border border-foreground/40',
          value === 'reserved' && 'bg-dot/40',
          value === 'sold' && 'bg-dot',
        )}
      />
      {LABELS[value]}
    </span>
  )
}
