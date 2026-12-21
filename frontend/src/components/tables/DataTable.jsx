import EmptyState from '../common/EmptyState';

const DataTable = ({ columns, data, emptyTitle, emptyDescription, onRowClick }) => {
  if (!data || data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E4E4E4] text-left text-sm">
          <thead className="bg-[#FAFAFA]">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2F2F2] bg-white">
            {data.map((row, idx) => (
              <tr
                key={row._id || row.id || idx}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`transition-colors duration-200 ${
                  onRowClick ? 'cursor-pointer hover:bg-[#E91D27]/[0.04]' : 'hover:bg-[#FAFAFA]'
                }`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 text-[#171717]">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
