import { useEffect } from 'react';

const SchrodingerFavicon = () => {
  useEffect(() => {
    // Helper function that converts an emoji into Favicon format (SVG)
    const setFavicon = (emoji) => {
      const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
      link.type = 'image/svg+xml';
      link.rel = 'icon';
      // Embed the emoji inside an SVG
      link.href = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${emoji}</text></svg>`;
      document.getElementsByTagName('head')[0].appendChild(link);
    };

    let titleTimeout = null;

    // Logic to run when tab visibility changes
    const handleVisibilityChange = () => {
      if (titleTimeout) {
        clearTimeout(titleTimeout);
        titleTimeout = null;
      }

      if (document.hidden) {
        // CASE 1: User switched to another tab -> show box emoji
        setFavicon('📦');
        document.title = "Ahmet Buğra Ertürk | Portfolio";
      } else {
        // CASE 2: User returned (performed an observation) -> wave function collapses
        const randomState = Math.random() > 0.5 ? '😺' : '👻'; // 50% alive, 50% dead
        setFavicon(randomState);
        document.title = randomState === '😺' ? "It's Alive!" : "Oops... Ghost!";

        // Reset the title back to normal after 2 seconds (optional)
        titleTimeout = setTimeout(() => {
          document.title = "Ahmet Buğra Ertürk | Portfolio";
          titleTimeout = null;
        }, 2000);
      }
    };

    // Set an initial state on first load (e.g. start with the box closed)
    setFavicon('📦');

    // Add event listener
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup
    return () => {
      if (titleTimeout) clearTimeout(titleTimeout);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return null; // This component renders nothing; it only manages the head (favicon/title).
};

export default SchrodingerFavicon;