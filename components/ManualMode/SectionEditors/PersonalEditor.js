'use client';

import Step1Personal from '../../AIMode/Step1Personal';

export default function PersonalEditor() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-white px-4 pt-4">Personal Information</h2>
      <Step1Personal />
    </div>
  );
}
