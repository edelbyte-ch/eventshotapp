/**
 * Bot-Filter für Umami (gleiches Vorgehen wie edelbyte.ch, 12/2026).
 *
 * Umami erkennt nur bekannte Bot-User-Agents. Headless-Chrome aus
 * Rechenzentren (Singapur, China, USA) tarnt sich als normales Chrome unter
 * Windows 10 und landete so in der Statistik. Dieses Inline-Skript läuft vor
 * dem Umami-Skript und stellt window.umamiBeforeSend bereit; das Umami-Skript
 * ruft es über data-before-send vor jedem Senden auf. Ein leerer
 * Rückgabewert verwirft Seitenaufruf bzw. Ereignis.
 *
 * Merkmale: automatisierter Browser (webdriver), Bot im User-Agent,
 * Bildschirme, die nur Bots melden (1280x1200, 800x600, 1600x1600), sowie
 * nur «en-US» ohne europäische Zeitzone. Gäste mit englischem Handy an einem
 * Anlass in Europa zählen weiterhin.
 */
export const UMAMI_BOT_FILTER_SCRIPT = `(function(){var b=false;try{var n=navigator,s=screen.width+'x'+screen.height;var l=n.languages&&n.languages.length?n.languages:[n.language];var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}b=!!n.webdriver||/\\b(bot|crawler|spider)\\b|HeadlessChrome|Lighthouse|PhantomJS/i.test(n.userAgent)||['1280x1200','800x600','1600x1600'].indexOf(s)>-1||(l.length===1&&l[0]==='en-US'&&tz.indexOf('Europe/')!==0)}catch(e){}window.umamiBeforeSend=function(t,p){return b?false:p}})();`
