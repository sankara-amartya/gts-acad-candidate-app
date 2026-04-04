import { CANDIDATE_PROFILE_ME_PATH } from '../constants/config';
import { getApiErrorMessage, requestApiJson } from '../lib/api-client';
import { ApiFailure, ApiSuccess } from '../types/auth';
import { CandidateProfile } from '../types/profile';

export class ProfileServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProfileServiceError';
  }
}

export async function fetchCandidateProfile(): Promise<CandidateProfile> {
  let response: Response;
  let payload: ApiSuccess<CandidateProfile> | ApiFailure | null;

  try {
    ({ response, payload } = await requestApiJson<CandidateProfile>(CANDIDATE_PROFILE_ME_PATH, {
      method: 'GET',
    }));
  } catch {
    throw new ProfileServiceError('Network error. Unable to load profile right now.');
  }

  if (!response.ok) {
    throw new ProfileServiceError(getApiErrorMessage(payload as ApiFailure | null, 'Unable to load profile right now.'));
  }

  const profile = (payload as ApiSuccess<CandidateProfile> | null)?.data;

  if (!profile) {
    throw new ProfileServiceError('Profile payload is missing.');
  }

  return profile;
}
