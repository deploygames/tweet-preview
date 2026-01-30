# Tweet Preview

Simple tweet preview tool using [react-tweet](https://react-tweet.vercel.app/).

## Usage

Add tweet IDs to the URL:

```
https://tweet-preview.vercel.app?ids=1234567890,0987654321&q=keyword
```

Parameters:
- `ids` - Comma-separated tweet IDs (required)
- `q` or `keyword` - Optional keyword label

## Development

```bash
pnpm install
pnpm dev
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/deploygames/tweet-preview)
