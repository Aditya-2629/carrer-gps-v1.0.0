import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {CraftureHero} from './CraftureHero';

registerRoot(() => <Composition id="CraftureHero" component={CraftureHero} durationInFrames={194} fps={30} width={864} height={504} />);
