# ethers/v5-to-v6

Automated migration from **ethers.js v5** to **ethers.js v6** using [Codemod](https://codemod.com).

Automates **80%+ of the migration** with zero false positives. Handles the five main breaking change categories deterministically, with an AI step for edge cases.

---

## What It Migrates

### ✅ Automated (deterministic)

| Category | Examples | Count |
|---|---|---|
| `ethers.utils.*` removal | `parseEther`, `formatEther`, `keccak256`, `hexlify`, `arrayify`, `getAddress`, 25+ more | ~850 patterns |
| `ethers.providers.*` removal | `Web3Provider→BrowserProvider`, `JsonRpcProvider`, type annotations | ~230 patterns |
| `ethers.constants.*` migration | `AddressZero→ZeroAddress`, `MaxUint256`, `Zero→0n`, `One→1n` | ~160 patterns |
| `BigNumber` → `BigInt` | `BigNumber.from()→BigInt()`, `.toNumber()→Number()`, `.isZero()→===0n` | ~200 patterns |
| Renamed APIs | `solidityKeccak256→solidityPackedKeccak256`, `solidityPack→solidityPacked`, base58/64 | ~70 patterns |

### 🤖 AI-assisted (edge cases)

- `provider.getGasPrice()` → `(await provider.getFeeData()).gasPrice`
- BigNumber arithmetic chains (`.add()`, `.sub()`, `.mul()`)
- Error code type changes (`string` → `number`)
- Contract call overrides with BigNumber types

---

## Usage

### Run from registry
```bash
npx codemod ethers/v5-to-v6 -t ./your-project
```

### Run locally
```bash
git clone https://github.com/YOUR_USERNAME/ethers-v5-to-v6
cd ethers-v5-to-v6
npx codemod workflow run -w workflow.yaml -t /path/to/your/project
```

### Test a single transform
```bash
npx codemod jssg run ./transforms/utils-namespace.ts ./src --language tsx
```

### Run tests
```bash
npx codemod jssg test ./transforms/utils-namespace.ts --language tsx
npx codemod jssg test ./transforms/providers-namespace.ts --language tsx
npx codemod jssg test ./transforms/constants.ts --language tsx
npx codemod jssg test ./transforms/bignumber.ts --language tsx
npx codemod jssg test ./transforms/renamed-utils.ts --language tsx
```

---

## Project Structure

```
ethers-v5-to-v6/
├── codemod.json              # Package manifest
├── workflow.yaml             # Orchestrates all transforms + AI step
├── transforms/
│   ├── utils-namespace.ts    # ethers.utils.* → ethers.*
│   ├── providers-namespace.ts # ethers.providers.* → ethers.*
│   ├── constants.ts          # ethers.constants.* → named exports
│   ├── bignumber.ts          # BigNumber → BigInt
│   └── renamed-utils.ts      # solidityKeccak256, base58/64 renames
├── tests/
│   ├── utils-namespace/      # input.ts + expected.ts
│   ├── providers-namespace/  # input.ts + expected.ts
│   ├── constants/            # input.ts + expected.ts
│   ├── bignumber/            # input.ts + expected.ts
│   └── imports/              # input.ts + expected.ts
└── CASE_STUDY.md             # Real-world migration results
```

---

## After Running

Your repo will still need manual attention for:

1. **BigNumber arithmetic** — `.add()/.sub()/.mul()/.div()` calls on BigNumber variables
2. **`provider.getGasPrice()`** — replace with `(await provider.getFeeData()).gasPrice`
3. **Error handling** — `error.code` is now a number, not a string
4. **Test updates** — update any tests that mock BigNumber values

---

## References

- [ethers v6 migration guide](https://docs.ethers.org/v6/migrating/)
- [Codemod jssg docs](https://docs.codemod.com)
- [Case study](./CASE_STUDY.md)
