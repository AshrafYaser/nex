/* WhatsApp contact. */
var ayContacts = { whatsapp: 'https://wa.me/201015573160' };
function ayLanguage(language) {
    var ar = language === 'ar';
    var label = document.getElementById('ayContactLabel');
    if (label) label.textContent = ar ? 'للتواصل واتساب:' : 'WhatsApp:';
}
function ayTick() {
    var el = document.getElementById('ayClock');
    if (!el) return;
    var d = new Date();
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + '  |  ' + pad(d.getDate()) + '/' + pad(d.getMonth()+1) + '/' + d.getFullYear();
}
(function () {
    var names = ['whatsapp'];
    for (var i=0;i<names.length;i++) {
        var name=names[i], el=document.getElementById('ay'+name.charAt(0).toUpperCase()+name.slice(1));
        if (el && /^https:\/\//i.test(ayContacts[name])) { el.href=ayContacts[name]; el.removeAttribute('aria-disabled'); }
    }
    ayTick(); setInterval(ayTick, 1000);
})();
