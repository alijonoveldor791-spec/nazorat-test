// Chorak va fanlarni bir xil ustunli jadvalda, mavzularni ochiladigan ro'yxatda ko'rsatadi.
import { Fragment } from 'react';
export function LibraryBreakdown({ quarters }) {
  const empty = quarters
    .filter((row) => row.quarter && !row.subjects.length)
    .map((row) => `${row.quarter}-chorak`);
  const rows = quarters.filter((row) => row.subjects.length);
  return (
    <div className="library-breakdown">
      {rows.length ? (
        <div className="library-breakdown-scroll">
          <table>
            <caption className="sr-only">Chorak va fanlar bo'yicha mavzu, savol va test sonlari</caption>
            <thead>
              <tr>
                <th scope="col">Chorak / fan</th>
                {['Mavzular', 'Savollar', 'Testlar', 'Faol testlar'].map((label) => (
                  <th scope="col" key={label}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <Fragment key={row.quarter}>
                  <tr className="library-quarter-row">
                    <th scope="row">
                      {row.quarter ? `${row.quarter}-chorak` : 'Chorak belgilanmagan'}
                      <span>
                        {row.subjects.filter((item) => item.subject !== 'Fan belgilanmagan').length} ta fan
                      </span>
                    </th>
                    {[row.topics, row.questions, row.tests, row.active].map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                  {row.subjects.map((item) => (
                    <tr key={item.subject}>
                      <th scope="row">
                        <span className="library-subject-name">{item.subject}</span>
                        {item.names.length > 0 && (
                          <details>
                            <summary>Mavzularni ko'rish ({item.topics})</summary>
                            <ul>
                              {item.names.map((name, i) => (
                                <li key={i}>{name}</li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </th>
                      {[item.topics, item.questions, item.tests, item.active].map((value, i) => (
                        <td key={i}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Hozircha bazada ma'lumot yo'q.</p>
      )}
      {empty.length > 0 && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Ma'lumot kiritilmagan: {empty.join(', ')}.
        </p>
      )}
    </div>
  );
}
