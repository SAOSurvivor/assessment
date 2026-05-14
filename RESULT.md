# Assessment Result

## ETH Balance API

I created a REST API endpoint that accepts any Ethereum wallet address as input and returns its current ETH balance.

- **RPC Provider:** [QuickNode] - I first tried with `infura` and the key that were provided in `config.js`, but the call didn't work because seems like its an invalid key. Since I didn't want to create an account in `infuria` for the API key, I just used my `Quicknode`.
- **Library:** [ethers.js]

The endpoint takes an address as a parameter, queries the Ethereum node via QuickNode's RPC, and returns the balance formatted in ETH.

I have created a video of the API call and subsequent results and sent it to you guys.

---

## I Noticed some sneaky things ;)

During the assessment I noticed intentional problems sprinkled across the following files:

- `src/config/dbHandler.js`
- `src/routes/items.js`
- `src/routes/stats.js`

Given the 60-minute time constraint and the objective of just creating and running the api, I have commented out the problematic code sections rather than fixing them in-place. If required, I can create a separate branch with proper fixes and a write-up explaining each issue and the reasoning behind the fix.
