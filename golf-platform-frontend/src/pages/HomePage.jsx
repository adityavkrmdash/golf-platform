import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const currency = (value) => {
  const amount = Number(value || 0)
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(amount)
}

const highlights = [
  {
    title: 'Play with purpose',
    text: 'Track golf scores, take part in monthly draws, and direct part of your contribution toward meaningful causes.'
  },
  {
    title: 'Win through consistency',
    text: 'Performance history helps shape draw participation so the experience feels active, rewarding, and transparent.'
  },
  {
    title: 'See your impact clearly',
    text: 'Every step keeps charity impact visible, so the platform feels connected to fundraising as much as sport.'
  }
]

const steps = [
  {
    number: '01',
    title: 'Create your account',
    text: 'Join the platform and get ready to participate in monthly draws and charity-led giving.'
  },
  {
    number: '02',
    title: 'Track your scores',
    text: 'Add your recent golf rounds and keep your participation history current.'
  },
  {
    number: '03',
    title: 'Support and win',
    text: 'Take part in prize draws while helping support charities you care about.'
  }
]

const HomePage = () => {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await api.get('/public/stats')
        setStats(res.data || null)
      } catch (err) {
        setStats(null)
      }
    }

    loadStats()
  }, [])

  const impactStats = [
    {
      value: stats ? `INR ${currency(stats.total_pool)}` : '...',
      label: 'total prize pool tracked'
    },
    {
      value: stats ? `INR ${currency(stats.total_donations)}` : '...',
      label: 'independent donations recorded'
    },
    {
      value: stats ? `INR ${currency(stats.total_impact)}` : '...',
      label: 'total impact tracked'
    }
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f4efe4_0%,#efe7d7_30%,#0f2d28_30%,#081a17_100%)] text-white">
      <section className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[-120px] top-[-80px] h-[220px] w-[220px] rounded-full bg-[#d7a84a]/25 blur-3xl sm:h-[280px] sm:w-[280px]" />
          <div className="absolute right-[-80px] top-[120px] h-[220px] w-[220px] rounded-full bg-[#4f8b73]/25 blur-3xl sm:h-[260px] sm:w-[260px]" />
          <div className="absolute bottom-[-60px] left-[20%] h-[180px] w-[180px] rounded-full bg-[#c86d3d]/15 blur-3xl sm:h-[220px] sm:w-[220px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6 sm:pb-20 lg:px-8">
          <nav className="mb-10 flex flex-col gap-4 rounded-[1.75rem] border border-[#123831]/15 bg-white/60 px-4 py-4 backdrop-blur sm:mb-12 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:py-3">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0f2d28] sm:text-left sm:text-xs sm:tracking-[0.35em]">
              Charity Golf Platform
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/donate"
                className="rounded-full border border-[#0f2d28]/15 px-4 py-2 text-center text-sm font-medium text-[#0f2d28] transition hover:bg-[#0f2d28]/5"
              >
                Donate
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-[#0f2d28]/15 px-4 py-2 text-center text-sm font-medium text-[#0f2d28] transition hover:bg-[#0f2d28]/5"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#0f2d28] px-5 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#18443c]"
              >
                Subscribe Now
              </Link>
            </div>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#9e6d16] sm:text-sm sm:tracking-[0.35em]">
                Play. Win. Give back.
              </p>

              <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-[#0f2d28] sm:text-5xl lg:text-6xl">
                A golf platform where every round can support something bigger.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-[#29433d] sm:mt-6 sm:text-lg sm:leading-8">
                Track your scores, take part in monthly prize draws, and help direct real
                value toward charities. The experience is built to feel premium, modern,
                and connected to real impact.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/register"
                  className="rounded-full bg-[#d7a84a] px-6 py-3 text-center text-sm font-semibold text-[#0f2d28] transition hover:bg-[#e4b85f]"
                >
                  Start Subscription
                </Link>
                <Link
                  to="/charities"
                  className="rounded-full border border-[#0f2d28]/20 px-6 py-3 text-center text-sm font-semibold text-[#0f2d28] transition hover:bg-white/40"
                >
                  Explore Charities
                </Link>
                <Link
                  to="/donate"
                  className="rounded-full border border-[#0f2d28]/20 px-6 py-3 text-center text-sm font-semibold text-[#0f2d28] transition hover:bg-white/40"
                >
                  Make a donation
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
                {impactStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/40 bg-white/45 p-5 shadow-[0_18px_60px_rgba(15,45,40,0.12)] backdrop-blur"
                  >
                    <p className="text-2xl font-semibold text-[#0f2d28]">{item.value}</p>
                    <p className="mt-2 text-sm leading-6 text-[#36524b]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rotate-[-6deg] rounded-[2rem] bg-[#d7a84a]/25 blur-2xl sm:rotate-[-8deg]" />
              <div className="relative rounded-[2rem] border border-white/10 bg-[#0f2d28] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-6">
                <div className="rounded-[1.5rem] bg-[linear-gradient(180deg,#163d35_0%,#0d2420_100%)] p-4 sm:p-6">
                  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-[#d7a84a] sm:tracking-[0.28em]">
                        Live platform
                      </p>
                      <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                        Subscription that feels meaningful
                      </h2>
                    </div>
                    <div className="w-fit rounded-full bg-[#d7a84a] px-3 py-1 text-xs font-semibold text-[#0f2d28]">
                      {stats ? `${stats.active_subscriptions || 0} active` : 'Loading'}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <h3 className="text-base font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-[#c8d8d3]">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl bg-[#f4efe4] p-5 text-[#0f2d28]">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6d16] sm:tracking-[0.25em]">
                      Why people join
                    </p>
                    <p className="mt-2 text-lg font-semibold">
                      Compete, contribute, and keep the impact visible.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#36524b]">
                      {stats
                        ? `${stats.total_users || 0} users, INR ${currency(
                            stats.total_impact
                          )} in total impact, and INR ${currency(
                            stats.total_donations
                          )} recorded through direct donations.`
                        : 'The platform brings score tracking, draws, and charity support into one clear member experience.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur md:grid-cols-3 sm:p-6">
          {steps.map((step) => (
            <div key={step.number} className="rounded-[1.5rem] bg-black/20 p-6">
              <p className="text-sm font-semibold tracking-[0.3em] text-[#d7a84a]">
                {step.number}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#c8d8d3]">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-6 rounded-[2rem] border border-[#d7a84a]/20 bg-[#d7a84a]/10 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d7a84a]">
              Join the platform
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              Start with a subscription and make every round count.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#d5e3df]">
              Follow charities, track your performance, and take part in a golf experience
              built around contribution and reward.
            </p>
          </div>

          <Link
            to="/register"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f2d28] transition hover:bg-[#f4efe4]"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
