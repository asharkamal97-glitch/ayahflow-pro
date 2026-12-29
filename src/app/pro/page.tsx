import Link from 'next/link';
import { ArrowLeft, AudioLines } from 'lucide-react';

const features = [
  ['Quran listening', 'Unlimited', 'Unlimited'],
  ['Ambient sounds', '8', '16'],
  ['Sounds at once', '1', 'Up to 3'],
  ['Offline downloads', 'No', 'Where licensed'],
];

export default function ProPage() {
  return (
    <article className="min-h-full shrink-0 bg-gradient-to-b from-emerald-950 to-[#061512] px-5 pb-16 text-white">
      <div className="mx-auto max-w-xl pt-[max(1rem,env(safe-area-inset-top))]">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-emerald-100">
          <ArrowLeft size={18} aria-hidden="true" /> Home
        </Link>
        <header className="py-7 text-center">
          <AudioLines className="mx-auto mb-4 text-amber-200" size={38} aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-widest text-amber-200">Coming soon</p>
          <h1 className="mt-2 text-4xl font-bold">AyahFlow Pro</h1>
          <p className="mx-auto mt-4 max-w-sm text-emerald-50">
            Mix rain, wind and birds beneath your recitation. Quran listening stays free.
          </p>
        </header>
        <h2 className="mb-3 font-semibold">Planned pricing in USD</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
            Monthly
            <p className="my-2 text-2xl font-bold">$1.29</p>
            <p className="text-sm text-emerald-100">Per month</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-200/10 p-4 text-amber-100">
            Annual
            <p className="my-2 text-2xl font-bold">$9.99</p>
            <p className="text-sm">Per year · Save 35%</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-5 text-emerald-100">Annual savings compared with 12 monthly payments. No free trial.</p>
        <table className="my-7 w-full text-left text-sm">
          <caption className="pb-3 text-left text-base font-semibold">Planned features</caption>
          <thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col" className="text-right text-amber-200">Pro</th></tr></thead>
          <tbody>
            {features.map(([label, free, pro]) => (
              <tr key={label} className="border-b border-white/15">
                <th scope="row" className="w-1/2 py-4 pr-2 font-normal">{label}</th>
                <td>{free}</td>
                <td className="text-right text-amber-100">{pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mb-4 text-center text-sm text-emerald-100">Subscriptions are not available yet.</p>
        <Link href="/" className="block rounded-full bg-amber-200 p-4 text-center font-bold text-emerald-950">Continue for free</Link>
      </div>
    </article>
  );
}
