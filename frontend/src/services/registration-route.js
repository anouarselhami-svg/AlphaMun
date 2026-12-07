import {packages} from '../../../shared/edition.js';
export function registrationLocation(location) {
  const candidate = new URLSearchParams(location.search).get('pack');
  return { pack: Object.hasOwn(packages,candidate) ? candidate : '' };
}
