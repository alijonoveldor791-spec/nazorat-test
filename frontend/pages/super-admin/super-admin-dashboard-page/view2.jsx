// Maktablar ro'yxatini sahifalab ko'rsatadi.
import { PaginatedCollection } from '../../../components/ui/paginated-collection.jsx';
// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { copyToClipboard } from '../../../lib/format.js';
import { SchoolManagementCard } from '../../../components/super-admin/school-management-card.js';
export function view2(scope) {
  return (
    <div className={'space-y-4'}>
      {
        <PaginatedCollection
          items={scope.visibleSchools}
          renderItem={(school) => (
            <SchoolManagementCard
              key={school.id}
              school={school}
              counts={scope.countsBySchool.get(school.id)}
              copied={scope.copiedId === school.id}
              onCopyId={async () => {
                const code = school.public_school_id || school.id;
                const ok = await copyToClipboard(code);
                if (ok) {
                  scope.setCopiedId(school.id);
                  setTimeout(() => scope.setCopiedId((prev) => (prev === school.id ? null : prev)), 2000);
                } else {
                  scope.toast('Nusxalanmadi.', true);
                }
              }}
              onToggleStatus={() =>
                scope.setStatusTarget({
                  school,
                  next: school.status === 'blocked' ? 'active' : 'blocked',
                })
              }
              onUpdated={() => scope.loadData()}
            />
          )}
        />
      }
    </div>
  );
}
