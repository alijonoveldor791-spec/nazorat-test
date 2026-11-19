// Sahifaning holati, hodisalari yoki natijaviy ko'rinishini tayyorlaydi.
import { useState } from 'react';
import { useAdminSession } from '../../../hooks/use-admin-session.js';
import { useToast } from '../../../components/toast-context.jsx';
export function usePart0(scope) {
  ({ session: scope.session, loading: scope.sessionLoading } = useAdminSession('teacher'));
  ({ toast: scope.toast } = useToast());
  [scope.topics, scope.setTopics] = useState([]);
  [scope.tests, scope.setTests] = useState([]);
  [scope.classes, scope.setClasses] = useState([]);
  [scope.sharedTests, scope.setSharedTests] = useState([]);
  [scope.bankAccess, scope.setBankAccess] = useState({
    permissions: {},
  });
  [scope.loading, scope.setLoading] = useState(true);
  [scope.gradeFilter, scope.setGradeFilter] = useState('');
  [scope.subjectFilter, scope.setSubjectFilter] = useState('');
  [scope.quarterFilter, scope.setQuarterFilter] = useState('');
  [scope.topicQuery, scope.setTopicQuery] = useState('');
  [scope.selectedTopicIds, scope.setSelectedTopicIds] = useState(new Set());
  [scope.amounts, scope.setAmounts] = useState({});
  [scope.draftTitle, scope.setDraftTitle] = useState('');
  [scope.lastSuggested, scope.setLastSuggested] = useState('');
  [scope.testQuery, scope.setTestQuery] = useState('');
  [scope.testStatusTab, scope.setTestStatusTab] = useState(0);
  [scope.testPage, scope.setTestPage] = useState(1);
  [scope.testPageSize, scope.setTestPageSize] = useState(4);
  [scope.bankQuery, scope.setBankQuery] = useState('');
  [scope.newTopicOpen, scope.setNewTopicOpen] = useState(false);
  [scope.ntGrade, scope.setNtGrade] = useState('');
  [scope.ntSubject, scope.setNtSubject] = useState('');
  [scope.ntQuarter, scope.setNtQuarter] = useState(1);
  [scope.ntName, scope.setNtName] = useState('');
  [scope.promptTopic, scope.setPromptTopic] = useState(null);
  [scope.promptCount, scope.setPromptCount] = useState(20);
  [scope.promptLevel, scope.setPromptLevel] = useState("O'rtacha");
  [scope.generatedPrompt, scope.setGeneratedPrompt] = useState('');
  [scope.inspectTopicData, scope.setInspectTopicData] = useState(null);
  [scope.inspectSearch, scope.setInspectSearch] = useState('');
  [scope.editingQuestion, scope.setEditingQuestion] = useState(null);
  [scope.importTopicData, scope.setImportTopicData] = useState(null);
  [scope.importQuestions, scope.setImportQuestions] = useState([]);
  [scope.importSelected, scope.setImportSelected] = useState(new Set());
  [scope.importFile, scope.setImportFile] = useState(null);
  [scope.importBusy, scope.setImportBusy] = useState(false);
  [scope.importError, scope.setImportError] = useState('');
  [scope.draft, scope.setDraft] = useState(null);
  [scope.draftReviewTitle, scope.setDraftReviewTitle] = useState('');
  [scope.draftBusy, scope.setDraftBusy] = useState(false);
  [scope.publishTestId, scope.setPublishTestId] = useState(null);
  [scope.pubClassId, scope.setPubClassId] = useState('');
  [scope.pubTime, scope.setPubTime] = useState(30);
  [scope.pubAttempts, scope.setPubAttempts] = useState(1);
  [scope.pubShuffleQ, scope.setPubShuffleQ] = useState(false);
  [scope.pubShuffleO, scope.setPubShuffleO] = useState(false);
  [scope.publishedCode, scope.setPublishedCode] = useState(null);
  [scope.deleteTestId, scope.setDeleteTestId] = useState(null);
}
