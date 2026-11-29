import { profile } from '../content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { MOBILE_QUERY, UiProvider } from '../state/ui';
import { DesktopUniverse } from '../features/universe/DesktopUniverse';
import { MobileUniverse } from '../features/universe/MobileUniverse';

export default function HomePage() {
  const mobile = useMediaQuery(MOBILE_QUERY);
  useDocumentMeta(null, `${profile.name} is a backend engineer in Noida building APIs and AI search systems with Python, FastAPI, Node.js, Qdrant, RAG and MCP.`);
  return <UiProvider>{mobile ? <MobileUniverse /> : <DesktopUniverse />}</UiProvider>;
}
