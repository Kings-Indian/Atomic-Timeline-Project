import React, { useState } from 'react';

const timeline = [
  {
    name: 'Democritus',
    year: 'c. 465 BCE',
    concept: 'Democritus of Abdera, a Greek philosopher, proposed the idea of “atomos”: tiny, indivisible units of matter. He argued that everything is made up of these eternal particles moving through empty space. While no experiment supported it, this was the first atomic hypothesis.',
    contribution: 'First to propose that matter is composed of indivisible particles called atoms.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/a9d64c92127775c40dc9b60c0ed387d5408480a2_democritus2-e1449516629816.jpg',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/f12e86c4f7c0571c2f16967661572d325875f76d_download.jpg',
    illustration: 'Small solid dots representing indivisible atoms.'
  },
  {
    name: 'John Dalton',
    year: 'September 6, 1803',
    concept: 'On September 6, 1803, Dalton presented his Atomic Theory to the Manchester Literary and Philosophical Society. He stated that all matter is made of indivisible atoms, atoms of the same element are identical, and atoms combine in whole-number ratios to form compounds.',
    contribution: 'Developed the first scientific atomic theory supported by experimental evidence.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/5813a90828eabfb8f6cc2a303517c1f9eb3307c0_john-dalton.webp',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/386c4a7f46915f4a9c2464356c078965c8005b71_download.jpg',
    illustration: 'Solid sphere model (like a billiard ball).'
  },
  {
    name: 'J.J. Thomson',
    year: 'April 30, 1897',
    concept: 'On April 30, 1897, Thomson announced his discovery of the electron through cathode ray experiments at the Royal Institution in London. He proposed the Plum Pudding Model in 1904, where electrons were embedded in a positively charged sphere.',
    contribution: 'Discovered the electron and proposed the Plum Pudding atomic model.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/c2e71bfd15f754dcad43bf0ceebd873efd0b8449_j.j_thomson.jpg',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/b4743d54f1888c955de2b2e4df10694c5d72d153_william-thomson-atom-charge-sphere-electrons.webp',
    illustration: 'Circle with embedded “dots” (electrons).'
  },
  {
    name: 'Ernest Rutherford',
    year: 'May 1911',
    concept: 'In May 1911, Rutherford published results from his gold foil experiment (conducted 1908–1911). He concluded that atoms contain a dense, positively charged nucleus with electrons orbiting far around it, and that most of an atom is empty space.',
    contribution: 'Discovered the nucleus and proposed the nuclear model of the atom.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/1e1bbc1e9d72f8380eeaa3abeda91ab588056cbb_rutherford-12860-content-portrait-mobile-tiny.webp',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/36f2f90da4ccdf346e7fd54f3c483c3654624498_download.png',
    illustration: 'Tiny nucleus in the center with electrons orbiting far away.'
  },
  {
    name: 'Niels Bohr',
    year: 'July 1913',
    concept: 'In July 1913, Bohr published his paper “On the Constitution of Atoms and Molecules”, introducing the Bohr Model. He proposed that electrons travel in fixed orbits (energy levels) around the nucleus and emit or absorb energy when moving between levels.',
    contribution: 'Proposed the Bohr Model with electrons in fixed energy levels.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/d032b497299d393909da35c8e8272a58c6e4c3ed_niels_bohr_date_unverified_loc_0.jpg',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/9ca805b5938f90c75a7b451c61f49a07f82603be_image.png',
    illustration: 'Nucleus with circular electron orbits (energy shells).'
  },
  {
    name: 'Erwin Schrödinger',
    year: 'January 1926',
    concept: 'In January 1926, Schrödinger published his wave equation, forming the basis of the Quantum Mechanical Model of the atom. He argued that electrons exist in regions of probability (orbitals) rather than fixed paths, leading to the electron cloud model.',
    contribution: 'Created the electron cloud model using quantum wave mechanics.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/d7a6fe8506ec44209c3caa305067413594cc5165_download.jpg',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/04bcd410a959b7d812dc2cd861c59072c788f8ce_8b3673f8be2ee7dc497247db9e211b76.png',
    illustration: 'Nucleus with fuzzy, cloud-like regions for electrons.'
  },
  {
    name: 'James Chadwick',
    year: 'February 17, 1932',
    concept: 'On February 17, 1932, James Chadwick published his discovery of the neutron after bombarding beryllium with alpha particles and observing radiation consisting of neutral particles. This explained the missing mass in atoms and nuclear stability.',
    contribution: 'Discovered the neutron, completing the modern atomic model.',
    personImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/0abfad5ec0edbdfdaf4c4808e1ec19cb3364296d_chadwick.jpg',
    modelImage: 'https://hc-cdn.hel1.your-objectstorage.com/s/v3/da0e6db81c97883503cd7a625fda0576d87880bb_carbon_atom_bohr_model5298904902770685917.png',
    illustration: 'Nucleus containing both protons (+) and neutrons (0), surrounded by electron cloud.'
  }
];

export default function AtomicTimelineTabs({ activeIdx, setActiveIdx }: { activeIdx: number, setActiveIdx: (idx: number) => void }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
  <div className="flex border-b mb-6">
        {timeline.map((item, idx) => (
          <button
            key={idx}
            className={`py-2 px-4 whitespace-nowrap focus:outline-none transition-colors border-b-2 ${activeIdx === idx ? 'border-blue-500 text-blue-700 font-bold' : 'border-transparent text-gray-600'}`}
            onClick={() => setActiveIdx(idx)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="overflow-y-auto max-h-[70vh] p-4 bg-white rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row items-center">
          <div className="flex flex-col items-center md:w-1/2 mb-4 md:mb-0">
            <img src={timeline[activeIdx].personImage} alt={timeline[activeIdx].name + ' portrait'} className="w-24 h-24 rounded-full object-cover border-4 border-blue-300 mb-2" />
            <span className="font-semibold text-lg mt-1">{timeline[activeIdx].name}</span>
            <span className="text-gray-500">{timeline[activeIdx].year}</span>
          </div>
          <div className="flex flex-col items-center md:w-1/2">
            <img src={timeline[activeIdx].modelImage} alt={timeline[activeIdx].name + ' atomic model'} className="w-24 h-24 object-contain border-4 border-green-300 mb-2" />
            <span className="italic text-sm text-gray-600">Model Illustration</span>
          </div>
        </div>
        <div className="mt-6">
          <p className="mb-2"><strong>Idea/Concept:</strong> {timeline[activeIdx].concept}</p>
          <p className="mb-2"><strong>Contribution:</strong> {timeline[activeIdx].contribution}</p>
        </div>
      </div>
    </div>
  );
}