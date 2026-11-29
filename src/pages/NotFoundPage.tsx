import { Link } from 'react-router';
import { NOT_FOUND_META } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

export default function NotFoundPage() {
  useDocumentMeta(NOT_FOUND_META);
  return (
    <SceneLayout say="That coordinate isn't in my index.">
      <header className="page-head">
        <div className="kicker">404 · NO RESULTS</div>
        <h1 className="page-title">Lost in <i>space</i></h1>
        <p className="page-lede">Nothing lives at this address. The universe is this way.</p>
        <div className="cta-row"><Link to="/" viewTransition className="btn-solid">Back to the universe</Link></div>
      </header>
    </SceneLayout>
  );
}
