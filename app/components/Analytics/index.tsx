"use client";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import SuspenseWrapper from "../SuspenseWrapper";

// Google Analytics configuration
const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-XXXXXXXXXX";

// Google Analytics gtag function
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void;
  }
}

// Track page views
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track events
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track business events
export const trackBusinessEvent = {
  // Phone call tracking
  phoneCall: (source: string) => {
    trackEvent("phone_call", "contact", source);
  },

  // Form submissions
  formSubmit: (formType: string) => {
    trackEvent("form_submit", "lead_generation", formType);
  },

  // Service interest
  serviceInterest: (service: string) => {
    trackEvent("service_interest", "engagement", service);
  },

  // WhatsApp clicks
  whatsappClick: () => {
    trackEvent("whatsapp_click", "contact", "floating_button");
  },

  // Video plays
  videoPlay: (videoId: string) => {
    trackEvent("video_play", "engagement", videoId);
  },

  // Page section views
  sectionView: (section: string) => {
    trackEvent("section_view", "engagement", section);
  },
};

// Analytics component with page tracking
const AnalyticsTracker = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + searchParams.toString();
    pageview(url);
  }, [pathname, searchParams]);

  return null;
};

const Analytics = () => {
  // Don't load analytics in development
  if (process.env.NODE_ENV === "development") {
    return null;
  }

  return (
    <>
      {/* Google Analytics */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              send_page_view: false,
              // Enhanced ecommerce for service business
              custom_map: {
                'custom_parameter_1': 'service_type',
                'custom_parameter_2': 'location'
              },
              // GDPR compliance
              anonymize_ip: true,
              allow_google_signals: false,
              allow_ad_personalization_signals: false
            });

            // Track scroll depth
            let scrollDepth = 0;
            window.addEventListener('scroll', function() {
              const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
              if (scrollPercent > scrollDepth && scrollPercent % 25 === 0) {
                scrollDepth = scrollPercent;
                gtag('event', 'scroll_depth', {
                  event_category: 'engagement',
                  event_label: scrollPercent + '%',
                  value: scrollPercent
                });
              }
            });

            // Track time on page
            let startTime = Date.now();
            window.addEventListener('beforeunload', function() {
              const timeOnPage = Math.round((Date.now() - startTime) / 1000);
              gtag('event', 'time_on_page', {
                event_category: 'engagement',
                value: timeOnPage
              });
            });
          `,
        }}
      />

      {/* Facebook Pixel */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${
              process.env.NEXT_PUBLIC_FB_PIXEL_ID || "YOUR_PIXEL_ID"
            }');
            fbq('track', 'PageView');
          `,
        }}
      />

      {/* Zalo Analytics (for Vietnamese market) */}
      <Script
        id="zalo-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(z,a,l,o){
              z[l]=z[l]||function(){(z[l].q=z[l].q||[]).push(arguments)};
              var d=a.createElement(o),s=a.getElementsByTagName(o)[0];
              d.async=1;d.src='https://sp.zalo.me/plugins/sdk.js';
              s.parentNode.insertBefore(d,s);
            })(window,document,'ZaloSocialSDK','script');
          `,
        }}
      />

      {/* Analytics Tracker with Suspense */}
      <SuspenseWrapper>
        <AnalyticsTracker />
      </SuspenseWrapper>
    </>
  );
};

export default Analytics;
