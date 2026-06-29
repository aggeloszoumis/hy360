/**
 * renders a data table from an array of objects.
 * columns are automatically derived from object keys.
 */

interface TableProps {
  data: Record<string, unknown>[];
  formatColumns?: boolean;
}

/**
 * converts pascalcase to spaced words for display.
 * handles consecutive uppercase letters like acronyms.
 */
function formatColumnName(name: string): string {
  let result = "";
  for (let i = 0; i < name.length; i++) {
    const char = name[i];
    const isUppercase =
      char === char.toUpperCase() && char !== char.toLowerCase();
    const isLastChar = i === name.length - 1;
    const prevIsUppercase =
      i > 0 &&
      name[i - 1] === name[i - 1].toUpperCase() &&
      name[i - 1] !== name[i - 1].toLowerCase();

    // add space before uppercase letter unless it's part of an acronym
    if (isUppercase && !isLastChar && !prevIsUppercase && i > 0) {
      result += " " + char;
    } else {
      result += char;
    }
  }
  return result;
}

export default function Table({ data, formatColumns = true }: TableProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-accent-text">
        No results
      </div>
    );
  }

  // union of all keys handles rows with different shapes
  const columns = [...new Set(data.flatMap((row) => Object.keys(row)))];

  return (
    <div className="overflow-auto h-full text-white w-full">
      <table className="border-collapse w-full">
        <thead>
          <tr className="bg-dark-3 sticky top-0">
            {columns.map((col) => (
              <th
                key={col}
                className="text-left px-4 py-2 text-sm font-medium border-b border-dark-10 whitespace-nowrap"
              >
                {formatColumns ? formatColumnName(col) : col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-dark-4">
              {columns.map((col) => (
                <td
                  key={`${rowIndex}-${col}`}
                  className="px-4 py-2 text-sm border-b border-dark-10 whitespace-nowrap"
                >
                  {String(row[col] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
