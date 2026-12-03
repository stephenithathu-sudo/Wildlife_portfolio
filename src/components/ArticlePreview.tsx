import { Link } from 'react-router-dom';
import { EditorialImage } from './EditorialImage';
import './ArticlePreview.css';

export interface ArticlePreviewProps {
  to: string;
  eyebrow: string;
  title: string;
  excerpt: string;
  meta: string;
  image?: {
    src: string;
    alt: string;
    aspectRatio?: '16 / 9' | '3 / 2' | '3 / 4' | '4 / 3';
  };
  layout?: 'vertical' | 'horizontal';
}

export function ArticlePreview({
  to,
  eyebrow,
  title,
  excerpt,
  meta,
  image,
  layout = 'vertical',
}: ArticlePreviewProps) {
  return (
    <article className={`article-preview article-preview--${layout}`}>
      {image && (
        <Link to={to} className="article-preview__media" aria-label={title}>
          <EditorialImage
            src={image.src}
            alt={image.alt}
            aspectRatio={image.aspectRatio ?? '3 / 2'}
          />
        </Link>
      )}
      <div className="article-preview__body">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="article-preview__title">
          <Link to={to} className="article-preview__title-link">
            {title}
          </Link>
        </h3>
        <p className="article-preview__excerpt">{excerpt}</p>
        <div className="article-preview__footer">
          <span className="meta-text">{meta}</span>
          <Link to={to} className="article-preview__read-link">
            Read story →
          </Link>
        </div>
      </div>
    </article>
  );
}
