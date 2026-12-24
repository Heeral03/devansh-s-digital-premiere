import React, { useState } from 'react';
import Showcase from './Showcase';

const groups = {
  recent: {
    label: 'Recent Work',
    films: [
      { id: 'jhumka', ytId: 'h9FCaIO2Bg4', title: 'Jhumka' },
      { id: 'eddie-monologue', ytId: 'oMrEbUL_qfg', title: 'Eddie Monologue; from A view of the bridge' },
      { id: 'hamlet', ytId: '3g3MioCVho8', title: 'Hamlet' },
      { id: 'missed-call', ytId: 'btycjL05xGo', title: 'Missed Call !' },
      { id: 'her-name-was-gale', ytId: 'Wcna9rHm2To', title: 'Her name was gale' },
    ],
  },
  more: {
    label: 'More Films',
    films: [
      { id: 'pyasa-monologue', ytId: 's12wZIqclto', title: 'Pyasa Movie Monologue' },
      { id: 'never-posted', ytId: 'B9p_xqOTKFM', title: 'Unreleased Monologue' },
      { id: 'placement-season', ytId: 'D8ZD15NML7U', title: 'Placement Season' },
      { id: 'we-are-all-broken', ytId: 'LWF7ijSbgKs', title: 'We Are All Broken' },
    ],
  },
};

const FilmsReels = () => {
  const [group, setGroup] = useState('recent');

  return (
    <section id="films" className="page">
      <div className="page-head fade-up">
        <h2 className="page-title">Films</h2>
        <div className="text-tabs" role="tablist">
          {Object.entries(groups).map(([key, g]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={group === key}
              className={`text-tab ${group === key ? 'active' : ''}`}
              onClick={() => setGroup(key)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <Showcase key={group} videos={groups[group].films} />
    </section>
  );
};

export default FilmsReels;
