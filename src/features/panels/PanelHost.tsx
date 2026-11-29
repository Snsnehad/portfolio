import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useUi } from '../../state/ui';
import { ItemPanel } from './ItemPanel';
import { panelModel } from './model';

/**
 * Desktop: a projected frame that slides in on the right only while something is selected.
 * Content cross-fades per item (CSS); Esc or × closes it.
 */
export function PanelHost() {
  const { selected, select } = useUi();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [selected]);

  if (!selected) return null;

  return (
    <aside className="frame frame--slide" aria-label="Details">
      <span className="br br--a" /><span className="br br--b" /><span className="br br--c" /><span className="br br--d" />
      <div ref={scroller} className="frame-scroll">
        <div key={selected} className="panel-in">
          <button type="button" className="frame-close" onClick={() => select(null)} aria-label="Close details">
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <ItemPanel model={panelModel(selected)} headingId="panel-title" onPick={select} />
        </div>
      </div>
    </aside>
  );
}
