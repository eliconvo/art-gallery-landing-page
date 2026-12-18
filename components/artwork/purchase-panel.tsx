'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  CreditCard,
  Landmark,
  Lock,
  QrCode,
  ShieldCheck,
  Store,
  Truck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PaymentMethodId = 'paypal' | 'card' | 'bank' | 'qr'

const PAYMENT_METHODS: {
  id: PaymentMethodId
  label: string
  hint: string
  icon: LucideIcon
  placeholder: string
}[] = [
  {
    id: 'paypal',
    label: 'PayPal',
    hint: 'Pay with your PayPal balance or linked account',
    icon: Wallet,
    placeholder: 'The PayPal checkout button will be connected here.',
  },
  {
    id: 'card',
    label: 'Credit or debit card',
    hint: 'Visa, Mastercard, American Express',
    icon: CreditCard,
    placeholder: 'Secure card fields (number, expiry, CVC) will appear here.',
  },
  {
    id: 'bank',
    label: 'Bank transfer',
    hint: 'InstaPay or PESONet, artwork held for 5 days',
    icon: Landmark,
    placeholder:
      'Bank details and your unique payment reference will appear here.',
  },
  {
    id: 'qr',
    label: 'QR payment',
    hint: 'Scan with your banking or wallet app',
    icon: QrCode,
    placeholder: 'A scannable payment QR code will be generated here.',
  },
]

type DeliveryMethodId = 'pickup' | 'customer-courier'

const DELIVERY_METHODS: {
  id: DeliveryMethodId
  label: string
  hint: string
  icon: LucideIcon
}[] = [
  {
    id: 'pickup',
    label: 'Pickup at the gallery',
    hint: 'Collect in person by appointment, free of charge',
    icon: Store,
  },
  {
    id: 'customer-courier',
    label: 'Book your own courier',
    hint: 'You arrange and pay for pickup from the gallery',
    icon: Truck,
  },
]

export function PurchasePanel({
  title,
  priceLabel,
  canPurchase,
  children,
}: {
  title: string
  priceLabel: string
  canPurchase: boolean
  children: React.ReactNode
}) {
  const [step, setStep] = useState<'details' | 'checkout'>('details')
  const [method, setMethod] = useState<PaymentMethodId>('paypal')
  const [delivery, setDelivery] = useState<DeliveryMethodId>('pickup')
  const selected = PAYMENT_METHODS.find((m) => m.id === method)!

  if (step === 'details') {
    return (
      <div className="flex flex-col gap-6">
        {children}

        <div className="flex flex-col gap-3 border-t pt-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted-foreground">Price</span>
            <span className="font-serif text-3xl tabular-nums">
              {priceLabel}
            </span>
          </div>
          <Button
            size="lg"
            className="h-12 w-full rounded-full text-base hover:bg-primary/85"
            disabled={!canPurchase}
            onClick={() => setStep('checkout')}
          >
            {canPurchase ? 'Buy now' : 'No longer available'}
          </Button>
          <ul className="grid grid-cols-1 gap-2 pt-1 text-xs text-muted-foreground sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <Truck className="size-4" aria-hidden="true" />
              Pickup or customer-booked courier
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Certificate of authenticity
            </li>
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        onClick={() => setStep('details')}
        className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to artwork
      </button>

      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl leading-tight">Checkout</h2>
        <p className="text-sm text-muted-foreground">
          <span className="italic">{title}</span> ·{' '}
          <span className="tabular-nums">{priceLabel}</span>
        </p>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          Delivery
        </legend>
        {DELIVERY_METHODS.map((option) => {
          const Icon = option.icon
          const checked = option.id === delivery
          return (
            <label
              key={option.id}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-md border bg-card p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                checked ? 'border-foreground' : 'hover:border-foreground/40',
              )}
            >
              <input
                type="radio"
                name="delivery-method"
                value={option.id}
                checked={checked}
                onChange={() => setDelivery(option.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-4 shrink-0 items-center justify-center rounded-full border',
                  checked && 'border-foreground',
                )}
              >
                {checked && (
                  <span className="size-2 rounded-full bg-foreground" />
                )}
              </span>
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium">{option.label}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {option.hint}
                </span>
              </span>
            </label>
          )
        })}
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          Payment method
        </legend>
        {PAYMENT_METHODS.map((option) => {
          const Icon = option.icon
          const checked = option.id === method
          return (
            <label
              key={option.id}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-md border bg-card p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                checked ? 'border-foreground' : 'hover:border-foreground/40',
              )}
            >
              <input
                type="radio"
                name="payment-method"
                value={option.id}
                checked={checked}
                onChange={() => setMethod(option.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-4 shrink-0 items-center justify-center rounded-full border',
                  checked && 'border-foreground',
                )}
              >
                {checked && (
                  <span className="size-2 rounded-full bg-foreground" />
                )}
              </span>
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium">{option.label}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {option.hint}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                Coming soon
              </span>
            </label>
          )
        })}
      </fieldset>

      <div
        aria-live="polite"
        className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-md border border-dashed p-4 text-center"
      >
        <selected.icon
          className="size-5 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground text-pretty">
          {selected.placeholder}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Button size="lg" className="h-12 w-full rounded-full text-base" disabled>
          <Lock className="size-4" aria-hidden="true" />
          Pay {priceLabel}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Online payments are not live yet. To reserve this work, email{' '}
          <a
            href={`mailto:hello@gallerypulanglobo.com?subject=${encodeURIComponent(`Purchase inquiry: ${title}`)}`}
            className="underline underline-offset-2 hover:text-foreground"
          >
            hello@gallerypulanglobo.com
          </a>
          .
        </p>
      </div>
    </div>
  )
}
