/*global Fancybox getLocale getTranslation*/
'use strict';

/**
* Init Fancybox
*
* @returns {undefined}
*/
function initFancyapps() {
    (function($) {
        let general = getTranslation('general');
        let lang = general['fb-l10n'];
        let selector = '[data-fancybox], a[href$=".jpg"]';
        let options = {
            groupAll: true,
            idle: false
        };

        if (typeof Fancybox.l10n[lang] !== 'undefined') {
            options['l10n'] = Fancybox.l10n[lang];
        }

        Fancybox.bind(selector, options);
    })(jQuery);
}
