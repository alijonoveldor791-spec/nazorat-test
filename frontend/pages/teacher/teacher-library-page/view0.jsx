// Savollar bazasining umumiy va choraklar bo'yicha statistikasini ulaydi.
import { LibraryOverview } from './library-overview.jsx';
export function view0(scope) {
  return <LibraryOverview topics={scope.topics} tests={scope.tests} loading={scope.loading} />;
}
