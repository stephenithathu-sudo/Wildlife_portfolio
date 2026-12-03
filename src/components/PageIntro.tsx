import './PageIntro.css';

interface PageIntroProps {
  eyebrow: string;
  title: string;
  lead?: string;
}

export function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <header className="page-intro">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-intro__title">{title}</h1>
        {lead && <p className="lead-copy page-intro__lead">{lead}</p>}
      </div>
    </header>
  );
}
