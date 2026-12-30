import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Users,
  GitMerge,
  Database,
  ArrowRight,
  ArrowDown,
  Server,
  User,
} from 'lucide-react';
import { PROJECT_DIAGRAMS } from '../../data/diagrams';
import { ArchitectureDiagram } from './ArchitectureDiagram';

type DiagramTab = 'usecase' | 'workflow' | 'architecture' | 'model';

interface Props {
  slug: string;
  projectTitle: string;
  accent: string;
  architectureLayers: { title: string; tech: string; items: string[] }[];
  architectureSummary: string;
}

export function ProjectDiagrams({
  slug,
  projectTitle,
  accent,
  architectureLayers,
  architectureSummary,
}: Props) {
  const [tab, setTab] = useState<DiagramTab>('usecase');
  const suite = PROJECT_DIAGRAMS[slug];

  if (!suite) {
    return (
      <ArchitectureDiagram
        title={`${projectTitle} — Layered Flow`}
        layers={architectureLayers}
        accent={accent}
      />
    );
  }

  const tabs: { id: DiagramTab; label: string; Icon: typeof Users }[] = [
    { id: 'usecase', label: 'Use Case Diagram', Icon: Users },
    { id: 'workflow', label: 'Workflow Diagram', Icon: GitMerge },
    { id: 'architecture', label: 'Architecture', Icon: Layers },
    { id: 'model', label: 'Data / Class Model', Icon: Database },
  ];

  // Compute SVG positions for clean non-overlapping Use Case diagram
  const leftActors = suite.useCase.actors.filter((a) => a.side === 'left');
  const rightActors = suite.useCase.actors.filter((a) => a.side === 'right');
  const ucCount = suite.useCase.useCases.length;
  const svgW = 860;
  const svgH = Math.max(360, ucCount * 62 + 88);
  const boxX = 200;
  const boxW = 460;
  const boxY = 30;
  const boxH = svgH - 52;

  const actorPos: Record<string, { x: number; y: number }> = {};
  leftActors.forEach((a, i) => {
    const y = boxY + 60 + ((boxH - 120) / Math.max(leftActors.length, 1)) * (i + 0.5 - (leftActors.length > 1 ? 0 : 0));
    actorPos[a.id] = { x: 88, y: leftActors.length === 1 ? svgH / 2 : y };
  });
  rightActors.forEach((a, i) => {
    const y = boxY + 60 + ((boxH - 120) / Math.max(rightActors.length, 1)) * (i + 0.5);
    actorPos[a.id] = { x: svgW - 88, y: rightActors.length === 1 ? svgH / 2 : y };
  });

  const ucPos: Record<string, { x: number; y: number; rx: number; ry: number }> = {};
  const stepY = (boxH - 86) / Math.max(ucCount, 1);
  suite.useCase.useCases.forEach((uc, i) => {
    const y = boxY + 68 + stepY * i + stepY / 2;
    const x = svgW / 2 + (i % 2 === 0 ? -18 : 18);
    ucPos[uc.id] = { x, y, rx: 145, ry: 22 };
  });

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono-tabular text-[10px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
            Engineering Blueprints · Verified from README & Source
          </span>
          <h2 className="mt-0.5 text-xl font-semibold text-[var(--text-primary)]">
            Diagrams & System Design
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
          role="tablist"
          aria-label="Project diagram views"
        >
          {tabs.map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" style={active ? { color: accent } : undefined} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'usecase' && (
          <motion.div
            key="usecase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Use Case Diagram — {suite.useCase.systemTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {suite.useCase.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-[1.5px] w-4 bg-[var(--text-secondary)]" /> association
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0 w-4 border-t border-dashed" style={{ borderColor: accent }} /> «include / extend»
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2 sm:p-4">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="h-auto w-full min-w-[680px]"
                role="img"
                aria-label={`${suite.useCase.systemTitle} UML Use Case Diagram`}
              >
                <defs>
                  <marker
                    id={`arrow-${slug}`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
                  </marker>
                </defs>

                {/* System Boundary */}
                <rect
                  x={boxX}
                  y={boxY}
                  width={boxW}
                  height={boxH}
                  rx="18"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
                <text
                  x={svgW / 2}
                  y={boxY + 28}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="13"
                  fontWeight="600"
                >
                  {suite.useCase.systemTitle}
                </text>
                <line
                  x1={boxX + 24}
                  y1={boxY + 42}
                  x2={boxX + boxW - 24}
                  y2={boxY + 42}
                  stroke="var(--border)"
                  strokeWidth="1"
                />

                {/* Relationship lines (drawn underneath nodes) */}
                {suite.useCase.relations.map((rel, i) => {
                  const isFromActor = Boolean(actorPos[rel.from]);
                  const isToActor = Boolean(actorPos[rel.to]);
                  const p1 = isFromActor ? actorPos[rel.from] : ucPos[rel.from];
                  const p2 = isToActor ? actorPos[rel.to] : ucPos[rel.to];
                  if (!p1 || !p2) return null;

                  const x1 = isFromActor
                    ? p1.x + (p1.x < svgW / 2 ? 32 : -32)
                    : p1.x;
                  const y1 = p1.y;
                  const x2 = isToActor
                    ? p2.x + (p2.x < svgW / 2 ? 32 : -32)
                    : isFromActor
                    ? p2.x + (p1.x < p2.x ? -ucPos[rel.to].rx : ucPos[rel.to].rx)
                    : p2.x;
                  const y2 = p2.y;
                  const isDashed = rel.type === 'include' || rel.type === 'extend';

                  return (
                    <g key={i}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isDashed ? accent : 'var(--text-muted)'}
                        strokeWidth={isDashed ? '1.3' : '1.2'}
                        strokeDasharray={isDashed ? '5 4' : undefined}
                        strokeOpacity={isDashed ? '0.8' : '0.55'}
                        markerEnd={isDashed ? `url(#arrow-${slug})` : undefined}
                      />
                    </g>
                  );
                })}

                {/* Use Case Ellipses */}
                {suite.useCase.useCases.map((uc) => {
                  const pos = ucPos[uc.id];
                  return (
                    <g key={uc.id}>
                      <ellipse
                        cx={pos.x}
                        cy={pos.y}
                        rx={pos.rx}
                        ry={pos.ry}
                        fill="var(--bg)"
                        stroke={accent}
                        strokeOpacity="0.65"
                        strokeWidth="1.4"
                      />
                      <text
                        x={pos.x}
                        y={uc.sublabel ? pos.y - 2 : pos.y + 4}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        {uc.label}
                      </text>
                      {uc.sublabel && (
                        <text
                          x={pos.x}
                          y={pos.y + 12}
                          textAnchor="middle"
                          fill="var(--text-muted)"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {uc.sublabel}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Actors */}
                {suite.useCase.actors.map((actor) => {
                  const pos = actorPos[actor.id];
                  const isExternalSystem = actor.side === 'right';
                  return (
                    <g key={actor.id} transform={`translate(${pos.x}, ${pos.y})`}>
                      {isExternalSystem ? (
                        <>
                          <rect
                            x="-24"
                            y="-20"
                            width="48"
                            height="38"
                            rx="10"
                            fill="var(--bg-elevated)"
                            stroke={accent}
                            strokeWidth="1.4"
                          />
                          <circle cx="-8" cy="-4" r="3" fill={accent} />
                          <rect x="-1" y="-6" width="12" height="4" rx="2" fill="var(--text-muted)" />
                          <rect x="-12" y="4" width="24" height="4" rx="2" fill="var(--text-muted)" />
                          <text
                            x="0"
                            y="34"
                            textAnchor="middle"
                            fill="var(--text-primary)"
                            fontSize="10.5"
                            fontWeight="600"
                          >
                            {actor.label}
                          </text>
                          <text
                            x="0"
                            y="46"
                            textAnchor="middle"
                            fill="var(--text-muted)"
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            «system»
                          </text>
                        </>
                      ) : (
                        <>
                          <circle cx="0" cy="-18" r="9" fill="var(--bg-elevated)" stroke="var(--text-primary)" strokeWidth="1.6" />
                          <line x1="0" y1="-9" x2="0" y2="10" stroke="var(--text-primary)" strokeWidth="1.6" />
                          <line x1="-13" y1="-1" x2="13" y2="-1" stroke="var(--text-primary)" strokeWidth="1.6" />
                          <line x1="0" y1="10" x2="-10" y2="23" stroke="var(--text-primary)" strokeWidth="1.6" />
                          <line x1="0" y1="10" x2="10" y2="23" stroke="var(--text-primary)" strokeWidth="1.6" />
                          <text
                            x="0"
                            y="39"
                            textAnchor="middle"
                            fill="var(--text-primary)"
                            fontSize="10.5"
                            fontWeight="600"
                          >
                            {actor.label}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <User className="h-3 w-3" /> Human actors initiate flows
              </span>
              <span className="inline-flex items-center gap-1">
                <Server className="h-3 w-3" /> External/subsystem actors process dependencies
              </span>
            </div>
          </motion.div>
        )}

        {tab === 'workflow' && (
          <motion.div
            key="workflow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Workflow Diagram — {suite.workflow.title}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {suite.workflow.subtitle}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              {suite.workflow.steps.map((step, i) => (
                <div key={step.id} className="relative flex flex-col">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--border-strong)]">
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span
                          className="font-mono-tabular rounded px-1.5 py-0.5 text-[10px] font-semibold text-white"
                          style={{ backgroundColor: accent }}
                        >
                          {step.stage}
                        </span>
                        <span className="font-mono-tabular text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                          {step.layer}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                        {step.detail}
                      </p>
                    </div>
                    {step.io && (
                      <div className="mt-3 border-t border-[var(--border)] pt-2 font-mono-tabular text-[10px] text-[var(--text-muted)]">
                        Output: <span className="text-[var(--text-primary)]">{step.io}</span>
                      </div>
                    )}
                  </div>

                  {i < suite.workflow.steps.length - 1 && (
                    <>
                      <ArrowRight className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5 text-[var(--text-muted)] lg:block" />
                      <div className="flex justify-center py-1 lg:hidden">
                        <ArrowDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'architecture' && (
          <motion.div
            key="architecture"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {architectureSummary}
            </p>
            <ArchitectureDiagram
              title={`${projectTitle} — Layered Flow`}
              layers={architectureLayers}
              accent={accent}
            />
          </motion.div>
        )}

        {tab === 'model' && (
          <motion.div
            key="model"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {suite.model.title}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {suite.model.subtitle}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {suite.model.entities.map((ent) => (
                <div
                  key={ent.name}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]"
                >
                  <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5">
                    <span
                      className="font-mono-tabular block text-[9.5px] uppercase tracking-[0.14em]"
                      style={{ color: accent }}
                    >
                      «{ent.kind}»
                    </span>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">{ent.name}</h4>
                  </div>
                  <ul className="space-y-1.5 p-4 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    {ent.fields.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {ent.relationNote && (
                    <div className="border-t border-[var(--border)] px-4 py-2 text-[10.5px] text-[var(--text-muted)]">
                      {ent.relationNote}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
