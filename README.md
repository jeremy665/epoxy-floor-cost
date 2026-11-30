# epoxy-floor-cost

Zero-dependency TypeScript/ESM library for estimating epoxy and polyaspartic garage floor coating costs, concrete prep adders, coating gallon coverage, and vinyl flake weights.

Powers the interactive web calculator at [epoxygaragefloorcost.com](https://epoxygaragefloorcost.com).

## Install

```bash
npm install epoxy-floor-cost
```

## Usage

```js
import { estimateEpoxyFloorCost } from 'epoxy-floor-cost';

const estimate = estimateEpoxyFloorCost({
  sqFt: 440,
  system: 'pro_flake',
  condition: 'minor_cracks',
  flakeBroadcast: 'full',
});
console.log(estimate.totalUsd); // { low: 2530, midpoint: 3520, high: 4510 }
```

## License

MIT
