import { profile } from '../config/profile'

const escape = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1')

/** vCard 3.0, the version both iOS and Android import reliably. */
export function buildVCard(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(profile.lastName)};${escape(`${profile.firstName} ${profile.middleName}`)};;;`,
    `FN:${escape(profile.fullName)}`,
    `TITLE:${escape(profile.title)}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `item1.URL:${profile.portfolio}`,
    'item1.X-ABLabel:Portfolio',
    `item2.URL:${profile.linkedin}`,
    'item2.X-ABLabel:LinkedIn',
    'END:VCARD',
    '',
  ].join('\r\n')
}
