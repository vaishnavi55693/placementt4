import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

function ProgressBar({ value }) {
  return (
    <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

function SectionTitle({ children }) {
  return <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{children}</h3>;
}

export default function AnalysisResultView({ entry }) {
  if (!entry) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No analysis available</CardTitle>
          <CardDescription>Run an analysis from Practice to generate results.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const groupedSkills = Object.entries(entry.extractedSkills || {});

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Readiness Score</CardTitle>
          <CardDescription>
            {entry.company || "Unknown Company"} {entry.role ? `| ${entry.role}` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-4xl font-bold text-slate-900">{entry.readinessScore}/100</p>
          <ProgressBar value={entry.readinessScore} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Key Skills Extracted</CardTitle>
          <CardDescription>Grouped from the provided JD text using offline heuristics.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {groupedSkills.map(([category, skills]) => (
            <div key={category} className="space-y-2">
              <SectionTitle>{category}</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Round-wise Preparation Checklist</CardTitle>
          <CardDescription>Template-driven checklist adjusted for detected skills.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {Object.entries(entry.checklist || {}).map(([round, items]) => (
            <div key={round} className="space-y-2">
              <SectionTitle>{round}</SectionTitle>
              <ul className="space-y-1 text-sm text-slate-700">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="pt-1 text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7-day Plan</CardTitle>
          <CardDescription>Execution plan aligned to your detected stack.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {(entry.plan || []).map((day) => (
            <div key={day.day} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm font-semibold text-slate-900">
                {day.day}: {day.focus}
              </p>
              <ul className="mt-1 space-y-1 text-sm text-slate-700">
                {(day.tasks || []).map((task) => (
                  <li key={task}>• {task}</li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>10 Likely Interview Questions</CardTitle>
          <CardDescription>Skill-specific questions generated from detected technologies.</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2 text-sm text-slate-700">
            {(entry.questions || []).map((question, index) => (
              <li key={question}>
                <span className="mr-2 font-semibold text-slate-900">{index + 1}.</span>
                {question}
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
