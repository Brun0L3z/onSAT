import { useEffect } from 'react';

declare global {
  interface Window {
    $zoho?: {
      salesiq?: {
        ready: Function;
        widgetcode?: string;
        values?: any;
        [key: string]: any;
      };
    };
  }
}

export default function ZohoChat() {
  useEffect(() => {
    // Add the Zoho SalesIQ script
    const script = document.createElement('script');
    script.id = 'zsiqscript';
    script.defer = true;
    script.src = 'https://salesiq.zohopublic.com/widget?wc=siq784eeacadb84bfbb155fc7c0d392be37';
    document.body.appendChild(script);

    // Initialize Zoho SalesIQ
    window.$zoho = window.$zoho || {};
    window.$zoho.salesiq = window.$zoho.salesiq || {
      ready: function() {}
    };

    // Apply glassy style to Zoho widget once it's loaded
    script.onload = () => {
      // Make sure the Zoho widget is fully loaded before applying styles
      const styleInterval = setInterval(() => {
        const chatFrame = document.querySelector('iframe[id^="siqiframe"]');
        if (chatFrame) {
          // Apply custom styles for glassy appearance
          const style = document.createElement('style');
          style.innerHTML = `
            /* Glassy chat styles */
            #zsiq_float, .zsiq_float {
              backdrop-filter: blur(10px) !important;
              background: rgba(255, 255, 255, 0.3) !important;
              border: 1px solid rgba(255, 255, 255, 0.5) !important;
              box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1) !important;
            }
            
            .zsiq_floatmain {
              background: linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2)) !important;
              border-radius: 50% !important;
              backdrop-filter: blur(10px) !important;
              box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15) !important;
              border: 1px solid rgba(255, 255, 255, 0.18) !important;
              transition: all 0.3s ease !important;
            }
            
            .zsiq_floatmain:hover {
              background: linear-gradient(135deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.3)) !important;
              transform: translateY(-5px) !important;
              box-shadow: 0 12px 32px rgba(31, 38, 135, 0.25) !important;
            }
            
            /* Chat panel styles */
            .siqembed {
              border-radius: 16px !important;
              backdrop-filter: blur(16px) !important;
              background: rgba(255, 255, 255, 0.7) !important;
              border: 1px solid rgba(255, 255, 255, 0.5) !important;
              box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2) !important;
            }
          `;
          
          // Try to inject styles into the chat iframe
          try {
            const iframeWindow = (chatFrame as HTMLIFrameElement).contentWindow;
            const iframeDocument = (chatFrame as HTMLIFrameElement).contentDocument || 
                                 (iframeWindow && iframeWindow.document);
            if (iframeDocument && iframeDocument.head) {
              iframeDocument.head.appendChild(style);
            }
          } catch (error) {
            console.log('Could not access iframe document, using alternative styling method');
            // Alternative: add styles to parent document
            document.head.appendChild(style);
          }
          
          clearInterval(styleInterval);
        }
      }, 1000); // Check every second
      
      // Clear interval after 20 seconds to prevent infinite checking
      setTimeout(() => clearInterval(styleInterval), 20000);
    };

    // Cleanup function
    return () => {
      // Remove script on component unmount
      if (document.getElementById('zsiqscript')) {
        document.getElementById('zsiqscript')?.remove();
      }
    };
  }, []);

  return null; // No visible DOM elements, chat widget is injected via script
}