import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { UiProvider } from '../state/ui';
import { BentoHome } from '../features/home/BentoHome';

export default function HomePage() {
  useDocumentMeta();
  return <UiProvider><BentoHome /></UiProvider>;
}
