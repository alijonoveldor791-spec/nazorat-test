// Sahifaning holati, hodisalari yoki natijaviy ko'rinishini tayyorlaydi.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { directionOptions, sameDirection } from '../../../lib/direction-options.js';
import { useAdminSession } from '../../../hooks/use-admin-session.js';
import { useToast } from '../../../components/toast-context.jsx';
import { ApiError, adminApi, adminPost } from '../../../lib/api.js';
export function usePart0(scope) {
  ({ session: scope.session, loading: scope.sessionLoading } = useAdminSession('teacher'));
  ({ toast: scope.toast } = useToast());
  [scope.classes, scope.setClasses] = useState([]);
  [scope.tests, scope.setTests] = useState([]);
  [scope.directionCatalogue, scope.setDirectionCatalogue] = useState([]);
  [scope.newDirectionOpen, scope.setNewDirectionOpen] = useState(false);
  [scope.newDirectionName, scope.setNewDirectionName] = useState('');
  [scope.directionBusy, scope.setDirectionBusy] = useState(false);
  const creatingDirection = useRef(false);
  [scope.results, scope.setResults] = useState([]);
  [scope.loading, scope.setLoading] = useState(true);
  [scope.query, scope.setQuery] = useState('');
  [scope.kindFilter, scope.setKindFilter] = useState('');
  [scope.directionFilter, scope.setDirectionFilter] = useState('');
  [scope.viewMode, scope.setViewMode] = useState('cards');
  [scope.selectedIds, scope.setSelectedIds] = useState(new Set());
  [scope.editorOpen, scope.setEditorOpen] = useState(false);
  [scope.editingClass, scope.setEditingClass] = useState(null);
  [scope.formKind, scope.setFormKind] = useState('class');
  [scope.formDirection, scope.setFormDirection] = useState('');
  [scope.formName, scope.setFormName] = useState('');
  [scope.formRoster, scope.setFormRoster] = useState('');
  [scope.saving, scope.setSaving] = useState(false);
  [scope.codesModalClass, scope.setCodesModalClass] = useState(null);
  [scope.progressModalClass, scope.setProgressModalClass] = useState(null);
  [scope.deleteTarget, scope.setDeleteTarget] = useState(null);
  [scope.bulkDeleteOpen, scope.setBulkDeleteOpen] = useState(false);
  scope.loadData = useCallback(async () => {
    scope.setLoading(true);
    try {
      const [cls, tst, res, directions] = await Promise.all([
        adminApi('classes'),
        adminApi('tests'),
        adminApi('results'),
        adminApi('directions'),
      ]);
      scope.setClasses(cls);
      scope.setTests(tst);
      scope.setResults(res);
      scope.setDirectionCatalogue(directions);
    } catch (err) {
      scope.toast(err instanceof ApiError ? err.message : "Sinflarni yuklab bo'lmadi.", true);
    } finally {
      scope.setLoading(false);
    }
  }, [scope.toast]);
  useEffect(() => {
    if (!scope.sessionLoading && scope.session) {
      scope.loadData();
    }
  }, [scope.sessionLoading, scope.session, scope.loadData]);
  scope.directions = useMemo(() => {
    return directionOptions([
      ...scope.directionCatalogue.map((row) => row.name),
      ...scope.classes.filter((row) => row.kind === 'group').map((row) => row.direction),
    ]);
  }, [scope.classes, scope.directionCatalogue]);
  scope.visibleClasses = useMemo(() => {
    const q = scope.query.trim().toLocaleLowerCase('uz');
    return scope.classes.filter(
      (c) =>
        (!scope.kindFilter || (c.kind || 'class') === scope.kindFilter) &&
        (!scope.directionFilter ||
          (c.kind === 'group' && sameDirection(c.direction, scope.directionFilter))) &&
        c.name.toLocaleLowerCase('uz').includes(q)
    );
  }, [scope.classes, scope.query, scope.kindFilter, scope.directionFilter]);
  scope.openEditor = (cls) => {
    scope.setNewDirectionOpen(false);
    scope.setNewDirectionName('');
    scope.setEditingClass(cls || null);
    scope.setFormKind(cls?.kind === 'group' ? 'group' : 'class');
    scope.setFormDirection(cls?.direction || '');
    scope.setFormName(cls?.name || '');
    scope.setFormRoster((cls?.students || []).map((s) => `${s.surname} ${s.name}`).join('\n'));
    scope.setEditorOpen(true);
  };
  scope.handleSaveClass = async (e) => {
    e.preventDefault();
    if (scope.formKind === 'group' && (scope.newDirectionOpen || scope.directionBusy)) {
      scope.toast("Avval yangi yo'nalishni qo'shing yoki bekor qiling.", true);
      return;
    }
    scope.setSaving(true);
    try {
      const path = scope.editingClass ? `classes/${scope.editingClass.id}` : 'classes';
      await adminPost(
        path,
        {
          name: scope.formName.trim(),
          kind: scope.formKind,
          direction: scope.formKind === 'group' ? scope.formDirection.trim() : '',
          roster: scope.formRoster,
        },
        scope.editingClass ? 'PUT' : 'POST'
      );
      scope.toast(scope.formKind === 'group' ? 'Guruh saqlandi.' : 'Sinf saqlandi.');
      scope.setEditorOpen(false);
      await scope.loadData();
    } catch (err) {
      scope.toast(err instanceof ApiError ? err.message : 'Saqlashda xato yuz berdi.', true);
    } finally {
      scope.setSaving(false);
    }
  };
  scope.selectExistingGroup = (id) => {
    if (scope.saving || scope.directionBusy) return;
    if (!id) {
      scope.openEditor();
      scope.setFormKind('group');
      return;
    }
    const group = scope.classes.find((row) => row.kind === 'group' && row.id === id);
    if (!group) {
      scope.toast('Guruh topilmadi. Sahifani yangilang.', true);
      return;
    }
    scope.openEditor(group);
  };
  scope.handleAddDirection = async () => {
    if (creatingDirection.current || !scope.newDirectionName.trim()) return;
    creatingDirection.current = true;
    scope.setDirectionBusy(true);
    try {
      const row = await adminPost('directions', { name: scope.newDirectionName.trim() });
      scope.setDirectionCatalogue((previous) => [...previous.filter((item) => item.id !== row.id), row]);
      scope.setFormDirection(row.name);
      scope.setNewDirectionName('');
      scope.setNewDirectionOpen(false);
      scope.toast("Yo'nalish tanlandi.");
    } catch (error) {
      scope.toast(error.message || "Yo'nalishni qo'shib bo'lmadi.", true);
    } finally {
      creatingDirection.current = false;
      scope.setDirectionBusy(false);
    }
  };
}
