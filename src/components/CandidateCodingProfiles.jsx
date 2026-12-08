import React from 'react';
import {
  ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip,
} from 'recharts';
import { GitBranch, Code2, ExternalLink, Link2Off } from 'lucide-react';

function LinkedinIcon({ color = '#2563EB', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function CandidateSocialStrip({ student }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px',
        borderRadius: 8, border: '1px solid #E2E8F0', background: student?.linkedin ? '#EFF6FF' : '#F8FAFC',
        fontSize: 12,
      }}>
        <LinkedinIcon size={14} color={student?.linkedin ? '#2563EB' : '#94A3B8'} />
        <span style={{ fontWeight: 600, color: '#334155' }}>LinkedIn:</span>
        {student?.linkedin ? (
          <a
            href={`https://${student.linkedin}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#2563EB', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {student.linkedin}
            <ExternalLink size={11} />
          </a>
        ) : (
          <span style={{ color: '#94A3B8', fontStyle: 'italic' }}>Not linked</span>
        )}
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px',
        borderRadius: 8, border: '1px solid #E2E8F0', background: student?.github ? '#F0FDF4' : '#F8FAFC',
        fontSize: 12,
      }}>
        <GitBranch size={14} color={student?.github ? '#16A34A' : '#94A3B8'} />
        <span style={{ fontWeight: 600, color: '#334155' }}>GitHub:</span>
        {student?.github ? (
          <a
            href={`https://${student.github}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#16A34A', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {student.github}
            <ExternalLink size={11} />
          </a>
        ) : (
          <span style={{ color: '#94A3B8', fontStyle: 'italic' }}>Not linked</span>
        )}
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px',
        borderRadius: 8, border: '1px solid #E2E8F0', background: student?.leetcode ? '#FFFBEB' : '#F8FAFC',
        fontSize: 12,
      }}>
        <Code2 size={14} color={student?.leetcode ? '#D97706' : '#94A3B8'} />
        <span style={{ fontWeight: 600, color: '#334155' }}>LeetCode:</span>
        {student?.leetcode ? (
          <a
            href={`https://${student.leetcode}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#D97706', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {student.leetcode}
            <ExternalLink size={11} />
          </a>
        ) : (
          <span style={{ color: '#94A3B8', fontStyle: 'italic' }}>Not linked</span>
        )}
      </div>
    </div>
  );
}

export default function CandidateCodingProfiles({ student }) {
  const gh = student?.github && student?.githubProfile ? student.githubProfile : null;
  const lc = student?.leetcode && student?.leetcodeProfile ? student.leetcodeProfile : null;

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <CandidateSocialStrip student={student} />

      <div className="grid-2" style={{ gap: 12 }}>
        {/* GitHub Small Box UI */}
        <div style={{
          border: '1px solid #E2E8F0',
          borderRadius: 10,
          padding: 14,
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 7, background: '#F0FDF4',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GitBranch size={15} color="#16A34A" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>GitHub Commit History</div>
                <div style={{ fontSize: 11, color: '#64748B' }}>
                  {student?.github ? student.github : 'Profile not linked'}
                </div>
              </div>
            </div>
            {gh && (
              <span className="badge badge-success" style={{ fontSize: 11 }}>
                {gh.commitsTotal} commits
              </span>
            )}
          </div>

          {gh ? (
            <>
              <div style={{ display: 'flex', gap: 12, fontSize: 11.5, color: '#475569' }}>
                <span><strong>{gh.repos}</strong> Repos</span>
                <span><strong>{gh.streakDays}d</strong> Streak</span>
                <span style={{ marginLeft: 'auto', color: '#64748B' }}>6-mo activity</span>
              </div>
              <div style={{ height: 110, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gh.commitHistory} margin={{ top: 4, right: 4, left: -26, bottom: 0 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0', padding: '6px 10px' }}
                      formatter={(val) => [`${val} commits`, 'Commits']}
                    />
                    <Bar dataKey="commits" fill="#16A34A" radius={[4, 4, 0, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {gh.topLanguages?.length > 0 && (
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {gh.topLanguages.map(lang => (
                    <span key={lang} className="badge badge-gray" style={{ fontSize: 10.5 }}>{lang}</span>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{
              flex: 1, minHeight: 130, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 6,
              background: '#F8FAFC', borderRadius: 8, border: '1px dashed #CBD5E1', padding: 16, textAlign: 'center',
            }}>
              <Link2Off size={20} color="#94A3B8" />
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#475569' }}>GitHub Not Linked</div>
              <div style={{ fontSize: 11, color: '#94A3B8' }}>
                Candidate has not linked a GitHub account yet.
              </div>
            </div>
          )}
        </div>

        {/* LeetCode Small Box UI */}
        <div style={{
          border: '1px solid #E2E8F0',
          borderRadius: 10,
          padding: 14,
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 7, background: '#FFFBEB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Code2 size={15} color="#D97706" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>LeetCode Problem History</div>
                <div style={{ fontSize: 11, color: '#64748B' }}>
                  {student?.leetcode ? student.leetcode : 'Profile not linked'}
                </div>
              </div>
            </div>
            {lc && (
              <span className="badge badge-warning" style={{ fontSize: 11 }}>
                {lc.totalSolved} solved
              </span>
            )}
          </div>

          {lc ? (
            <>
              <div style={{ display: 'flex', gap: 8, fontSize: 11, flexWrap: 'wrap' }}>
                <span style={{ color: '#16A34A', fontWeight: 600 }}>Easy: {lc.easy}</span>
                <span style={{ color: '#D97706', fontWeight: 600 }}>Med: {lc.medium}</span>
                <span style={{ color: '#DC2626', fontWeight: 600 }}>Hard: {lc.hard}</span>
                <span style={{ marginLeft: 'auto', color: '#64748B' }}>Streak: {lc.streakDays}d</span>
              </div>
              <div style={{ height: 110, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={lc.solvedHistory} margin={{ top: 4, right: 4, left: -26, bottom: 0 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0', padding: '6px 10px' }}
                      formatter={(val) => [`${val} solved`, 'Problems']}
                    />
                    <Area
                      type="monotone"
                      dataKey="solved"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      fill="#FEF3C7"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ fontSize: 11, color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                <span>Global Rank: #{lc.ranking}</span>
                <span>Simulated frontend stats</span>
              </div>
            </>
          ) : (
            <div style={{
              flex: 1, minHeight: 130, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 6,
              background: '#F8FAFC', borderRadius: 8, border: '1px dashed #CBD5E1', padding: 16, textAlign: 'center',
            }}>
              <Link2Off size={20} color="#94A3B8" />
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#475569' }}>LeetCode Not Linked</div>
              <div style={{ fontSize: 11, color: '#94A3B8' }}>
                Candidate has not linked a LeetCode account yet.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
