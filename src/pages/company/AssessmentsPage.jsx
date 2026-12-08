import React, { useState } from 'react';
import {
  PageHeader, StatusBadge, Tabs, Modal, SectionHeader, FormField,
  EmptyState, Chip,
} from '../../components/ui';
import { useApp } from '../../context/useApp';
import { PLATFORM_LANGUAGE_TEMPLATES } from '../../data/mockData';
import { Plus, CheckSquare, Edit, Trash2, Eye, ChevronDown, ChevronUp, Zap, Code2 } from 'lucide-react';

const QUESTION_TYPES = [
  { value: 'mcq', label: 'Multiple Choice (MCQ)' },
  { value: 'technical', label: 'Technical / Short Answer' },
  { value: 'coding', label: 'Coding Problem' },
  { value: 'debugging', label: 'Debugging Problem' },
  { value: 'scenario', label: 'Scenario-Based' },
  { value: 'practical', label: 'Practical Task' },
];

const SKILLS_BY_INTERNSHIP = {
  i1: ['React', 'JavaScript', 'HTML/CSS', 'Git'],
  i2: ['React', 'Node.js', 'SQL', 'REST APIs', 'Git'],
  i3: ['Python', 'SQL', 'Pandas', 'Power BI'],
  i4: ['Python', 'Scikit-learn', 'TensorFlow', 'NLP'],
  i5: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
};

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'company', label: 'Company-Created' },
  { key: 'platform', label: 'Platform-Generated' },
  { key: 'published', label: 'Published' },
  { key: 'draft', label: 'Draft' },
];

const EMPTY_QUESTION = {
  type: 'mcq',
  skill: '',
  difficulty: 'Medium',
  marks: 5,
  text: '',
  options: ['', '', '', ''],
  correct: 0,
};

