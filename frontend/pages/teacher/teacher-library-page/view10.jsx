// Saqlangan test kartasining to'rtta ixcham boshqaruvini mavjud amallarga ulaydi.
import { VariantGenerator } from '../../../components/teacher/variant-generator.jsx';
import { ActionMenu } from '../../../components/ui/action-menu.jsx';
import { adminPost } from '../../../lib/api.js';
export function view10(scope, own, perms, t) {
  return (
    <div className="library-card-actions">
      <VariantGenerator testId={t.id} disabled={!own && (!perms.docx || !perms.key)} />
      <button
        type="button"
        className="library-primary"
        disabled={!own && !(perms.take || perms.rerunExpired)}
        onClick={() => {
          scope.setPublishTestId(t.id);
          scope.setPubClassId(scope.classes[0]?.id || '');
        }}
      >
        Onlayn berish
      </button>
      <ActionMenu label="Yuklab olish ▾">
        {[
          ['docx', 'Word (.docx)'],
          ['pdf', 'PDF'],
          ['key', 'Javoblar kaliti'],
        ].map(([format, label]) => (
          <button
            type="button"
            key={format}
            disabled={!own && !perms[format]}
            onClick={() => scope.handleDownloadDocument(t.id, format)}
          >
            {label}
          </button>
        ))}
      </ActionMenu>
      <ActionMenu label="Boshqa amallar ⋯">
        {own && (
          <button
            type="button"
            onClick={async () => {
              try {
                await adminPost(`tests/${t.id}/share`);
                scope.toast("Ko'rib chiqishga yuborildi.");
              } catch (error) {
                scope.toast(error.message, true);
              }
            }}
          >
            Ulashish
          </button>
        )}
        <button type="button" className="library-danger" onClick={() => scope.setDeleteTestId(t.id)}>
          O'chirish
        </button>
      </ActionMenu>
    </div>
  );
}
