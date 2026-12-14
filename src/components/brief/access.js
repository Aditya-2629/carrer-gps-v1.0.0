const accessNumber = '918401749316';

// Draft only: the visitor decides whether to send in WhatsApp.
export function accessRequestUrl(message) {
  return 'https://wa.me/' + accessNumber + '?text=' + encodeURIComponent(message);
}