function QuestionCard({ q, idx, onEdit, onDelete, readOnly = false }) {
  const [open, setOpen] = useState(false);
  const typeMeta = QUESTION_TYPES.find(t => t.value === q.type);
  return (
    <div style={{ border: '1px solid #E2E8F0', borderRadius: 10, overflow: 'hidden', marginBottom: 8 }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', cursor: 'pointer', background: '#F8FAFC' }}
        onClick={() => setOpen(o => !o)}
      >
        <div style={{
          width: 26, height: 26, borderRadius: '50%', background: '#EEF2FF', color: '#4F46E5',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0,
        }}>
          {idx + 1}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.text}</div>
          <div style={{ fontSize: 11, color: '#64748B' }}>{typeMeta?.label || q.type} · {q.skill || 'General'} · {q.marks} marks</div>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className="badge badge-gray">{q.difficulty}</span>
          {open ? <ChevronUp size={14} color="#94A3B8" /> : <ChevronDown size={14} color="#94A3B8" />}
        </div>
      </div>
      {open && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid #E2E8F0', background: '#FFFFFF' }}>
          <div style={{ fontSize: 13, color: '#475569', whiteSpace: 'pre-wrap', marginBottom: 10 }}>{q.text}</div>
          {q.type === 'mcq' && q.options && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
              {q.options.map((opt, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 6,
                    background: i === q.correct ? '#F0FDF4' : '#F8FAFC',
                    border: `1px solid ${i === q.correct ? '#BBF7D0' : '#E2E8F0'}`, fontSize: 13,
                  }}
                >
                  <span style={{ fontWeight: 700, color: '#64748B' }}>{String.fromCharCode(65 + i)}.</span>
                  <span>{opt}</span>
                  {i === q.correct && <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Correct</span>}
                </div>
              ))}
            </div>
          )}
          {!readOnly && (
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(q)}>
                <Edit size={13} />Edit
              </button>
              <button type="button" className="btn btn-ghost btn-sm" style={{ color: '#DC2626' }} onClick={() => onDelete(q.id)}>
                <Trash2 size={13} />Remove
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PlatformAssessmentModal({ isOpen, onClose, onCreateDirect, onCustomize }) {
  const { currentUser, internships } = useApp();
  const companyId = currentUser?.company || 'c1';
  const [selectedLang, setSelectedLang] = useState('python');
  const [internshipId, setInternshipId] = useState('');
  const [customTitle, setCustomTitle] = useState(PLATFORM_LANGUAGE_TEMPLATES.python.title);
  const [duration, setDuration] = useState(PLATFORM_LANGUAGE_TEMPLATES.python.duration);
  const [passingScore, setPassingScore] = useState(PLATFORM_LANGUAGE_TEMPLATES.python.passingScore);

  const template = PLATFORM_LANGUAGE_TEMPLATES[selectedLang];

  const handleSelectLang = (langKey) => {
    const next = PLATFORM_LANGUAGE_TEMPLATES[langKey];
    setSelectedLang(langKey);
    setCustomTitle(next.title);
    setDuration(next.duration);
    setPassingScore(next.passingScore);
  };

  if (!isOpen) return null;

  const buildDraftPayload = () => ({
    title: customTitle.trim() || template.title,
    internshipId,
    skills: [...template.skills],
    duration: Number(duration) || template.duration,
    difficulty: template.difficulty,
    passingScore: Number(passingScore) || template.passingScore,
    instructions: template.instructions,
    type: 'platform',
    templateQuestions: template.questions.map((q, idx) => ({
      ...q,
      id: `q_plat_${selectedLang}_${Date.now()}_${idx}`,
      options: q.options ? [...q.options] : null,
    })),
  });

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-xl">
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Platform-Generated Assessment</h3>
            <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
              Choose a pre-written language assessment pack (frontend templates for Python, Java, and JavaScript).
            </div>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label className="form-label" style={{ marginBottom: 8, display: 'block' }}>Select Programming Language</label>
            <div className="grid-3" style={{ gap: 12 }}>
              {Object.entries(PLATFORM_LANGUAGE_TEMPLATES).map(([key, tpl]) => {
                const active = selectedLang === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectLang(key)}
                    style={{
                      textAlign: 'left',
                      padding: 14,
                      borderRadius: 10,
                      border: `2px solid ${active ? '#4F46E5' : '#E2E8F0'}`,
                      background: active ? '#EEF2FF' : '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 14, color: active ? '#4F46E5' : '#0F172A' }}>
                        <Code2 size={16} /> {tpl.language}
                      </span>
                      <span className="badge badge-primary">{tpl.questions.length} Qs</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#64748B' }}>
                      {tpl.duration} min · {tpl.difficulty} · {tpl.passingScore}% pass
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            <FormField label="Assessment Title">
              <input className="form-input" value={customTitle} onChange={e => setCustomTitle(e.target.value)} />
            </FormField>
            <FormField label="Associated Internship (Optional)">
              <select className="form-select" value={internshipId} onChange={e => setInternshipId(e.target.value)}>
                <option value="">— Select internship —</option>
                {internships.filter(i => i.companyId === companyId).map(i => (
                  <option key={i.id} value={i.id}>{i.title}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Duration (minutes)">
              <input className="form-input" type="number" min="15" value={duration} onChange={e => setDuration(e.target.value)} />
            </FormField>
            <FormField label="Passing Score (%)">
              <input className="form-input" type="number" min="1" max="100" value={passingScore} onChange={e => setPassingScore(e.target.value)} />
            </FormField>
          </div>

          <div>
            <SectionHeader title={`Pre-Written ${template.language} Questions Preview (${template.questions.length})`} />
            <div style={{ maxHeight: 260, overflowY: 'auto', paddingRight: 4 }}>
              {template.questions.map((q, i) => (
                <QuestionCard key={`${selectedLang}-${i}`} q={{ ...q, id: `preview_${i}` }} idx={i} readOnly />
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              onCustomize(buildDraftPayload());
              onClose();
            }}
          >
            <Edit size={14} /> Customize Questions in Editor
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onCreateDirect(buildDraftPayload(), 'draft');
                onClose();
              }}
            >
              Save as Draft
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onCreateDirect(buildDraftPayload(), 'published');
                onClose();
              }}
            >
              <Zap size={14} /> Publish {template.language} Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssessmentBuilderModal({ initialData, onClose, onSave }) {
  const { currentUser, internships, getQuestionsByAssessment, addToast } = useApp();
  const companyId = currentUser?.company || 'c1';
  const isEditing = Boolean(initialData?.id);

  const [form, setForm] = useState(() => ({
    title: initialData?.title || '',
    internshipId: initialData?.internshipId || '',
    skills: initialData?.skills ? [...initialData.skills] : [],
    duration: initialData?.duration || 60,
    difficulty: initialData?.difficulty || 'Intermediate',
    passingScore: initialData?.passingScore || 70,
    instructions: initialData?.instructions || '',
    type: initialData?.type || 'company',
  }));
  const [questions, setQuestions] = useState(() => {
    if (initialData?.templateQuestions) return initialData.templateQuestions;
    if (initialData?.id) return getQuestionsByAssessment(initialData.id);
    return [];
  });
  const [newQ, setNewQ] = useState(EMPTY_QUESTION);
  const [editingQId, setEditingQId] = useState(null);
  const [skillInput, setSkillInput] = useState('');
  const [showQForm, setShowQForm] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !form.skills.includes(trimmed)) {
      set('skills', [...form.skills, trimmed]);
    }
    setSkillInput('');
  };

  const generateQuestions = () => {
    const skills = SKILLS_BY_INTERNSHIP[form.internshipId] || form.skills;
    if (!skills.length) {
      addToast('Select an internship or add skills to generate questions.', 'warning');
      return;
    }
    const generated = skills.flatMap((skill, si) => [
      {
        id: `gen_${Date.now()}_${si}_1`,
        type: 'mcq',
        skill,
        difficulty: 'Medium',
        marks: 5,
        text: `Which of the following is a core feature of ${skill}?`,
        options: ['Feature A', 'Feature B', 'Feature C (Correct)', 'Feature D'],
        correct: 2,
      },
      {
        id: `gen_${Date.now()}_${si}_2`,
        type: 'technical',
        skill,
        difficulty: 'Medium',
        marks: 10,
        text: `Describe a real-world scenario where ${skill} would be the best tool for the job. What are its advantages?`,
        options: null,
        correct: null,
      },
    ]);
    setQuestions(prev => [...prev, ...generated.slice(0, 6)]);
    addToast('Draft questions added from selected skills. Review and edit before publishing.', 'info', 5000);
  };

  const openAddQuestion = () => {
    setEditingQId(null);
    setNewQ(EMPTY_QUESTION);
    setShowQForm(true);
  };

  const openEditQuestion = (q) => {
    setEditingQId(q.id);
    setNewQ({
      type: q.type || 'mcq',
      skill: q.skill || '',
      difficulty: q.difficulty || 'Medium',
      marks: q.marks || 5,
      text: q.text || '',
      options: q.options && q.options.length ? [...q.options] : ['', '', '', ''],
      correct: typeof q.correct === 'number' ? q.correct : 0,
    });
    setShowQForm(true);
  };

  const saveQuestion = () => {
    if (!newQ.text.trim()) return;
    const normalized = {
      ...newQ,
      marks: Number(newQ.marks) || 5,
      options: newQ.type === 'mcq' ? [...newQ.options] : null,
      correct: newQ.type === 'mcq' ? newQ.correct : null,
    };

    if (editingQId) {
      setQuestions(prev => prev.map(q => (q.id === editingQId ? { ...q, ...normalized } : q)));
      addToast('Question updated.', 'success');
    } else {
      setQuestions(prev => [...prev, { ...normalized, id: `q_${Date.now()}` }]);
      addToast('Question added.', 'success');
    }

    setNewQ(EMPTY_QUESTION);
    setEditingQId(null);
    setShowQForm(false);
  };

  const handleSave = (status) => {
    if (!form.title.trim()) {
      addToast('Assessment title is required.', 'error');
      return;
    }
    if (questions.length < 1 && status === 'published') {
      addToast('Add at least one question before publishing.', 'error');
      return;
    }

    const derivedSkills = form.skills.length
      ? form.skills
      : Array.from(new Set(questions.map(q => q.skill).filter(Boolean)));

    onSave(
      {
        ...form,
        skills: derivedSkills,
        duration: Number(form.duration) || 60,
        passingScore: Number(form.passingScore) || 70,
        status,
      },
      questions,
      isEditing ? initialData.id : null
    );

    addToast(
      isEditing
        ? `Assessment "${form.title}" updated successfully.`
        : `Assessment "${form.title}" ${status === 'published' ? 'published' : 'saved as draft'}.`,
      'success'
    );
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-xl">
        <div className="modal-header">
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>
            {isEditing ? `Edit Assessment: ${initialData.title}` : 'Assessment Builder'}
          </h3>
          <button className="btn btn-ghost btn-icon" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Config */}
          <div className="grid-2" style={{ gap: 16 }}>
            <FormField label="Assessment Title" required>
              <input className="form-input" value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. React Developer Skills Test" />
            </FormField>
            <FormField label="Associated Internship">
              <select className="form-select" value={form.internshipId} onChange={e => set('internshipId', e.target.value)}>
                <option value="">— Select internship —</option>
                {internships.filter(i => i.companyId === companyId).map(i => <option key={i.id} value={i.id}>{i.title}</option>)}
              </select>
            </FormField>
            <FormField label="Duration (minutes)">
              <input className="form-input" type="number" value={form.duration} onChange={e => set('duration', parseInt(e.target.value, 10) || 0)} />
            </FormField>
            <FormField label="Difficulty">
              <select className="form-select" value={form.difficulty} onChange={e => set('difficulty', e.target.value)}>
                {['Beginner', 'Intermediate', 'Advanced'].map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </FormField>
            <FormField label="Passing Score (%)">
              <input className="form-input" type="number" min="0" max="100" value={form.passingScore} onChange={e => set('passingScore', parseInt(e.target.value, 10) || 0)} />
            </FormField>
            <FormField label="Assessment Type">
              <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="company">Company-Created</option>
                <option value="platform">Platform-Generated</option>
              </select>
            </FormField>
          </div>

          <FormField label="Skills Covered">
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="form-input"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                placeholder="Type a skill (e.g. Python) and press Add"
              />
              <button type="button" className="btn btn-secondary" onClick={addSkill}>Add</button>
            </div>
            {form.skills.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                {form.skills.map(s => (
                  <Chip key={s} label={s} onRemove={() => set('skills', form.skills.filter(item => item !== s))} />
                ))}
              </div>
            )}
          </FormField>

          <FormField label="Instructions">
            <textarea className="form-textarea" value={form.instructions} onChange={e => set('instructions', e.target.value)} placeholder="Instructions shown to candidates before they begin..." />
          </FormField>

          {/* Questions section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700 }}>Questions <span style={{ color: '#64748B', fontWeight: 500 }}>({questions.length})</span></h4>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {(form.internshipId || form.skills.length > 0) && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={generateQuestions}>
                    <Zap size={14} />Auto-Generate Draft Questions
                  </button>
                )}
                <button type="button" className="btn btn-secondary btn-sm" onClick={openAddQuestion}>
                  <Plus size={14} />Add Question
                </button>
              </div>
            </div>

            {showQForm && (
              <div className="card" style={{ marginBottom: 12, background: '#F8FAFC' }}>
                <SectionHeader title={editingQId ? 'Edit Question' : 'New Question'} />
                <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
                  <FormField label="Question Type">
                    <select className="form-select" value={newQ.type} onChange={e => setNewQ(q => ({ ...q, type: e.target.value }))}>
                      {QUESTION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Skill / Topic">
                    <input className="form-input" value={newQ.skill} onChange={e => setNewQ(q => ({ ...q, skill: e.target.value }))} placeholder="e.g. React, Python" />
                  </FormField>
                  <FormField label="Difficulty">
                    <select className="form-select" value={newQ.difficulty} onChange={e => setNewQ(q => ({ ...q, difficulty: e.target.value }))}>
                      {['Easy', 'Medium', 'Hard'].map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Marks">
                    <input className="form-input" type="number" value={newQ.marks} onChange={e => setNewQ(q => ({ ...q, marks: parseInt(e.target.value, 10) || 5 }))} />
                  </FormField>
                </div>
                <FormField label="Question Text" required>
                  <textarea className="form-textarea" value={newQ.text} onChange={e => setNewQ(q => ({ ...q, text: e.target.value }))} placeholder="Enter the question..." rows={3} />
                </FormField>
                {newQ.type === 'mcq' && (
                  <div style={{ marginTop: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Options (select correct answer)</div>
                    {newQ.options.map((opt, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <input type="radio" name="correctOpt" checked={newQ.correct === i} onChange={() => setNewQ(q => ({ ...q, correct: i }))} style={{ accentColor: '#4F46E5' }} />
                        <span style={{ fontSize: 12, color: '#64748B', fontWeight: 700, width: 20 }}>{String.fromCharCode(65 + i)}.</span>
                        <input className="form-input" value={opt} onChange={e => { const opts = [...newQ.options]; opts[i] = e.target.value; setNewQ(q => ({ ...q, options: opts })); }} placeholder={`Option ${String.fromCharCode(65 + i)}`} />
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setShowQForm(false); setEditingQId(null); }}>Cancel</button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={saveQuestion} disabled={!newQ.text.trim()}>
                    {editingQId ? 'Update Question' : 'Add Question'}
                  </button>
                </div>
              </div>
            )}

            {questions.length === 0 ? (
              <EmptyState icon={CheckSquare} title="No questions yet" description="Add questions manually or auto-generate a draft from internship skills." />
            ) : (
              questions.map((q, i) => (
                <QuestionCard
                  key={q.id}
                  q={q}
                  idx={i}
                  onEdit={openEditQuestion}
                  onDelete={(id) => {
                    setQuestions(prev => prev.filter(item => item.id !== id));
                    if (editingQId === id) {
                      setShowQForm(false);
                      setEditingQId(null);
                    }
                  }}
                />
              ))
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-secondary" onClick={() => handleSave('draft')}>Save as Draft</button>
          <button type="button" className="btn btn-primary" onClick={() => handleSave('published')}>
            {isEditing ? 'Save & Publish' : 'Publish Assessment'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AssessmentsPage() {
  const {
    currentUser,
    assessments: allAssessments,
    setAssessments,
    setQuestions,
    getQuestionsByAssessment,
    addToast,
  } = useApp();
  const companyId = currentUser?.company || 'c1';
  const assessments = allAssessments.filter(a => a.companyId === companyId);

  const [tab, setTab] = useState('all');
  const [showBuilder, setShowBuilder] = useState(false);
  const [builderSeed, setBuilderSeed] = useState(null);
  const [showPlatformModal, setShowPlatformModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = assessments.filter(a => {
    if (tab === 'all') return true;
    if (tab === 'company') return a.type === 'company';
    if (tab === 'platform') return a.type === 'platform';
    return a.status === tab;
  });

  const tabCounts = TABS.reduce((acc, t) => {
    if (t.key === 'all') acc[t.key] = assessments.length;
    else if (t.key === 'company') acc[t.key] = assessments.filter(a => a.type === 'company').length;
    else if (t.key === 'platform') acc[t.key] = assessments.filter(a => a.type === 'platform').length;
    else acc[t.key] = assessments.filter(a => a.status === t.key).length;
    return acc;
  }, {});

  const handleSaveAssessment = (data, questionItems, existingId) => {
    const targetId = existingId || `a_${Date.now()}`;
    const normalizedQuestions = questionItems.map(q => ({
      ...q,
      assessmentId: targetId,
    }));

    setQuestions(prev => [
      ...prev.filter(q => q.assessmentId !== targetId),
      ...normalizedQuestions,
    ]);

    if (existingId) {
      setAssessments(prev =>
        prev.map(a =>
          a.id === existingId
            ? { ...a, ...data, questions: normalizedQuestions.map(q => q.id) }
            : a
        )
      );
      if (selected?.id === existingId) {
        setSelected(prev => (prev ? { ...prev, ...data, questions: normalizedQuestions.map(q => q.id) } : null));
      }
    } else {
      const created = {
        ...data,
        id: targetId,
        companyId,
        questions: normalizedQuestions.map(q => q.id),
        candidates: 0,
        completions: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setAssessments(prev => [created, ...prev]);
    }
  };

  const handleCreatePlatformDirect = (payload, status) => {
    const { templateQuestions, ...rest } = payload;
    handleSaveAssessment({ ...rest, status }, templateQuestions, null);
    addToast(
      `Platform assessment "${rest.title}" ${status === 'published' ? 'published' : 'saved as draft'}.`,
      'success'
    );
  };

  const openCreate = () => {
    setBuilderSeed(null);
    setShowBuilder(true);
  };

  const openEdit = (assessment) => {
    setBuilderSeed(assessment);
    setShowBuilder(true);
  };

  const selectedQuestions = selected ? getQuestionsByAssessment(selected.id) : [];

  return (
    <div>
      <PageHeader
        title="Assessments"
        subtitle="Manage competency assessments for your internship postings."
        actions={
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => setShowPlatformModal(true)}>
              <Zap size={16} />Platform-Generated Assessment
            </button>
            <button className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} />Create Assessment
            </button>
          </div>
        }
      />

      <div className="card">
        <Tabs tabs={TABS.map(t => ({ ...t, count: tabCounts[t.key] }))} active={tab} onChange={setTab} />
        <div className="table-container" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Assessment</th>
                <th>Type</th>
                <th>Skills</th>
                <th>Duration</th>
                <th>Difficulty</th>
                <th>Pass Score</th>
                <th>Candidates</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{a.title}</div>
                    <div style={{ fontSize: 11, color: '#64748B' }}>
                      {a.createdAt} · {getQuestionsByAssessment(a.id).length} questions
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${a.type === 'company' ? 'badge-primary' : 'badge-cyan'}`}>
                      {a.type === 'company' ? 'Company-Created' : 'Platform-Generated'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {a.skills.slice(0, 3).map(s => <span key={s} className="badge badge-gray">{s}</span>)}
                      {a.skills.length > 3 && <span className="badge badge-gray">+{a.skills.length - 3}</span>}
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{a.duration} min</td>
                  <td><span className="badge badge-blue">{a.difficulty}</span></td>
                  <td style={{ fontSize: 13, fontWeight: 600 }}>{a.passingScore}%</td>
                  <td>
                    <div style={{ fontSize: 13 }}>{a.completions}/{a.candidates}</div>
                    <div style={{ fontSize: 11, color: '#64748B' }}>completed</div>
                  </td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(a)}>
                        <Eye size={13} />View
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => openEdit(a)}>
                        <Edit size={13} />Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View detail modal */}
      {selected && (
        <Modal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          title={selected.title}
          size="lg"
          footer={
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', width: '100%' }}>
              <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  const target = selected;
                  setSelected(null);
                  openEdit(target);
                }}
              >
                <Edit size={14} />Edit Assessment
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="grid-2">
              {[
                ['Type', selected.type === 'company' ? 'Company-Created' : 'Platform-Generated'],
                ['Duration', `${selected.duration} minutes`],
                ['Difficulty', selected.difficulty],
                ['Passing Score', `${selected.passingScore}%`],
                ['Candidates', selected.candidates],
                ['Completions', selected.completions],
              ].map(([l, v]) => (
                <div key={l} style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9' }}>
                  <div style={{ fontSize: 12, color: '#64748B' }}>{l}</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Skills Covered</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {selected.skills.map(s => <span key={s} className="badge badge-primary">{s}</span>)}
              </div>
            </div>
            {selected.instructions && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Instructions</div>
                <p style={{ fontSize: 13, color: '#475569' }}>{selected.instructions}</p>
              </div>
            )}
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                Questions ({selectedQuestions.length})
              </div>
              {selectedQuestions.length === 0 ? (
                <div style={{ fontSize: 13, color: '#94A3B8' }}>No questions added yet.</div>
              ) : (
                selectedQuestions.map((q, i) => (
                  <QuestionCard key={q.id} q={q} idx={i} readOnly />
                ))
              )}
            </div>
          </div>
        </Modal>
      )}

      <PlatformAssessmentModal
        isOpen={showPlatformModal}
        onClose={() => setShowPlatformModal(false)}
        onCreateDirect={handleCreatePlatformDirect}
        onCustomize={(seed) => {
          setBuilderSeed(seed);
          setShowBuilder(true);
        }}
      />

      {showBuilder && (
        <AssessmentBuilderModal
          key={builderSeed?.id || (builderSeed ? 'platform' : 'new')}
          initialData={builderSeed}
          onClose={() => {
            setShowBuilder(false);
            setBuilderSeed(null);
          }}
          onSave={handleSaveAssessment}
        />
      )}
    </div>
  );
}
