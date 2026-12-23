import { useEffect, useState } from 'react'
import { AntdVariant } from '@/variants/antd/antd-variant'
import { ShadcnVariant } from '@/variants/shadcn/shadcn-variant'

type Variant = 'antd' | 'shadcn'

const tabs: { value: Variant; label: string }[] = [
  { value: 'antd', label: 'Ant Design' },
  { value: 'shadcn', label: 'shadcn/ui + Tailwind' },
]

function readHash(): Variant {
  return window.location.hash === '#shadcn' ? 'shadcn' : 'antd'
}

export default function App() {
  const [variant, setVariant] = useState<Variant>(readHash)

  useEffect(() => {
    const onHashChange = () => setVariant(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
          <span className="font-semibold">UI Compare</span>
          <nav className="flex gap-1">
            {tabs.map((tab) => (
              <a
                key={tab.value}
                href={`#${tab.value}`}
                className={
                  variant === tab.value
                    ? 'rounded-md bg-zinc-900 px-3 py-1.5 text-sm text-white'
                    : 'rounded-md px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100'
                }
              >
                {tab.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {variant === 'antd' ? <AntdVariant /> : <ShadcnVariant />}
      </main>
    </div>
  )
}
