import { Profile, ResumeVersion } from '../types';

const PROFILE_KEY = 'keystone.profile';
const VERSIONS_KEY = 'keystone.versions';

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadVersions(): ResumeVersion[] {
  try {
    const raw = localStorage.getItem(VERSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveVersions(versions: ResumeVersion[]) {
  localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
}

export function upsertVersion(version: ResumeVersion) {
  const versions = loadVersions();
  const idx = versions.findIndex((v) => v.id === version.id);
  if (idx >= 0) versions[idx] = version;
  else versions.unshift(version);
  saveVersions(versions);
  return versions;
}

export function deleteVersion(id: string) {
  const versions = loadVersions().filter((v) => v.id !== id);
  saveVersions(versions);
  return versions;
}
