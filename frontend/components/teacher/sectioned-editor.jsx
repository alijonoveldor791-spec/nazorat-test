// Blok test muharririda faqat ochilgan fan savollarini chizib, katta testni yengillashtiradi.

import { questionSections, SECTION_CATEGORIES } from '../../lib/question-sections.js';
export function sectionedEditor(scope, render) {
  if (!scope.questions.some((question) => question.section)) return scope.questions.map(render);
  const sections = questionSections(scope.questions);
  return SECTION_CATEGORIES.map(([category, label]) => {
    const subjects = sections.filter((section) => section.category === category);
    if (!subjects.length) return null;
    return (
      <section key={category} className={'editor-section-category'}>
        {<h3>{label}</h3>}
        {subjects.map((section, index) => {
          const open = scope.editorSection === section.id;
          return (
            <section key={section.id} className={'editor-subject'}>
              {
                <h4>
                  {
                    <button
                      type={'button'}
                      className={'map-subject-toggle'}
                      aria-expanded={open}
                      aria-controls={`editor-${category}-${index}`}
                      onClick={() => {
                        scope.setSelectedImg(null);
                        scope.setEditorSection(open ? null : section.id);
                      }}
                    >
                      {<strong>{section.subject}</strong>}
                      {<small>{`${section.type} · ${section.indexes.length} savol`}</small>}
                    </button>
                  }
                </h4>
              }
              {open && (
                <div id={`editor-${category}-${index}`} className={'space-y-4'}>
                  {section.indexes.map((position) => render(scope.questions[position], position))}
                </div>
              )}
            </section>
          );
        })}
      </section>
    );
  });
}
