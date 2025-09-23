"use client";
import { useEffect } from "react";
import { trackEvent } from "../Analytics/index";

const PerformanceMonitor = () => {
  useEffect(() => {
    // Only run in browser
    if (typeof window === "undefined") return;

    // Web Vitals monitoring
    const observeWebVitals = () => {
      // Core Web Vitals
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const metricName = entry.name;
          const value = Math.round((entry as any).value || 0);

          // Track Core Web Vitals
          if (
            [
              "largest-contentful-paint",
              "first-input-delay",
              "cumulative-layout-shift",
            ].includes(metricName)
          ) {
            trackEvent("web_vital", "performance", metricName, value);

            // Log performance issues
            if (
              (metricName === "largest-contentful-paint" && value > 2500) ||
              (metricName === "first-input-delay" && value > 100) ||
              (metricName === "cumulative-layout-shift" && value > 0.1)
            ) {
              console.warn(`Poor ${metricName}: ${value}`);
              trackEvent("performance_issue", "performance", metricName, value);
            }
          }
        }
      });

      try {
        observer.observe({
          entryTypes: [
            "largest-contentful-paint",
            "first-input",
            "layout-shift",
          ],
        });
      } catch (e) {
        // Fallback for browsers that don't support all entry types
        console.log("Performance Observer not fully supported");
      }
    };

    // Navigation timing
    const trackNavigationTiming = () => {
      window.addEventListener("load", () => {
        setTimeout(() => {
          const navigation = performance.getEntriesByType(
            "navigation"
          )[0] as PerformanceNavigationTiming;

          if (navigation) {
            const metrics = {
              dns: Math.round(
                navigation.domainLookupEnd - navigation.domainLookupStart
              ),
              connection: Math.round(
                navigation.connectEnd - navigation.connectStart
              ),
              request: Math.round(
                navigation.responseStart - navigation.requestStart
              ),
              response: Math.round(
                navigation.responseEnd - navigation.responseStart
              ),
              dom: Math.round(
                navigation.domContentLoadedEventEnd -
                  (navigation as any).navigationStart
              ),
              load: Math.round(
                navigation.loadEventEnd - (navigation as any).navigationStart
              ),
            };

            // Track each metric
            Object.entries(metrics).forEach(([metric, value]) => {
              if (value > 0) {
                trackEvent("navigation_timing", "performance", metric, value);
              }
            });

            // Track overall page load time
            if (metrics.load > 0) {
              trackEvent(
                "page_load_time",
                "performance",
                "total",
                metrics.load
              );

              // Alert if page load is slow
              if (metrics.load > 5000) {
                console.warn(`Slow page load: ${metrics.load}ms`);
                trackEvent(
                  "slow_page_load",
                  "performance",
                  "warning",
                  metrics.load
                );
              }
            }
          }
        }, 0);
      });
    };

    // Resource timing
    const trackResourceTiming = () => {
      window.addEventListener("load", () => {
        setTimeout(() => {
          const resources = performance.getEntriesByType("resource");

          // Group resources by type
          const resourceTypes = {
            images: resources.filter((r) =>
              r.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)
            ),
            scripts: resources.filter((r) => r.name.match(/\.js$/i)),
            styles: resources.filter((r) => r.name.match(/\.css$/i)),
            fonts: resources.filter((r) =>
              r.name.match(/\.(woff|woff2|ttf|otf)$/i)
            ),
          };

          Object.entries(resourceTypes).forEach(([type, items]) => {
            if (items.length > 0) {
              const totalSize = items.reduce(
                (sum, item) => sum + ((item as any).transferSize || 0),
                0
              );
              const avgLoadTime =
                items.reduce((sum, item) => sum + item.duration, 0) /
                items.length;

              trackEvent(
                "resource_performance",
                "performance",
                `${type}_count`,
                items.length
              );
              trackEvent(
                "resource_performance",
                "performance",
                `${type}_size`,
                Math.round(totalSize / 1024)
              ); // KB
              trackEvent(
                "resource_performance",
                "performance",
                `${type}_load_time`,
                Math.round(avgLoadTime)
              );
            }
          });
        }, 1000);
      });
    };

    // Memory usage (if available)
    const trackMemoryUsage = () => {
      if ("memory" in performance) {
        const memory = (performance as any).memory;

        setInterval(() => {
          const memoryUsage = {
            used: Math.round(memory.usedJSHeapSize / 1024 / 1024), // MB
            total: Math.round(memory.totalJSHeapSize / 1024 / 1024), // MB
            limit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024), // MB
          };

          trackEvent(
            "memory_usage",
            "performance",
            "used_mb",
            memoryUsage.used
          );

          // Alert if memory usage is high
          if (memoryUsage.used > 100) {
            // More than 100MB
            console.warn(`High memory usage: ${memoryUsage.used}MB`);
            trackEvent(
              "high_memory_usage",
              "performance",
              "warning",
              memoryUsage.used
            );
          }
        }, 30000); // Check every 30 seconds
      }
    };

    // Connection quality
    const trackConnectionQuality = () => {
      if ("connection" in navigator) {
        const connection = (navigator as any).connection;

        if (connection) {
          trackEvent(
            "connection_type",
            "performance",
            connection.effectiveType
          );
          trackEvent(
            "connection_speed",
            "performance",
            "downlink",
            Math.round(connection.downlink)
          );

          // Track connection changes
          connection.addEventListener("change", () => {
            trackEvent(
              "connection_change",
              "performance",
              connection.effectiveType
            );
          });
        }
      }
    };

    // Initialize all monitoring
    observeWebVitals();
    trackNavigationTiming();
    trackResourceTiming();
    trackMemoryUsage();
    trackConnectionQuality();

    // Error monitoring for unhandled promises
    window.addEventListener("unhandledrejection", (event) => {
      console.error("Unhandled promise rejection:", event.reason);
      trackEvent(
        "unhandled_promise_rejection",
        "error",
        event.reason?.message || "Unknown"
      );
    });
  }, []);

  // This component doesn't render anything
  return null;
};

export default PerformanceMonitor;
