# Google Analytics 4 Setup Guide

## Overview
This project includes Google Analytics 4 (GA4) event tracking for affiliate button clicks. Each click on a "Get Deal" button is tracked as a separate event with the prop firm name as a parameter.

## Setup Instructions

### 1. Create a Google Analytics 4 Property
1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new property or use an existing one
3. Create a web data stream for your domain
4. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`)

### 2. Add Measurement ID to the Project
Replace `G-XXXXXXXXXX` in `client/index.html` (lines 14 and 19) with your actual Measurement ID:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID_HERE"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR_ID_HERE');
</script>
```

### 3. Verify Events in GA4
1. Go to your GA4 property
2. Navigate to **Real-time** → **Events** to see live events
3. Look for events like:
   - `affiliate_click_lucidtrading`
   - `affiliate_click_tradeify`
   - `affiliate_click_alphafutures`
   - `affiliate_click_fundedfuturesfamily`
   - `affiliate_click_fundednext`
   - `affiliate_click_myfundedfutures`
   - `affiliate_click_tradecopia`

## Event Details

### Event Name Format
`affiliate_click_{firm_id}`

Where `{firm_id}` is the prop firm name in lowercase with spaces removed.

### Event Parameters
Each event includes:
- **firm_name**: Full name of the prop firm (e.g., "Lucid Trading")
- **firm_id**: Lowercase firm name without spaces (e.g., "lucidtrading")
- **event_category**: Always "affiliate"
- **event_label**: Same as firm_name

## Example Events

| Prop Firm | Event Name | firm_name | firm_id |
|-----------|-----------|-----------|---------|
| Lucid Trading | affiliate_click_lucidtrading | Lucid Trading | lucidtrading |
| Tradeify | affiliate_click_tradeify | Tradeify | tradeify |
| AlphaFutures | affiliate_click_alphafutures | AlphaFutures | alphafutures |
| FundedFuturesFamily | affiliate_click_fundedfuturesfamily | FundedFuturesFamily | fundedfuturesfamily |
| FundedNext | affiliate_click_fundednext | FundedNext | fundednext |
| MyFundedFutures | affiliate_click_myfundedfutures | MyFundedFutures | myfundedfutures |
| Tradecopia | affiliate_click_tradecopia | Tradecopia | tradecopia |

## Tracking Implementation

The tracking is implemented in:
- **Hook**: `client/src/hooks/useGoogleAnalytics.ts`
- **Component**: `client/src/components/DealsSection.tsx`

Each "Get Deal" button in the DealsSection automatically tracks clicks via the `handleAffiliateClick()` function.

## Viewing Analytics

### In GA4 Dashboard
1. **Real-time Events**: See live clicks as they happen
2. **Events Report**: Go to **Reports** → **Events** to see aggregated data
3. **Custom Reports**: Create custom reports to compare affiliate performance
4. **Conversions**: Set up conversion goals if needed

### Create a Custom Report
1. Go to **Reports** → **Create Report**
2. Add dimension: Event name
3. Add metric: Event count
4. Filter by event_category = "affiliate"

This will show you exactly how many clicks each prop firm receives.

## Testing

To test locally:
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Click a "Get Deal" button
4. Check that no errors appear in the console
5. The event will be sent to GA4 (visible in GA4 Real-time after ~30 seconds)

## Troubleshooting

### Events Not Appearing
- Ensure your Measurement ID is correct in `index.html`
- Check that GA4 property is properly configured
- Allow 24-48 hours for historical data to appear in reports
- Real-time events should appear within 30 seconds

### Event Names Not Matching
- Verify the prop firm names in `DealsSection.tsx` match the expected format
- Event names are automatically generated from firm names (lowercase, no spaces)

## Future Enhancements

Consider adding tracking for:
- Form submissions (newsletter signup)
- Video plays
- Section scrolls
- Button hovers
- External link clicks
- Time on page
