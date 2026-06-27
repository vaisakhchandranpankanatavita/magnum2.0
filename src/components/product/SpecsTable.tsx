interface SpecsTableProps {
  specs: Record<string, string>
}

export function SpecsTable({ specs }: SpecsTableProps) {
  const entries = Object.entries(specs)
  if (entries.length === 0) return null

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-100">
      <table className="w-full text-sm">
        <tbody>
          {entries.map(([key, value], i) => (
            <tr key={key} className={i % 2 === 0 ? 'bg-neutral-50' : 'bg-white'}>
              <td className="px-4 py-3 font-medium text-neutral-600 whitespace-nowrap w-2/5">{key}</td>
              <td className="px-4 py-3 text-neutral-800">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
