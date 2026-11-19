// Bo'sh kolontitullarni o'tkazadi; mazmunli yoki noma'lum elementlarni yo'qotmaydi.
import { parsePart } from './docx-part.mjs';
import { nameOf } from './docx-xml.mjs';
import { fail } from './http.mjs';
const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
function isEmpty(node) {
  for (const child of Array.from(node.childNodes || [])) {
    if (child.nodeType === 3 && child.nodeValue.trim()) return false;
    if (child.nodeType !== 1) continue;
    if (child.namespaceURI !== W) return false;
    const name = nameOf(child);
    if (['pPr', 'rPr', 'bookmarkStart', 'bookmarkEnd', 'proofErr'].includes(name)) continue;
    if (!['p', 'r', 't'].includes(name) || !isEmpty(child)) return false;
  }
  return true;
}
export function hasAuxiliaryContent(doc, files, rels) {
  if (
    ['footnoteReference', 'endnoteReference', 'commentReference'].some(
      (tag) => doc.getElementsByTagNameNS(W, tag).length
    )
  )
    return true;
  for (const tag of ['headerReference', 'footerReference']) {
    for (const reference of doc.getElementsByTagNameNS(W, tag)) {
      const target = rels.get(reference.getAttributeNS(R, 'id'));
      const part = target && parsePart(files, target);
      const expected = tag === 'headerReference' ? 'hdr' : 'ftr';
      if (!part || part.documentElement.namespaceURI !== W || nameOf(part.documentElement) !== expected)
        fail("DOCX kolontitul havolasi topilmadi yoki tuzilmasi noto'g'ri.");
      if (!isEmpty(part.documentElement)) return true;
    }
  }
  return false;
}
