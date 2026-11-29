import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useUi } from '../../state/ui';
import { ItemPanel } from './ItemPanel';
import { panelModel } from './model';

/** Desktop: a projected frame docked on the right of the stage. Content fades in per item (CSS). */
export function PanelHost() {
  const { selected, select } = useUi();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [selected]);

  return (
    <aside className="frame" aria-label="Details">
      <span className="br br--a" /><span className="br br--b" /><span className="br br--c" /><span className="br br--d" />
      <div ref={scroller} className="frame-scroll">
        {selected ? (
          <div key={selected} className="panel-in">
            <button type="button" className="frame-close" onClick={() => select(null)} aria-label="Close details">
              <X size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <ItemPanel model={panelModel(selected)} headingId="panel-title" onPick={select} />
          </div>
        ) : (
          <div key="empty" className="frame-empty panel-in">
            <div className="kicker">NOTHING SELECTED</div>
            <p className="p-text">Click anything that glows: a skill in orbit, a project system, the experience trail, or Nyra herself.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
