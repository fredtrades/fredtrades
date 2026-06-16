/**
 * Google Analytics 4 Event Tracking Hook
 * Provides utility function to track affiliate clicks and other events
 */

export const useGoogleAnalytics = () => {
  const trackAffiliateClick = (firmName: string, firmId: string) => {
    // Check if gtag is available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', `affiliate_click_${firmId}`, {
        firm_name: firmName,
        firm_id: firmId,
        event_category: 'affiliate',
        event_label: firmName,
      });
    }
  };

  const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, eventData || {});
    }
  };

  return {
    trackAffiliateClick,
    trackEvent,
  };
};
