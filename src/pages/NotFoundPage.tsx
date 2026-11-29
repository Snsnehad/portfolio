import { Link } from 'react-router';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SceneLayout } from '../layout/SceneLayout';

export default function NotFoundPage() {
  useDocumentMeta('Lost in space', 'This page does not exist.');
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
