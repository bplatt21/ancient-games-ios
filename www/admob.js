import { AdMob, BannerAdSize, BannerAdPosition } from 'https://cdn.jsdelivr.net/npm/@capacitor-community/admob@6/dist/esm/index.js';

// SWAP THESE after registering at admob.google.com:
// App ID goes in ios/App/App/Info.plist (GADApplicationIdentifier)
const BANNER_AD_UNIT = 'ca-app-pub-3940256099942544/2934735716'; // Google test ID

async function initAds() {
  try {
    await AdMob.initialize({ testingDevices: [], initializeForTesting: true });

    await AdMob.showBanner({
      adId: BANNER_AD_UNIT,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
    });
  } catch (e) {
    // Silently fail outside Capacitor (e.g. browser preview)
  }
}

document.addEventListener('deviceready', initAds);
// Capacitor fires this instead of deviceready:
window.addEventListener('load', () => {
  if (window.Capacitor) initAds();
});
