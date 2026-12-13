// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { AdminShell } from '../../../components/layout/admin-shell.js';
import { ConfirmDialog, Modal } from '../../../components/ui/modal.jsx';
import { view0 } from './view0.jsx';
import { view1 } from './view1.jsx';
import { view2 } from './view2.jsx';
import { view7 } from './view7.jsx';
import { view8 } from './view8.jsx';
import { view11 } from './view11.jsx';
import { view13 } from './view13.jsx';
import { summaryView } from './summary-view.jsx';
import { catalogueView } from './catalogue-view.jsx';
export function view14(scope) {
  return (
    <AdminShell
      session={scope.session}
      title={'Natijalar'}
      subtitle={"O'quvchilar topshirishlari, tahlil va Excel/Word eksport."}
      actions={view0(scope)}
    >
      {
        <div className={'space-y-5'}>
          {summaryView(scope)}
          {view2(scope)}
          {
            <div className={'results-layout'}>
              {view7(scope)}
              {view1(scope)}
            </div>
          }
          {catalogueView(scope)}
        </div>
      }
      {
        <Modal
          open={Boolean(scope.detailRow)}
          onClose={() => scope.setDetailRow(null)}
          title={'Natija tafsiloti'}
          size={'lg'}
          footer={scope.detailRow && view8(scope)}
        >
          {scope.detailRow && view11(scope)}
        </Modal>
      }
      {
        <Modal
          open={Boolean(scope.analysisData)}
          onClose={() => scope.setAnalysisData(null)}
          title={'Savollar tahlili'}
          size={'lg'}
        >
          {scope.analysisData && view13(scope)}
        </Modal>
      }
      {
        <ConfirmDialog
          open={Boolean(scope.deleteTarget)}
          onClose={() => scope.setDeleteTarget(null)}
          onConfirm={scope.handleDelete}
          title={"Natija o'chirilsinmi?"}
          message={"Ball va javoblar o'chiriladi."}
          confirmLabel={"O'chirish"}
          danger={true}
        />
      }
      <ConfirmDialog
        open={Boolean(scope.bulkTargets)}
        onClose={() => scope.setBulkTargets(null)}
        onConfirm={scope.handleBulkDelete}
        loading={scope.bulkBusy}
        title={"Natijalarni ommaviy o'chirish"}
        message={`${scope.bulkTargets?.length || 0} ta natijaning ballari va javoblari o'chiriladi. O'quvchilar: ${
          scope.bulkTargets
            ?.slice(0, 5)
            .map((row) => `${row.surname || ''} ${row.name || ''}`.trim())
            .join(', ') || ''
        }${(scope.bulkTargets?.length || 0) > 5 ? ' va boshqalar' : ''}. Davom etasizmi?${scope.bulkBusy ? ` Jarayon: ${scope.bulkProgress}` : ''}`}
        confirmLabel="O'chirish"
        danger
      />
    </AdminShell>
  );
}
