import React, { useState } from 'react';
import Showcase from './Showcase';
import './Work.css';

const characterRoles = [
  {
    num: '01',
    name: 'Sunny',
    desc: 'A playful, witty, and funny character radiating chaotic charm and lighthearted energy.'
  },
  {
    num: '02',
    name: 'Mime Act — TEDxLNMIIT',
    desc: 'A funny and expressive physical comedy performance delivered on the TEDxLNMIIT stage using non-verbal comedic timing.'
  },
  {
    num: '03',
    name: 'ACP Pradhyuman',
    desc: 'A funny and witty character portrayal filled with humorous mannerisms, playful dialogue, and comedic timing.'
  },
  {
    num: '04',
    name: 'Mime Act — Loss & Realization',
    desc: 'A poignant silent theatre performance following a son who loses his father, coming to understand the true depth of paternal love later in life.'
  },
  {
    num: '05',
    name: 'Dev',
    desc: 'A deeply vulnerable portrait of a child abandoned by his mother, navigating grief, longing, and identity.'
  },
  {
    num: '06',
    name: 'Raheem',
    desc: 'A complex character arc tracing the journey of a warm, friendly neighbour who slowly transforms into a bitter, calculating enemy.'
  },
  {
    num: '07',
    name: 'Lord Krishna',
    desc: 'A divine, regal, and philosophical portrayal—embodying cosmic wisdom, poise, and moral leadership from the Mahabharat.'
  },
  {
    num: '08',
    name: 'Kishan',
    desc: 'A poignant character study of a poor farmer processing quiet grief, resilience, and despair after losing his wife.'
  },
  {
    num: '09',
    name: 'Mayank',
    desc: 'A tragic aspiring writer burdened by relentless financial hardships. Driven into marital conflict, he begins hallucinating a dark manifestation named Maya—ultimately succumbing to her evil influence in a catastrophic psychological downfall.'
  }
];

const videos = [
  {
    id: 'krishna',
    ytId: 'ymV2yaColF4',
    num: '01',
    tag: 'Stage Play',
    title: 'Krishna',
    desc: 'A divine, regal, and philosophical portrayal—embodying cosmic wisdom, poise, and moral leadership from the Mahabharat.'
  },
  {
    id: 'kishan',
    ytId: 'cUkCAEDES-c',
    num: '02',
    tag: 'Monoact',
    title: 'Kishan',
    desc: 'A poignant character study of a poor farmer processing quiet grief, resilience, and despair after losing his wife.'
  },
  {
    id: 'mime',
    ytId: '42wG6idkOCA',
    num: '03',
    tag: 'Mime Act',
    title: 'Silence',
    desc: 'An expressive physical comedy and poignant silent performance exploring non-verbal dramatic timing.'
  },
  {
    id: 'maya',
    ytId: 'Uey2mgTkwAw',
    num: '04',
    tag: 'Stage Play',
    title: 'Maya',
    desc: 'A psychological tragedy tracking an aspiring writer burdened by financial hardship and marital conflict.'
  }
];

const tabs = [
  { key: 'recordings', label: 'Performances' },
  { key: 'roles', label: 'Roles' },
];

const Work = () => {
  const [tab, setTab] = useState('recordings');

  return (
    <section id="work" className="page">
      <div className="page-head fade-up">
        <h2 className="page-title">The Stage</h2>
        <div className="text-tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={`text-tab ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'recordings' ? (
        <Showcase videos={videos} label="Act" variant="ticket" />
      ) : (
        <ol className="cast fade-up">
          {characterRoles.map((role) => (
            <li key={role.num} className="cast-row">
              <h3 className="cast-name">{role.name}</h3>
              <p className="cast-desc">{role.desc}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

export default Work;
