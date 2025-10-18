export default function DataTable({ rows }: { rows: any[] }) {
  const headers = rows[0] ? Object.keys(rows[0]) : []
  return (
    <div className="w-full overflow-auto rounded-2xl border dark:border-gray-800">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>{headers.map(h => <th key={h} className="px-3 py-2 text-left font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-900 dark:even:bg-gray-800">
              {headers.map(h => <td key={h} className="px-3 py-2">{String(r[h] ?? '')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
